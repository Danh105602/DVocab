using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Persistence.SeedData;

public static class JsonPackLoader
{
    private static readonly (string FileName, string VersionTag)[] PackFiles =
    {
        ("en.json", "v8-80k"),
        ("zh.json", "v8-80k"),
        ("ko.json", "v7-50k"),
        ("de.json", "v7-50k")
    };

    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private class PackDeck
    {
        public string LanguageCode { get; set; } = string.Empty;
        public string LevelTag { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string CoverColor { get; set; } = "#3b66f5";
        public List<string>? Tags { get; set; }
        public List<PackItem> Items { get; set; } = new();
    }

    private class PackItem
    {
        public string Word { get; set; } = string.Empty;
        public string? SecondaryScript { get; set; }
        public string Phonetic { get; set; } = string.Empty;
        public string PartOfSpeech { get; set; } = string.Empty;
        public string LevelTag { get; set; } = string.Empty;
        public string MeaningVi { get; set; } = string.Empty;
        public string? MeaningTarget { get; set; }
        public string? HanVietOrRoot { get; set; }
        public string? Mnemonic { get; set; }
        public List<VocabExampleDto>? Examples { get; set; }
        public LanguageMetaDto? Meta { get; set; }
    }

    public static async Task ImportJsonPacksAsync(DVocabDbContext db)
    {
        // Locate SeedPacks folder cleanly across dotnet run & bin output
        var candidates = new[]
        {
            Path.Combine(AppContext.BaseDirectory, "SeedPacks"),
            Path.Combine(Directory.GetCurrentDirectory(), "SeedPacks"),
            Path.Combine(Directory.GetCurrentDirectory(), "src", "DVocab.Api", "SeedPacks")
        };

        var packDir = candidates.FirstOrDefault(Directory.Exists);
        if (packDir is null) return;

        var existingDecks = await db.VocabularyDecks
            .Where(d => d.Visibility == DeckVisibility.Official)
            .ToListAsync();

        var existingCounts = await db.VocabularyItems
            .GroupBy(i => i.DeckId)
            .Select(g => new { DeckId = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.DeckId, x => x.Count);

        var prevDetect = db.ChangeTracker.AutoDetectChangesEnabled;
        db.ChangeTracker.AutoDetectChangesEnabled = false;
        db.Database.SetCommandTimeout(240);

        try
        {
            foreach (var (file, packVersionTag) in PackFiles)
            {
                var fullPath = Path.Combine(packDir, file);
                if (!File.Exists(fullPath)) continue;

                // Quick pre-check: if every official deck for this language already carries packVersionTag, skip deserializing the whole JSON!
                var langCode = Path.GetFileNameWithoutExtension(file);
                var langDecks = existingDecks.Where(d => string.Equals(d.LanguageCode, langCode, StringComparison.OrdinalIgnoreCase)).ToList();
                var expectedMinDecks = langCode is "en" ? 14 : langCode is "zh" ? 13 : 8;
                if (langDecks.Count >= expectedMinDecks &&
                    langDecks.All(d => (d.TagsCsv ?? string.Empty).Contains(packVersionTag, StringComparison.OrdinalIgnoreCase)))
                {
                    continue;
                }

                List<PackDeck>? packDecks;
                await using (var fs = File.OpenRead(fullPath))
                {
                    packDecks = await JsonSerializer.DeserializeAsync<List<PackDeck>>(fs, JsonOpts);
                }
                if (packDecks is null) continue;

                foreach (var pd in packDecks)
                {
                    var targetDeck = existingDecks.FirstOrDefault(d =>
                        string.Equals(d.LanguageCode, pd.LanguageCode, StringComparison.OrdinalIgnoreCase) &&
                        string.Equals(d.LevelTag, pd.LevelTag, StringComparison.OrdinalIgnoreCase));

                    if (targetDeck is null)
                    {
                        targetDeck = new VocabularyDeck
                        {
                            Title = pd.Title,
                            Description = pd.Description,
                            LanguageCode = pd.LanguageCode,
                            Category = pd.Category,
                            LevelTag = pd.LevelTag,
                            Visibility = DeckVisibility.Official,
                            TagsCsv = pd.Tags != null ? string.Join(",", pd.Tags) : pd.LevelTag,
                            AuthorName = "DVocab Official",
                            CoverColor = pd.CoverColor
                        };
                        db.VocabularyDecks.Add(targetDeck);
                        await db.SaveChangesAsync();
                        existingDecks.Add(targetDeck);
                    }

                    var currentCount = existingCounts.GetValueOrDefault(targetDeck.Id, 0);
                    var hasCurrentPackVersion = (targetDeck.TagsCsv ?? string.Empty)
                        .Contains(packVersionTag, StringComparison.OrdinalIgnoreCase);

                    // Sync clean GVocab category, title & description on existing official decks
                    if (!string.IsNullOrWhiteSpace(pd.Category) && !string.Equals(targetDeck.Category, pd.Category, StringComparison.Ordinal))
                    {
                        targetDeck.Category = pd.Category;
                        db.Entry(targetDeck).State = EntityState.Modified;
                    }
                    if (!string.IsNullOrWhiteSpace(pd.Title) && !string.Equals(targetDeck.Title, pd.Title, StringComparison.Ordinal))
                    {
                        targetDeck.Title = pd.Title;
                        targetDeck.Description = pd.Description ?? targetDeck.Description;
                        db.Entry(targetDeck).State = EntityState.Modified;
                    }

                    // Already populated with latest v5-50k pack -> skip for instant restarts!
                    if (hasCurrentPackVersion && currentCount >= pd.Items.Count) continue;

                    // Load existing items for this deck so we can refresh items in-place without breaking SRS links
                    var existingByWord = new Dictionary<string, VocabularyItem>(StringComparer.OrdinalIgnoreCase);
                    var existingItems = await db.VocabularyItems
                        .Where(i => i.DeckId == targetDeck.Id)
                        .OrderBy(i => i.OrderIndex)
                        .ToListAsync();
                    foreach (var exItem in existingItems)
                    {
                        var k = exItem.Word.Trim();
                        if (!existingByWord.ContainsKey(k)) existingByWord[k] = exItem;
                    }

                    // Track canonical words belonging to this v5 deck so obsolete cross-deck duplicates are pruned safely
                    var validPackWords = new HashSet<string>(
                        pd.Items.Select(x => x.Word.Trim()).Where(w => w.Length > 0),
                        StringComparer.OrdinalIgnoreCase);

                    var orderIdx = existingItems.Count;
                    var insertBatch = new List<VocabularyItem>(600);
                    var updatedCount = 0;

                    foreach (var item in pd.Items)
                    {
                        var wordClean = item.Word.Trim();
                        if (string.IsNullOrWhiteSpace(wordClean)) continue;
                        if (wordClean.Length > 155) wordClean = wordClean[..155];

                        var phonetic = (item.Phonetic ?? string.Empty).Trim();
                        if (phonetic.Length > 195) phonetic = phonetic[..195];

                        if (existingByWord.TryGetValue(wordClean, out var existing))
                        {
                            // Refresh pack items in-place with v5 verified meanings, examples & exact topicId
                            existing.Phonetic = !string.IsNullOrWhiteSpace(phonetic) ? phonetic : existing.Phonetic;
                            existing.PartOfSpeech = !string.IsNullOrWhiteSpace(item.PartOfSpeech) ? item.PartOfSpeech : existing.PartOfSpeech;
                            existing.MeaningVi = item.MeaningVi ?? wordClean;
                            existing.MeaningTarget = item.MeaningTarget;
                            existing.HanVietOrRoot = item.HanVietOrRoot ?? existing.HanVietOrRoot;
                            existing.SecondaryScript = item.SecondaryScript ?? existing.SecondaryScript;
                            if (item.Examples is { Count: > 0 })
                                existing.ExamplesJson = JsonSerializer.Serialize(item.Examples, JsonOpts);
                            if (item.Meta is not null)
                                existing.LanguageMetaJson = JsonSerializer.Serialize(item.Meta, JsonOpts);
                            db.Entry(existing).State = EntityState.Modified;
                            updatedCount++;

                            if (updatedCount % 500 == 0)
                            {
                                await db.SaveChangesAsync();
                            }
                            continue;
                        }

                        var newItem = new VocabularyItem
                        {
                            DeckId = targetDeck.Id,
                            Word = wordClean,
                            SecondaryScript = item.SecondaryScript,
                            Phonetic = phonetic,
                            PartOfSpeech = item.PartOfSpeech ?? string.Empty,
                            LevelTag = pd.LevelTag,
                            MeaningVi = item.MeaningVi ?? wordClean,
                            MeaningTarget = item.MeaningTarget,
                            HanVietOrRoot = item.HanVietOrRoot,
                            Mnemonic = item.Mnemonic,
                            OrderIndex = orderIdx++,
                            ExamplesJson = JsonSerializer.Serialize(item.Examples ?? new List<VocabExampleDto>(), JsonOpts),
                            LanguageMetaJson = JsonSerializer.Serialize(item.Meta ?? new LanguageMetaDto(), JsonOpts)
                        };

                        existingByWord[wordClean] = newItem;
                        insertBatch.Add(newItem);

                        if (insertBatch.Count >= 600)
                        {
                            db.VocabularyItems.AddRange(insertBatch);
                            await db.SaveChangesAsync();
                            insertBatch.Clear();
                        }
                    }

                    if (insertBatch.Count > 0)
                    {
                        db.VocabularyItems.AddRange(insertBatch);
                        await db.SaveChangesAsync();
                        insertBatch.Clear();
                    }

                    // Safely prune any legacy duplicate items from this deck that are no longer in v5 and have no SRS progress
                    if (existingItems.Count > 0)
                    {
                        var candidatesToRemove = existingItems
                            .Where(x => !validPackWords.Contains(x.Word.Trim()))
                            .ToList();
                        if (candidatesToRemove.Count > 0)
                        {
                            var candIds = candidatesToRemove.Select(x => x.Id).ToList();
                            var protectedIds = await db.UserWordProgresses
                                .AsNoTracking()
                                .Where(p => candIds.Contains(p.VocabularyItemId))
                                .Select(p => p.VocabularyItemId)
                                .ToHashSetAsync();
                            var removable = candidatesToRemove.Where(x => !protectedIds.Contains(x.Id)).ToList();
                            if (removable.Count > 0)
                            {
                                db.VocabularyItems.RemoveRange(removable);
                            }
                        }
                    }

                    // Mark deck as upgraded to current pack version
                    var deckToTag = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.Id == targetDeck.Id);
                    if (deckToTag is not null && !(deckToTag.TagsCsv ?? string.Empty).Contains(packVersionTag, StringComparison.OrdinalIgnoreCase))
                    {
                        deckToTag.TagsCsv = string.IsNullOrWhiteSpace(deckToTag.TagsCsv)
                            ? packVersionTag
                            : $"{deckToTag.TagsCsv},{packVersionTag}";
                        db.Entry(deckToTag).State = EntityState.Modified;
                    }

                    await db.SaveChangesAsync();
                    db.ChangeTracker.Clear();
                }

                // Release large pack graph cleanly before reading next language pack (important on 512MB Render Free tier!)
                packDecks = null;
                GC.Collect();
            }
            DVocab.Infrastructure.Services.VocabularyTopicCatalog.ClearCache();
            DVocab.Infrastructure.Services.VocabularyService.ClearDictionaryCache();
        }
        finally
        {
            db.ChangeTracker.AutoDetectChangesEnabled = prevDetect;
        }
    }
}
