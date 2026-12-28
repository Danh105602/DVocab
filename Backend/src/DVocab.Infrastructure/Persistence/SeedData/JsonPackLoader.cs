using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Persistence.SeedData;

public static class JsonPackLoader
{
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

        var packFiles = new[] { "en.json", "zh.json", "ko.json", "de.json" };
        var existingDecks = await db.VocabularyDecks
            .Where(d => d.Visibility == DeckVisibility.Official)
            .ToListAsync();

        var existingCounts = await db.VocabularyItems
            .GroupBy(i => i.DeckId)
            .Select(g => new { DeckId = g.Key, Count = g.Count() })
            .ToDictionaryAsync(x => x.DeckId, x => x.Count);

        var prevDetect = db.ChangeTracker.AutoDetectChangesEnabled;
        db.ChangeTracker.AutoDetectChangesEnabled = false;

        try
        {
            foreach (var file in packFiles)
            {
                var fullPath = Path.Combine(packDir, file);
                if (!File.Exists(fullPath)) continue;

                var json = await File.ReadAllTextAsync(fullPath);
                var packDecks = JsonSerializer.Deserialize<List<PackDeck>>(json, JsonOpts);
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
                    // Already populated with full pack -> skip for instant restarts!
                    if (currentCount >= pd.Items.Count) continue;

                    var existingWords = (await db.VocabularyItems
                        .AsNoTracking()
                        .Where(i => i.DeckId == targetDeck.Id)
                        .Select(i => i.Word.ToLower())
                        .ToListAsync())
                        .ToHashSet();

                    var orderIdx = currentCount;
                    var batch = new List<VocabularyItem>(1000);

                    foreach (var item in pd.Items)
                    {
                        var wordClean = item.Word.Trim();
                        if (string.IsNullOrWhiteSpace(wordClean)) continue;
                        if (wordClean.Length > 155) wordClean = wordClean[..155];
                        if (!existingWords.Add(wordClean.ToLowerInvariant())) continue;

                        var phonetic = (item.Phonetic ?? string.Empty).Trim();
                        if (phonetic.Length > 195) phonetic = phonetic[..195];

                        batch.Add(new VocabularyItem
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
                        });

                        if (batch.Count >= 1000)
                        {
                            db.VocabularyItems.AddRange(batch);
                            await db.SaveChangesAsync();
                            db.ChangeTracker.Clear();
                            batch.Clear();
                        }
                    }

                    if (batch.Count > 0)
                    {
                        db.VocabularyItems.AddRange(batch);
                        await db.SaveChangesAsync();
                        db.ChangeTracker.Clear();
                    }
                }
            }
        }
        finally
        {
            db.ChangeTracker.AutoDetectChangesEnabled = prevDetect;
        }
    }
}
