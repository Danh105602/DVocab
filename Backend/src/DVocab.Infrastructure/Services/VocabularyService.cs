using System.Collections.Concurrent;
using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using DVocab.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Services;

public class VocabularyService : IVocabularyService
{
    private readonly DVocabDbContext _db;
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    public VocabularyService(DVocabDbContext db)
    {
        _db = db;
    }

    public async Task<List<LanguageDto>> GetLanguagesAsync()
    {
        var languages = await _db.Languages.AsNoTracking().ToListAsync();
        var deckCounts = await _db.VocabularyDecks
            .GroupBy(d => d.LanguageCode)
            .Select(g => new { Code = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.Code, x => x.Count);
        var wordCounts = await _db.VocabularyItems
            .GroupBy(i => i.Deck!.LanguageCode)
            .Select(g => new { Code = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.Code, x => x.Count);

        return languages.Select(l => new LanguageDto(
            l.Code,
            l.Name,
            l.NativeName,
            l.Bcp47,
            l.FlagCode,
            l.DefaultAzureVoice,
            l.ProficiencySystem,
            l.AccentColor,
            deckCounts.GetValueOrDefault(l.Code, 0),
            wordCounts.GetValueOrDefault(l.Code, 0)
        )).ToList();
    }

    public async Task<List<VocabularyDeckSummaryDto>> GetDecksAsync(
        Guid userId,
        string? languageCode,
        string? level,
        string? category,
        string? search)
    {
        // Fast SQL-only deck query (NEVER loads 20,000+ VocabularyItems into memory!)
        var query = _db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.Visibility == DeckVisibility.Official
                     || d.Visibility == DeckVisibility.Public
                     || d.AuthorId == userId);

        if (!string.IsNullOrWhiteSpace(languageCode) && languageCode != "all")
            query = query.Where(d => d.LanguageCode == languageCode.ToLowerInvariant());

        if (!string.IsNullOrWhiteSpace(level) && level != "all")
            query = query.Where(d => d.LevelTag == level || d.LevelTag.Contains(level));

        if (!string.IsNullOrWhiteSpace(category) && category != "all")
            query = query.Where(d => d.Category == category);

        if (!string.IsNullOrWhiteSpace(search))
        {
            var q = search.Trim().ToLowerInvariant();
            query = query.Where(d =>
                d.Title.ToLower().Contains(q) ||
                d.Description.ToLower().Contains(q) ||
                d.LevelTag.ToLower().Contains(q) ||
                d.TagsCsv.ToLower().Contains(q));
        }

        var decks = await query
            .OrderBy(d => d.Visibility)
            .ThenBy(d => d.LanguageCode)
            .ThenBy(d => d.LevelTag)
            .ThenByDescending(d => d.CreatedAtUtc)
            .ToListAsync();

        var deckIds = decks.Select(d => d.Id).ToList();
        var itemCounts = await _db.VocabularyItems
            .AsNoTracking()
            .Where(i => deckIds.Contains(i.DeckId))
            .GroupBy(i => i.DeckId)
            .Select(g => new { DeckId = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.DeckId, x => x.Count);

        var now = DateTime.UtcNow;
        var progressStats = await _db.UserWordProgresses
            .AsNoTracking()
            .Where(p => p.UserId == userId && deckIds.Contains(p.VocabularyItem!.DeckId))
            .GroupBy(p => p.VocabularyItem!.DeckId)
            .Select(g => new
            {
                DeckId = g.Key,
                Mastered = g.Count(p => p.MasteryState == WordMasteryState.Mastered),
                ReviewedFuture = g.Count(p => p.NextReviewAtUtc > now)
            })
            .ToDictionaryAsync(x => x.DeckId);

        return decks.Select(d =>
        {
            var total = itemCounts.GetValueOrDefault(d.Id, 0);
            progressStats.TryGetValue(d.Id, out var stat);
            var mastered = stat?.Mastered ?? 0;
            var due = Math.Max(0, total - (stat?.ReviewedFuture ?? 0));
            return MapDeckSummaryFast(d, total, mastered, due);
        }).ToList();
    }

    public async Task<DeckTopicsResponseDto?> GetDeckTopicsAsync(Guid userId, Guid deckId)
    {
        var deck = await _db.VocabularyDecks
            .AsNoTracking()
            .FirstOrDefaultAsync(d => d.Id == deckId);
        if (deck is null) return null;

        var rawItems = await _db.VocabularyItems
            .AsNoTracking()
            .Where(i => i.DeckId == deckId)
            .Select(i => new { i.Id, i.Word, i.MeaningVi, i.MeaningTarget, i.PartOfSpeech, i.OrderIndex, i.LanguageMetaJson })
            .ToListAsync();

        var tuples = rawItems
            .Select(i => (i.Id, i.Word, i.MeaningVi, i.MeaningTarget, i.PartOfSpeech, i.OrderIndex, (string?)i.LanguageMetaJson))
            .ToList();

        var buckets = VocabularyTopicCatalog.BuildTopicsForDeck(deck.Id, deck.LanguageCode, deck.LevelTag, tuples);

        var masteredSet = (await _db.UserWordProgresses
            .AsNoTracking()
            .Where(p => p.UserId == userId && p.VocabularyItem!.DeckId == deckId && p.MasteryState == WordMasteryState.Mastered)
            .Select(p => p.VocabularyItemId)
            .ToListAsync()).ToHashSet();

        var now = DateTime.UtcNow;
        var futureCount = await _db.UserWordProgresses
            .AsNoTracking()
            .CountAsync(p => p.UserId == userId && p.VocabularyItem!.DeckId == deckId && p.NextReviewAtUtc > now);

        var summary = MapDeckSummaryFast(deck, rawItems.Count, masteredSet.Count, Math.Max(0, rawItems.Count - futureCount));
        var topicDtos = buckets.Select(b => new DeckTopicSummaryDto(
            b.TopicId,
            b.OrderIndex,
            b.Title,
            b.Badge,
            b.ItemIds.Count,
            b.ItemIds.Count(id => masteredSet.Contains(id)),
            b.SampleWords)).ToList();

        return new DeckTopicsResponseDto(summary, topicDtos);
    }

    public async Task<VocabularyDeckDetailDto?> GetDeckDetailAsync(
        Guid userId,
        Guid deckId,
        int page = 1,
        int pageSize = 50,
        string? search = null,
        string? topicId = null)
    {
        var deck = await _db.VocabularyDecks
            .AsNoTracking()
            .FirstOrDefaultAsync(d => d.Id == deckId);

        if (deck is null) return null;

        page = Math.Max(1, page);
        pageSize = Math.Clamp(pageSize, 10, 200);

        var itemsQuery = _db.VocabularyItems
            .AsNoTracking()
            .Where(i => i.DeckId == deckId);

        var totalDeckWords = await itemsQuery.CountAsync();

        string? activeTopicId = null;
        string? activeTopicTitle = null;
        if (!string.IsNullOrWhiteSpace(topicId))
        {
            var rawForTopics = await _db.VocabularyItems
                .AsNoTracking()
                .Where(i => i.DeckId == deckId)
                .Select(i => new { i.Id, i.Word, i.MeaningVi, i.MeaningTarget, i.PartOfSpeech, i.OrderIndex, i.LanguageMetaJson })
                .ToListAsync();
            var buckets = VocabularyTopicCatalog.BuildTopicsForDeck(
                deck.Id,
                deck.LanguageCode,
                deck.LevelTag,
                rawForTopics.Select(i => (i.Id, i.Word, i.MeaningVi, i.MeaningTarget, i.PartOfSpeech, i.OrderIndex, (string?)i.LanguageMetaJson)).ToList());

            var matchedBucket = buckets.FirstOrDefault(b => string.Equals(b.TopicId, topicId.Trim(), StringComparison.OrdinalIgnoreCase));
            if (matchedBucket != null)
            {
                activeTopicId = matchedBucket.TopicId;
                activeTopicTitle = matchedBucket.Title;
                itemsQuery = itemsQuery.Where(i => matchedBucket.ItemIds.Contains(i.Id));
            }
        }

        if (!string.IsNullOrWhiteSpace(search))
        {
            var q = search.Trim().ToLowerInvariant();
            itemsQuery = itemsQuery.Where(i =>
                i.Word.ToLower().Contains(q) ||
                i.Phonetic.ToLower().Contains(q) ||
                i.MeaningVi.ToLower().Contains(q) ||
                (i.HanVietOrRoot != null && i.HanVietOrRoot.ToLower().Contains(q)));
        }

        var filteredTotal = await itemsQuery.CountAsync();
        var totalPages = Math.Max(1, (int)Math.Ceiling(filteredTotal / (double)pageSize));
        if (page > totalPages) page = totalPages;

        var pageItems = await itemsQuery
            .OrderBy(i => i.OrderIndex)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        var pageItemIds = pageItems.Select(i => i.Id).ToList();
        var progresses = await _db.UserWordProgresses
            .AsNoTracking()
            .Where(p => p.UserId == userId && pageItemIds.Contains(p.VocabularyItemId))
            .ToDictionaryAsync(p => p.VocabularyItemId);

        var now = DateTime.UtcNow;
        var masteredCount = await _db.UserWordProgresses
            .AsNoTracking()
            .CountAsync(p => p.UserId == userId && p.VocabularyItem!.DeckId == deckId && p.MasteryState == WordMasteryState.Mastered);
        var futureCount = await _db.UserWordProgresses
            .AsNoTracking()
            .CountAsync(p => p.UserId == userId && p.VocabularyItem!.DeckId == deckId && p.NextReviewAtUtc > now);

        var summary = MapDeckSummaryFast(deck, totalDeckWords, masteredCount, Math.Max(0, totalDeckWords - futureCount));
        var mappedItems = pageItems.Select(i => MapItem(i, progresses.GetValueOrDefault(i.Id))).ToList();

        return new VocabularyDeckDetailDto(summary, mappedItems, page, pageSize, filteredTotal, totalPages, activeTopicId, activeTopicTitle);
    }

    public async Task<VocabularyDeckDetailDto> CreateDeckAsync(Guid userId, CreateDeckRequest request)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId);
        var deck = new VocabularyDeck
        {
            Title = request.Title.Trim(),
            Description = request.Description.Trim(),
            LanguageCode = request.LanguageCode.Trim().ToLowerInvariant(),
            Category = string.IsNullOrWhiteSpace(request.Category) ? "Cá nhân" : request.Category.Trim(),
            LevelTag = string.IsNullOrWhiteSpace(request.LevelTag) ? "A1" : request.LevelTag.Trim(),
            Visibility = request.Visibility == DeckVisibility.Official ? DeckVisibility.Public : request.Visibility,
            TagsCsv = request.Tags is not null ? string.Join(",", request.Tags.Select(t => t.Trim())) : string.Empty,
            AuthorId = userId,
            AuthorName = user?.DisplayName ?? "Học viên",
            CoverColor = string.IsNullOrWhiteSpace(request.CoverColor) ? "#3b66f5" : request.CoverColor
        };

        if (request.Items is { Count: > 0 })
        {
            var idx = 0;
            foreach (var reqItem in request.Items)
            {
                deck.Items.Add(BuildItemEntity(deck.Id, reqItem, idx++));
            }
        }

        _db.VocabularyDecks.Add(deck);
        await _db.SaveChangesAsync();

        return (await GetDeckDetailAsync(userId, deck.Id))!;
    }

    public async Task<VocabularyItemDto> AddWordToDeckAsync(Guid userId, Guid deckId, CreateVocabularyItemRequest request)
    {
        var deck = await _db.VocabularyDecks
            .FirstOrDefaultAsync(d => d.Id == deckId)
            ?? throw new KeyNotFoundException("Không tìm thấy bộ từ vựng.");

        var count = await _db.VocabularyItems.CountAsync(i => i.DeckId == deckId);
        var item = BuildItemEntity(deckId, request, count);
        _db.VocabularyItems.Add(item);
        deck.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync();

        return MapItem(item, null);
    }

    public async Task<VocabularyDeckDetailDto?> CloneDeckAsync(Guid userId, Guid deckId)
    {
        var source = await _db.VocabularyDecks
            .AsNoTracking()
            .FirstOrDefaultAsync(d => d.Id == deckId);
        if (source is null) return null;

        var trackedSource = await _db.VocabularyDecks.FirstAsync(d => d.Id == deckId);
        trackedSource.CloneCount++;

        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId);
        var clone = new VocabularyDeck
        {
            Title = $"{source.Title} (Bản sao)",
            Description = source.Description,
            LanguageCode = source.LanguageCode,
            Category = source.Category,
            LevelTag = source.LevelTag,
            Visibility = DeckVisibility.Private,
            TagsCsv = source.TagsCsv,
            AuthorId = userId,
            AuthorName = user?.DisplayName ?? "Học viên",
            CoverColor = source.CoverColor
        };

        // Clone first 200 items quickly to keep personal copy snappy
        var sourceItems = await _db.VocabularyItems
            .AsNoTracking()
            .Where(i => i.DeckId == deckId)
            .OrderBy(i => i.OrderIndex)
            .Take(200)
            .ToListAsync();

        foreach (var item in sourceItems)
        {
            clone.Items.Add(new VocabularyItem
            {
                DeckId = clone.Id,
                Word = item.Word,
                SecondaryScript = item.SecondaryScript,
                Phonetic = item.Phonetic,
                PartOfSpeech = item.PartOfSpeech,
                LevelTag = item.LevelTag,
                MeaningVi = item.MeaningVi,
                MeaningTarget = item.MeaningTarget,
                HanVietOrRoot = item.HanVietOrRoot,
                Mnemonic = item.Mnemonic,
                AudioUrl = item.AudioUrl,
                ImageUrl = item.ImageUrl,
                OrderIndex = item.OrderIndex,
                ExamplesJson = item.ExamplesJson,
                LanguageMetaJson = item.LanguageMetaJson
            });
        }

        _db.VocabularyDecks.Add(clone);
        await _db.SaveChangesAsync();
        return await GetDeckDetailAsync(userId, clone.Id);
    }

    public async Task<bool> DeleteDeckAsync(Guid userId, Guid deckId)
    {
        var deck = await _db.VocabularyDecks.FirstOrDefaultAsync(d => d.Id == deckId && d.AuthorId == userId);
        if (deck is null) return false;
        _db.VocabularyDecks.Remove(deck);
        await _db.SaveChangesAsync();
        return true;
    }

    private sealed record DictIndexRow(
        Guid Id,
        Guid DeckId,
        string LanguageCode,
        string DeckTitle,
        string LevelTag,
        int LevelRank,
        string Word,
        string WordLower,
        string WordBare,
        string WordFolded,
        string SecondaryLower,
        string PhoneticLower,
        string PhoneticFolded,
        string PhoneticCompact,
        string MeaningLower,
        string MeaningFolded,
        string[] GlossesLower,
        string[] GlossesFolded,
        string HanVietFolded,
        int OrderIndex);

    private static volatile List<DictIndexRow>? _dictIndexCache;
    private static DateTime _dictIndexBuiltUtc = DateTime.MinValue;
    private static readonly SemaphoreSlim DictIndexLock = new(1, 1);

    public static void ClearDictionaryCache()
    {
        _dictIndexCache = null;
        _dictIndexBuiltUtc = DateTime.MinValue;
    }

    private static string FoldText(string? input)
    {
        if (string.IsNullOrWhiteSpace(input)) return string.Empty;
        var s = input.Trim().ToLowerInvariant()
            .Replace("đ", "d")
            .Replace("ß", "ss")
            .Replace("æ", "ae")
            .Replace("œ", "oe")
            .Replace("ø", "o");

        var decomposed = s.Normalize(System.Text.NormalizationForm.FormD);
        var sb = new System.Text.StringBuilder(decomposed.Length);
        var prevSpace = false;
        foreach (var ch in decomposed)
        {
            var cat = System.Globalization.CharUnicodeInfo.GetUnicodeCategory(ch);
            if (cat == System.Globalization.UnicodeCategory.NonSpacingMark) continue;
            if (char.IsWhiteSpace(ch))
            {
                if (!prevSpace)
                {
                    sb.Append(' ');
                    prevSpace = true;
                }
            }
            else
            {
                sb.Append(ch);
                prevSpace = false;
            }
        }
        return sb.ToString().Trim();
    }

    private static string CompactPhonetic(string folded)
    {
        if (string.IsNullOrEmpty(folded)) return string.Empty;
        var sb = new System.Text.StringBuilder(folded.Length);
        foreach (var ch in folded)
        {
            if (char.IsLetterOrDigit(ch)) sb.Append(ch);
        }
        return sb.ToString();
    }

    private static string StripHeadwordDecorations(string word, string lang)
    {
        var w = (word ?? string.Empty).Trim();
        if (lang == "de")
        {
            // Strip German articles (der/die/das/ein/eine) and plural suffixes like "die Adresse,-en"
            var commaIdx = w.IndexOf(',');
            if (commaIdx > 1) w = w[..commaIdx].Trim();
            foreach (var art in new[] { "der/die ", "der ", "die ", "das ", "ein ", "eine " })
            {
                if (w.StartsWith(art, StringComparison.OrdinalIgnoreCase) && w.Length > art.Length)
                {
                    w = w[art.Length..].Trim();
                    break;
                }
            }
        }
        var parenIdx = w.IndexOf('(');
        if (parenIdx > 1) w = w[..parenIdx].Trim();
        return w.ToLowerInvariant();
    }

    private static string[] ExtractGlosses(string? meaningVi, bool fold)
    {
        if (string.IsNullOrWhiteSpace(meaningVi)) return Array.Empty<string>();
        var parts = meaningVi.Split(new[] { ';', ',', '/', '|', '·' }, StringSplitOptions.RemoveEmptyEntries);
        var list = new List<string>(parts.Length);
        foreach (var raw in parts)
        {
            var p = raw.Trim();
            // Strip leading parenthetical dictionary labels like "(Anh)", "(từ lóng)", "(dùng sau động từ)"
            while (p.StartsWith('('))
            {
                var close = p.IndexOf(')');
                if (close < 0) break;
                p = p[(close + 1)..].Trim();
            }
            var trailingParen = p.IndexOf('(');
            if (trailingParen > 1) p = p[..trailingParen].Trim();
            var norm = fold ? FoldText(p) : p.ToLowerInvariant();
            if (norm.Length > 0 && !list.Contains(norm))
                list.Add(norm);
        }
        return list.ToArray();
    }

    private static int ComputeLevelRank(string? levelTag)
    {
        var t = (levelTag ?? string.Empty).Trim().ToUpperInvariant();
        if (t is "A1" or "HSK 1" or "TOPIK 1") return 1;
        if (t is "A2" or "HSK 2" or "TOPIK 2") return 2;
        if (t is "B1" or "HSK 3" or "TOPIK 3") return 3;
        if (t is "B2" or "HSK 4" or "TOPIK 4" or "TOEIC" or "IELTS" or "K-DRAMA" or "PHRASAL") return 4;
        if (t is "C1" or "HSK 5" or "TOPIK 5") return 5;
        if (t is "C2" or "HSK 6" or "TOPIK 6") return 6;
        return 7;
    }

    private static bool ContainsWholeToken(string haystack, string needle)
    {
        if (string.IsNullOrEmpty(haystack) || string.IsNullOrEmpty(needle)) return false;
        var idx = haystack.IndexOf(needle, StringComparison.Ordinal);
        while (idx >= 0)
        {
            var leftOk = idx == 0 || !char.IsLetterOrDigit(haystack[idx - 1]);
            var rightIdx = idx + needle.Length;
            var rightOk = rightIdx >= haystack.Length || !char.IsLetterOrDigit(haystack[rightIdx]);
            if (leftOk && rightOk) return true;
            idx = haystack.IndexOf(needle, idx + 1, StringComparison.Ordinal);
        }
        return false;
    }

    private async Task<List<DictIndexRow>> GetDictionaryIndexAsync()
    {
        var cached = _dictIndexCache;
        // If cache already has full dataset (or was just refreshed < 10s ago while startup seeding runs), reuse immediately
        if (cached is { Count: >= 10000 }) return cached;
        if (cached is { Count: > 0 } && (DateTime.UtcNow - _dictIndexBuiltUtc).TotalSeconds < 10) return cached;

        await DictIndexLock.WaitAsync();
        try
        {
            if (_dictIndexCache is { Count: >= 10000 }) return _dictIndexCache;
            if (_dictIndexCache is { Count: > 0 } && (DateTime.UtcNow - _dictIndexBuiltUtc).TotalSeconds < 10) return _dictIndexCache;

            var officialDecks = await _db.VocabularyDecks.AsNoTracking()
                .Where(d => d.Visibility == DeckVisibility.Official)
                .Select(d => new { d.Id, d.Title, d.LanguageCode, d.LevelTag })
                .ToDictionaryAsync(d => d.Id, d => (d.Title, d.LanguageCode, d.LevelTag));

            var rawRows = await _db.VocabularyItems.AsNoTracking()
                .Where(i => officialDecks.Keys.Contains(i.DeckId))
                .Select(i => new
                {
                    i.Id,
                    i.DeckId,
                    i.Word,
                    i.SecondaryScript,
                    i.Phonetic,
                    i.MeaningVi,
                    i.HanVietOrRoot,
                    i.LevelTag,
                    i.OrderIndex
                })
                .ToListAsync();

            var built = new List<DictIndexRow>(rawRows.Count);
            foreach (var r in rawRows)
            {
                if (!officialDecks.TryGetValue(r.DeckId, out var dInfo)) continue;
                var word = r.Word ?? string.Empty;
                var wordLower = word.Trim().ToLowerInvariant();
                var wordBare = StripHeadwordDecorations(word, dInfo.LanguageCode);
                var wordFolded = FoldText(wordBare);
                var secLower = (r.SecondaryScript ?? string.Empty).Trim().ToLowerInvariant();
                var phLower = (r.Phonetic ?? string.Empty).Trim().ToLowerInvariant();
                var phFolded = FoldText(phLower);
                var phCompact = CompactPhonetic(phFolded);
                var viLower = (r.MeaningVi ?? string.Empty).Trim().ToLowerInvariant();
                var viFolded = FoldText(viLower);
                var hvClean = (r.HanVietOrRoot ?? string.Empty).Replace("Hán-Việt:", "", StringComparison.OrdinalIgnoreCase);
                var hvFolded = FoldText(hvClean);
                var lvl = string.IsNullOrWhiteSpace(r.LevelTag) ? dInfo.LevelTag : r.LevelTag;

                built.Add(new DictIndexRow(
                    r.Id,
                    r.DeckId,
                    dInfo.LanguageCode,
                    dInfo.Title,
                    lvl,
                    ComputeLevelRank(lvl),
                    word,
                    wordLower,
                    wordBare,
                    wordFolded,
                    secLower,
                    phLower,
                    phFolded,
                    phCompact,
                    viLower,
                    viFolded,
                    ExtractGlosses(r.MeaningVi, false),
                    ExtractGlosses(r.MeaningVi, true),
                    hvFolded,
                    r.OrderIndex));
            }
            _dictIndexCache = built;
            _dictIndexBuiltUtc = DateTime.UtcNow;
            return built;
        }
        finally
        {
            DictIndexLock.Release();
        }
    }

    private static int ScoreDictionaryRow(DictIndexRow row, string qLower, string qBare, string qFolded, string qCompact)
    {
        // Tier 1: Exact headword, article-stripped headword, or Traditional Chinese script
        if (row.WordLower == qLower || row.WordBare == qBare || row.WordBare == qLower ||
            (row.SecondaryLower.Length > 0 && row.SecondaryLower == qLower))
            return 1000;

        // Tier 2: Accent/umlaut/ß-folded exact headword (e.g. "strasse" -> "die Straße", "uber" -> "über")
        if (qFolded.Length > 0 && row.WordFolded == qFolded)
            return 940;

        // Tier 3: Exact match on any individual Vietnamese gloss (e.g. "cà phê" -> coffee / 咖啡 / 커피 / der Kaffee)
        for (var i = 0; i < row.GlossesLower.Length; i++)
        {
            if (row.GlossesLower[i] == qLower)
                return i == 0 ? 915 : 895;
        }

        // Tier 4: Exact match on tone-stripped Pinyin / Romanization (e.g. "nihao", "ni hao", "kafei", "sarang")
        if (qCompact.Length >= 2 && row.PhoneticCompact.Length > 0 &&
            (row.PhoneticFolded == qFolded || row.PhoneticCompact == qCompact))
            return 870;

        // Tier 5: Accent-folded exact Vietnamese gloss or Han-Viet root (e.g. "ca phe", "kien tri")
        if (qFolded.Length >= 2)
        {
            for (var i = 0; i < row.GlossesFolded.Length; i++)
            {
                if (row.GlossesFolded[i] == qFolded)
                    return i == 0 ? 840 : 820;
            }
            if (row.HanVietFolded.Length > 0 && row.HanVietFolded == qFolded)
                return 810;
        }

        // Tier 6: Headword starts with query (prefix match)
        if (row.WordBare.StartsWith(qBare, StringComparison.Ordinal) ||
            row.WordLower.StartsWith(qLower, StringComparison.Ordinal))
            return 760;

        // Tier 7: Whole-word / phrase match inside exact Vietnamese gloss (e.g. "nhà" in "ngôi nhà", NOT "nhân")
        for (var i = 0; i < row.GlossesLower.Length; i++)
        {
            if (ContainsWholeToken(row.GlossesLower[i], qLower))
                return i == 0 ? 720 : 695;
        }

        // Tier 8: Folded headword or phonetic prefix match (e.g. "pingg" -> "píngguǒ", "munch" -> "München")
        if (qFolded.Length >= 2)
        {
            if (row.WordFolded.StartsWith(qFolded, StringComparison.Ordinal))
                return 670;
            if (qCompact.Length >= 2 && row.PhoneticCompact.StartsWith(qCompact, StringComparison.Ordinal))
                return 650;
        }

        // Tier 9: Whole-word match inside folded Vietnamese gloss (e.g. "moi truong" -> "môi trường tự nhiên")
        if (qFolded.Length >= 2)
        {
            for (var i = 0; i < row.GlossesFolded.Length; i++)
            {
                if (ContainsWholeToken(row.GlossesFolded[i], qFolded))
                    return i == 0 ? 610 : 590;
            }
            if (row.HanVietFolded.Length > 0 && ContainsWholeToken(row.HanVietFolded, qFolded))
                return 570;
        }

        // Tier 10: Whole-word token inside compound foreign headword (e.g. "up" -> "get up")
        if (ContainsWholeToken(row.WordBare, qBare))
            return 520;

        // Tier 11: Substring inside foreign headword (or Traditional script)
        if (qLower.Length >= 2 || (qLower.Length == 1 && qLower[0] > 127))
        {
            if (row.WordBare.Contains(qBare, StringComparison.Ordinal) ||
                (qFolded.Length >= 2 && row.WordFolded.Contains(qFolded, StringComparison.Ordinal)) ||
                (row.SecondaryLower.Length > 0 && row.SecondaryLower.Contains(qLower, StringComparison.Ordinal)))
                return 420;
        }

        // Tier 12: Substring inside Vietnamese meaning or phonetic (require >= 2 chars to avoid noise)
        if (qFolded.Length >= 2)
        {
            if (row.MeaningLower.Contains(qLower, StringComparison.Ordinal))
                return 310;
            if (row.MeaningFolded.Contains(qFolded, StringComparison.Ordinal))
                return 260;
            if (qCompact.Length >= 3 && row.PhoneticCompact.Contains(qCompact, StringComparison.Ordinal))
                return 230;
        }

        return 0;
    }

    public async Task<List<DictionaryEntryDto>> SearchDictionaryAsync(
        Guid userId,
        string query,
        string? languageCode = null,
        int limit = 30)
    {
        var clean = (query ?? string.Empty).Trim();
        var take = Math.Clamp(limit, 5, 60);
        var lang = string.IsNullOrWhiteSpace(languageCode) || languageCode.Equals("all", StringComparison.OrdinalIgnoreCase)
            ? null
            : languageCode.Trim().ToLowerInvariant();

        var index = await GetDictionaryIndexAsync();
        IEnumerable<DictIndexRow> pool = lang is null
            ? index
            : index.Where(r => r.LanguageCode == lang);

        List<DictIndexRow> picked;
        if (string.IsNullOrWhiteSpace(clean))
        {
            // Showcase balanced A1/HSK1/TOPIK1 core entries across all selected languages
            if (lang is null)
            {
                var perLang = Math.Max(4, take / 4);
                var balanced = new List<DictIndexRow>(take);
                foreach (var lc in new[] { "en", "zh", "ko", "de" })
                {
                    balanced.AddRange(index
                        .Where(r => r.LanguageCode == lc && r.LevelRank == 1)
                        .OrderBy(r => r.OrderIndex)
                        .Take(perLang));
                }
                picked = balanced.Take(take).ToList();
            }
            else
            {
                picked = pool
                    .Where(r => r.LevelRank == 1)
                    .OrderBy(r => r.OrderIndex)
                    .Take(take)
                    .ToList();
            }
        }
        else
        {
            var qLower = clean.ToLowerInvariant();
            var qBare = StripHeadwordDecorations(clean, lang ?? "de");
            var qFolded = FoldText(qBare);
            var qCompact = CompactPhonetic(qFolded);

            var scored = new List<(DictIndexRow Row, int Score)>(128);
            foreach (var row in pool)
            {
                var s = ScoreDictionaryRow(row, qLower, qBare, qFolded, qCompact);
                if (s > 0) scored.Add((row, s));
            }

            var ordered = scored
                .OrderByDescending(x => x.Score)
                .ThenBy(x => x.Row.LevelRank)
                .ThenBy(x => x.Row.WordBare.Length)
                .ThenBy(x => x.Row.OrderIndex)
                .ToList();

            // When searching across ALL 4 languages (e.g. Vietnamese "cà phê", "môi trường"),
            // ensure high-confidence matches from every language appear right near the top!
            if (lang is null && ordered.Count > take)
            {
                var selectedIds = new HashSet<Guid>();
                var balanced = new List<DictIndexRow>(take);

                // First preserve all exact/near-exact hits (>= 840) in strict relevance order
                foreach (var item in ordered.Where(x => x.Score >= 840))
                {
                    if (balanced.Count >= take) break;
                    if (selectedIds.Add(item.Row.Id)) balanced.Add(item.Row);
                }

                // Guarantee at least top 4 good hits per language if available (>= 580)
                if (balanced.Count < take)
                {
                    foreach (var lc in new[] { "en", "zh", "ko", "de" })
                    {
                        var added = 0;
                        foreach (var item in ordered)
                        {
                            if (balanced.Count >= take || added >= 4) break;
                            if (item.Row.LanguageCode != lc || item.Score < 580) continue;
                            if (selectedIds.Add(item.Row.Id))
                            {
                                balanced.Add(item.Row);
                                added++;
                            }
                        }
                    }
                }

                // Fill remaining slots strictly by overall relevance
                foreach (var item in ordered)
                {
                    if (balanced.Count >= take) break;
                    if (selectedIds.Add(item.Row.Id)) balanced.Add(item.Row);
                }

                picked = balanced;
            }
            else
            {
                picked = ordered.Take(take).Select(x => x.Row).ToList();
            }
        }

        if (picked.Count == 0) return new List<DictionaryEntryDto>();

        var pickedIds = picked.Select(p => p.Id).ToList();
        var itemMap = await _db.VocabularyItems.AsNoTracking()
            .Where(i => pickedIds.Contains(i.Id))
            .ToDictionaryAsync(i => i.Id);

        var progressMap = await _db.UserWordProgresses.AsNoTracking()
            .Where(p => p.UserId == userId && pickedIds.Contains(p.VocabularyItemId))
            .ToDictionaryAsync(p => p.VocabularyItemId, p => p.MasteryState);

        var result = new List<DictionaryEntryDto>(picked.Count);
        foreach (var row in picked)
        {
            if (!itemMap.TryGetValue(row.Id, out var item)) continue;
            var examples = SafeDeserialize<List<VocabExampleDto>>(item.ExamplesJson) ?? new List<VocabExampleDto>();
            var meta = SafeDeserialize<LanguageMetaDto>(item.LanguageMetaJson) ?? new LanguageMetaDto();
            result.Add(new DictionaryEntryDto(
                item.Id,
                item.DeckId,
                row.DeckTitle,
                row.LanguageCode,
                item.Word,
                item.SecondaryScript,
                item.Phonetic,
                item.PartOfSpeech,
                item.LevelTag,
                item.MeaningVi,
                item.HanVietOrRoot,
                examples,
                meta,
                progressMap.GetValueOrDefault(item.Id, WordMasteryState.New)));
        }
        return result;
    }

    public static VocabularyItemDto MapItem(VocabularyItem item, UserWordProgress? progress)
    {
        var examples = SafeDeserialize<List<VocabExampleDto>>(item.ExamplesJson) ?? new List<VocabExampleDto>();
        var meta = SafeDeserialize<LanguageMetaDto>(item.LanguageMetaJson) ?? new LanguageMetaDto();

        return new VocabularyItemDto(
            item.Id,
            item.DeckId,
            item.Word,
            item.SecondaryScript,
            item.Phonetic,
            item.PartOfSpeech,
            item.LevelTag,
            item.MeaningVi,
            item.MeaningTarget,
            item.HanVietOrRoot,
            item.Mnemonic,
            item.AudioUrl,
            examples,
            meta,
            progress?.MasteryState ?? WordMasteryState.New,
            progress?.NextReviewAtUtc,
            progress?.Repetitions ?? 0);
    }

    private static VocabularyDeckSummaryDto MapDeckSummaryFast(
        VocabularyDeck deck,
        int wordCount,
        int masteredCount,
        int dueCount)
    {
        var tags = string.IsNullOrWhiteSpace(deck.TagsCsv)
            ? new List<string>()
            : deck.TagsCsv.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();

        return new VocabularyDeckSummaryDto(
            deck.Id,
            deck.Title,
            deck.Description,
            deck.LanguageCode,
            deck.Category,
            deck.LevelTag,
            deck.Visibility,
            tags,
            deck.AuthorName,
            deck.CoverColor,
            wordCount,
            masteredCount,
            dueCount,
            deck.CloneCount,
            deck.CreatedAtUtc);
    }

    private static VocabularyItem BuildItemEntity(Guid deckId, CreateVocabularyItemRequest req, int orderIndex)
    {
        return new VocabularyItem
        {
            DeckId = deckId,
            Word = req.Word.Trim(),
            SecondaryScript = req.SecondaryScript?.Trim(),
            Phonetic = req.Phonetic.Trim(),
            PartOfSpeech = req.PartOfSpeech.Trim(),
            LevelTag = req.LevelTag.Trim(),
            MeaningVi = req.MeaningVi.Trim(),
            MeaningTarget = req.MeaningTarget?.Trim(),
            HanVietOrRoot = req.HanVietOrRoot?.Trim(),
            Mnemonic = req.Mnemonic?.Trim(),
            OrderIndex = orderIndex,
            ExamplesJson = JsonSerializer.Serialize(req.Examples ?? new List<VocabExampleDto>(), JsonOpts),
            LanguageMetaJson = JsonSerializer.Serialize(req.Meta ?? new LanguageMetaDto(), JsonOpts)
        };
    }

    private static T? SafeDeserialize<T>(string? json)
    {
        if (string.IsNullOrWhiteSpace(json)) return default;
        try { return JsonSerializer.Deserialize<T>(json, JsonOpts); }
        catch { return default; }
    }
}
