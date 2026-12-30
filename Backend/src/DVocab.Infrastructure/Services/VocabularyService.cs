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
        string Word,
        string Phonetic,
        string MeaningVi,
        int OrderIndex);

    private static volatile List<DictIndexRow>? _dictIndexCache;
    private static readonly SemaphoreSlim DictIndexLock = new(1, 1);

    private async Task<List<DictIndexRow>> GetDictionaryIndexAsync()
    {
        var cached = _dictIndexCache;
        if (cached is { Count: > 0 }) return cached;

        await DictIndexLock.WaitAsync();
        try
        {
            if (_dictIndexCache is { Count: > 0 }) return _dictIndexCache;

            var officialDecks = await _db.VocabularyDecks.AsNoTracking()
                .Where(d => d.Visibility == DeckVisibility.Official)
                .Select(d => new { d.Id, d.Title, d.LanguageCode })
                .ToDictionaryAsync(d => d.Id, d => (d.Title, d.LanguageCode));

            var rawRows = await _db.VocabularyItems.AsNoTracking()
                .Where(i => officialDecks.Keys.Contains(i.DeckId))
                .Select(i => new { i.Id, i.DeckId, i.Word, i.Phonetic, i.MeaningVi, i.OrderIndex })
                .ToListAsync();

            var built = new List<DictIndexRow>(rawRows.Count);
            foreach (var r in rawRows)
            {
                if (!officialDecks.TryGetValue(r.DeckId, out var dInfo)) continue;
                built.Add(new DictIndexRow(r.Id, r.DeckId, dInfo.LanguageCode, dInfo.Title, r.Word, r.Phonetic ?? "", r.MeaningVi ?? "", r.OrderIndex));
            }
            _dictIndexCache = built;
            return built;
        }
        finally
        {
            DictIndexLock.Release();
        }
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
            // Showcase balanced starter entries across languages
            picked = pool
                .Where(r => r.OrderIndex < 12)
                .OrderBy(r => r.OrderIndex)
                .Take(take)
                .ToList();
        }
        else
        {
            var exact = new List<DictIndexRow>();
            var prefix = new List<DictIndexRow>();
            var wordContains = new List<DictIndexRow>();
            var viOrPhonetic = new List<DictIndexRow>();

            foreach (var row in pool)
            {
                if (string.Equals(row.Word, clean, StringComparison.OrdinalIgnoreCase))
                {
                    exact.Add(row);
                }
                else if (row.Word.StartsWith(clean, StringComparison.OrdinalIgnoreCase))
                {
                    if (prefix.Count < take * 2) prefix.Add(row);
                }
                else if (row.Word.Contains(clean, StringComparison.OrdinalIgnoreCase))
                {
                    if (wordContains.Count < take * 2) wordContains.Add(row);
                }
                else if (row.MeaningVi.Contains(clean, StringComparison.OrdinalIgnoreCase) ||
                         row.Phonetic.Contains(clean, StringComparison.OrdinalIgnoreCase))
                {
                    if (viOrPhonetic.Count < take * 2) viOrPhonetic.Add(row);
                }
            }

            picked = exact
                .Concat(prefix.OrderBy(r => r.Word.Length))
                .Concat(wordContains.OrderBy(r => r.Word.Length))
                .Concat(viOrPhonetic.OrderBy(r => r.Word.Length))
                .Take(take)
                .ToList();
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
