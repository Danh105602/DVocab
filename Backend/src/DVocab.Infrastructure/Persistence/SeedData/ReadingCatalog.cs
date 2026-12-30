using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Infrastructure.Persistence.SeedData.Readings;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Persistence.SeedData;

public static class ReadingCatalog
{
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    internal static string J(object obj) => JsonSerializer.Serialize(obj, JsonOpts);

    internal static ReadingPassage Build(
        string languageCode,
        string levelTag,
        string topic,
        string title,
        string contentText,
        string phoneticText,
        string translationVi,
        int estimatedMinutes,
        int xpReward,
        ReadingGlossaryEntryDto[] glossary,
        ReadingQuestionDto[] questions) => new()
        {
            LanguageCode = languageCode,
            LevelTag = levelTag,
            Topic = topic,
            Title = title,
            ContentText = contentText,
            PhoneticText = phoneticText,
            TranslationVi = translationVi,
            EstimatedMinutes = estimatedMinutes,
            XpReward = xpReward,
            GlossaryJson = J(glossary),
            QuestionsJson = J(questions)
        };

    public static List<ReadingPassage> BuildAllPassages()
    {
        var list = new List<ReadingPassage>(120);
        list.AddRange(EnglishReadings.Build());
        list.AddRange(EnglishReadingsExtra.Build());
        list.AddRange(EnglishReadingsVol3.Build());
        list.AddRange(ChineseReadings.Build());
        list.AddRange(ChineseReadingsExtra.Build());
        list.AddRange(ChineseReadingsVol3.Build());
        list.AddRange(KoreanReadings.Build());
        list.AddRange(KoreanReadingsExtra.Build());
        list.AddRange(KoreanReadingsVol3.Build());
        list.AddRange(GermanReadings.Build());
        list.AddRange(GermanReadingsExtra.Build());
        list.AddRange(GermanReadingsVol3.Build());
        return list;
    }

    public static async Task EnsureAllLevelPassagesAsync(DVocabDbContext db)
    {
        var canonical = BuildAllPassages();
        var canonicalTitles = canonical.Select(p => p.Title).ToHashSet();

        var existing = await db.ReadingPassages.ToListAsync();
        var existingTitles = existing.Select(p => p.Title).ToHashSet();

        // Remove legacy 4-passage placeholders if upgrading to full 24-passage library
        var legacy = existing.Where(p => !canonicalTitles.Contains(p.Title)).ToList();
        if (legacy.Count > 0)
        {
            db.ReadingPassages.RemoveRange(legacy);
            await db.SaveChangesAsync();
        }

        var existingByTitle = existing
            .Where(p => canonicalTitles.Contains(p.Title))
            .GroupBy(p => p.Title)
            .ToDictionary(g => g.Key, g => g.First());

        var changed = false;
        foreach (var c in canonical)
        {
            if (existingByTitle.TryGetValue(c.Title, out var ex))
            {
                if (ex.ContentText != c.ContentText || ex.QuestionsJson != c.QuestionsJson || ex.Topic != c.Topic)
                {
                    ex.Topic = c.Topic;
                    ex.LevelTag = c.LevelTag;
                    ex.ContentText = c.ContentText;
                    ex.PhoneticText = c.PhoneticText;
                    ex.TranslationVi = c.TranslationVi;
                    ex.GlossaryJson = c.GlossaryJson;
                    ex.QuestionsJson = c.QuestionsJson;
                    ex.EstimatedMinutes = c.EstimatedMinutes;
                    ex.XpReward = c.XpReward;
                    changed = true;
                }
            }
            else
            {
                db.ReadingPassages.Add(c);
                changed = true;
            }
        }

        if (changed)
        {
            await db.SaveChangesAsync();
        }
    }
}
