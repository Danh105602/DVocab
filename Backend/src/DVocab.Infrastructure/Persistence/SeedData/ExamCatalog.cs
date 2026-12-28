using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Persistence.SeedData;

public static class ExamCatalog
{
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private static string J(object o) => JsonSerializer.Serialize(o, JsonOpts);

    public static (string ExamType, string CertName, int DurationMin, int PassPct, int Xp) GetCertSpec(string lang, string level)
    {
        return (lang.ToLowerInvariant(), level) switch
        {
            ("en", "A1") => ("Cambridge A1", "Đề thi chuẩn CEFR A1 — Nền tảng giao tiếp", 12, 65, 80),
            ("en", "A2") => ("Cambridge A2 Key", "Đề thi chuẩn CEFR A2 — Giao tiếp đời sống (KET)", 15, 65, 90),
            ("en", "B1") => ("Cambridge B1 PET", "Đề thi chuẩn CEFR B1 — Trung cấp & Công sở", 15, 70, 100),
            ("en", "B2") => ("IELTS 6.5 / FCE B2", "Đề thi chuẩn CEFR B2 — Luyện thi IELTS / FCE", 18, 70, 110),
            ("en", "C1") => ("IELTS 8.0 / CAE C1", "Đề thi chuẩn CEFR C1 — Học thuật cao cấp", 20, 75, 130),
            ("en", "C2") => ("Cambridge C2 CPE", "Đề thi chuẩn CEFR C2 — Thành thạo bản xứ", 20, 75, 150),

            ("zh", "HSK 1") => ("HSK 1 Chuẩn", "Đề thi chuẩn HSK 1 — Sơ cấp I (150 từ)", 12, 60, 80),
            ("zh", "HSK 2") => ("HSK 2 Chuẩn", "Đề thi chuẩn HSK 2 — Sơ cấp II", 15, 60, 90),
            ("zh", "HSK 3") => ("HSK 3 Chuẩn", "Đề thi chuẩn HSK 3 — Trung cấp I", 15, 65, 100),
            ("zh", "HSK 4") => ("HSK 4 Chuẩn", "Đề thi chuẩn HSK 4 — Trung cấp II", 18, 65, 115),
            ("zh", "HSK 5") => ("HSK 5 Chuẩn", "Đề thi chuẩn HSK 5 — Cao cấp I", 20, 70, 130),
            ("zh", "HSK 6") => ("HSK 6 Chuẩn", "Đề thi chuẩn HSK 6 — Cao cấp II & Thành ngữ", 20, 70, 150),

            ("ko", "TOPIK 1") => ("TOPIK I · Cấp 1", "Đề thi chuẩn TOPIK 1 — Sơ cấp Nền tảng", 12, 60, 80),
            ("ko", "TOPIK 2") => ("TOPIK I · Cấp 2", "Đề thi chuẩn TOPIK 2 — Sơ cấp Hoàn chỉnh", 15, 65, 90),
            ("ko", "TOPIK 3") => ("TOPIK II · Cấp 3", "Đề thi chuẩn TOPIK 3 — Trung cấp I", 15, 65, 100),
            ("ko", "TOPIK 4") => ("TOPIK II · Cấp 4", "Đề thi chuẩn TOPIK 4 — Trung cấp II & Công sở", 18, 70, 115),
            ("ko", "TOPIK 5") => ("TOPIK II · Cấp 5", "Đề thi chuẩn TOPIK 5 — Cao cấp I", 20, 70, 130),
            ("ko", "TOPIK 6") => ("TOPIK II · Cấp 6", "Đề thi chuẩn TOPIK 6 — Cao cấp II", 20, 75, 150),

            ("de", "A1") => ("Goethe A1", "Đề thi chuẩn Goethe-Zertifikat A1 (Start Deutsch 1)", 12, 60, 80),
            ("de", "A2") => ("Goethe A2", "Đề thi chuẩn Goethe-Zertifikat A2", 15, 65, 90),
            ("de", "B1") => ("Goethe B1", "Đề thi chuẩn Goethe-Zertifikat B1", 15, 65, 105),
            ("de", "B2") => ("Goethe B2", "Đề thi chuẩn Goethe-Zertifikat B2", 18, 70, 120),
            ("de", "C1") => ("Goethe C1 / TestDaF", "Đề thi chuẩn Goethe-Zertifikat C1", 20, 70, 135),
            ("de", "C2") => ("Goethe C2 GDS", "Đề thi chuẩn Goethe-Zertifikat C2", 20, 75, 150),

            _ => ($"{lang.ToUpperInvariant()} {level}", $"Đề thi chuẩn {lang.ToUpperInvariant()} hạng {level}", 15, 70, 90)
        };
    }

    /// <summary>
    /// Ensures every single (Language x 6 Levels = 24 official certification exams) exists in DB.
    /// </summary>
    public static async Task EnsureAllLevelExamsAsync(DVocabDbContext db)
    {
        var tiers = new (string Lang, string[] Levels)[]
        {
            ("en", new[] { "A1", "A2", "B1", "B2", "C1", "C2" }),
            ("zh", new[] { "HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6" }),
            ("ko", new[] { "TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6" }),
            ("de", new[] { "A1", "A2", "B1", "B2", "C1", "C2" }),
        };

        var existingKeys = (await db.Exams
            .AsNoTracking()
            .Select(e => e.LanguageCode + "|" + e.LevelTag)
            .ToListAsync())
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        var officialDecks = await db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.Visibility == DeckVisibility.Official)
            .ToListAsync();

        var added = false;
        foreach (var (lang, levels) in tiers)
        {
            foreach (var lv in levels)
            {
                if (existingKeys.Contains($"{lang}|{lv}")) continue;

                var deck = officialDecks.FirstOrDefault(d =>
                    d.LanguageCode.Equals(lang, StringComparison.OrdinalIgnoreCase) &&
                    d.LevelTag.Equals(lv, StringComparison.OrdinalIgnoreCase));
                if (deck is null) continue;

                var pool = await db.VocabularyItems
                    .AsNoTracking()
                    .Where(v => v.DeckId == deck.Id && v.OrderIndex < 60)
                    .OrderBy(v => v.OrderIndex)
                    .Take(60)
                    .ToListAsync();

                if (pool.Count < 4) continue;

                var exam = BuildExamFromPool(lang, lv, pool, questionCount: 10, isOfficialSeed: true);
                db.Exams.Add(exam);
                added = true;
            }
        }

        if (added)
        {
            await db.SaveChangesAsync();
        }
    }

    /// <summary>
    /// Builds a structured 4-skill standardized Mock Exam (Listening, Vocabulary, Reading, Writing)
    /// from real VocabularyItems of a given Language & Proficiency Tier.
    /// </summary>
    public static Exam BuildExamFromPool(
        string languageCode,
        string levelTag,
        List<VocabularyItem> pool,
        int questionCount = 12,
        bool isOfficialSeed = false)
    {
        var (examType, certTitle, durationMin, passPct, xpReward) = GetCertSpec(languageCode, levelTag);
        questionCount = Math.Clamp(questionCount, 6, Math.Min(25, pool.Count));

        var rng = Random.Shared;
        var shuffled = pool.OrderBy(_ => isOfficialSeed ? _.OrderIndex : rng.Next()).ToList();
        var selected = shuffled.Take(questionCount).ToList();

        var exam = new Exam
        {
            LanguageCode = languageCode.ToLowerInvariant(),
            Title = isOfficialSeed
                ? certTitle
                : $"Đề luyện thi {examType} #{rng.Next(100, 999)} ({questionCount} câu)",
            Description = $"Đề thi 4 kỹ năng chuẩn {examType}: Nghe hiểu · Từ vựng · Đọc hiểu ngữ cảnh · Ngữ pháp/Viết.",
            LevelTag = levelTag,
            ExamType = isOfficialSeed ? examType : $"{examType} Practice",
            DurationMinutes = Math.Max(8, questionCount),
            PassScorePercent = passPct,
            XpReward = isOfficialSeed ? xpReward : Math.Max(60, questionCount * 7)
        };

        // Split questions cleanly across 4 sections: Listening (25%), Vocabulary (35%), Reading (20%), Writing/Grammar (20%)
        int listenEnd = Math.Max(2, questionCount / 4);
        int vocabEnd = listenEnd + Math.Max(3, (int)Math.Round(questionCount * 0.35));
        int readEnd = Math.Min(questionCount - 1, vocabEnd + Math.Max(2, questionCount / 5));

        int pointsPerQ = 10;
        for (int i = 0; i < selected.Count; i++)
        {
            var item = selected[i];
            var distractors = pool
                .Where(x => x.Id != item.Id && !string.Equals(x.MeaningVi, item.MeaningVi, StringComparison.OrdinalIgnoreCase))
                .OrderBy(_ => rng.Next())
                .Take(3)
                .ToList();

            if (distractors.Count < 3) continue;

            var examples = SafeDeserialize<List<VocabExampleDto>>(item.ExamplesJson) ?? new();
            var meta = SafeDeserialize<LanguageMetaDto>(item.LanguageMetaJson) ?? new();
            var firstEx = examples.FirstOrDefault(e => !string.IsNullOrWhiteSpace(e.Sentence));

            ExamQuestion q;

            if (i < listenEnd)
            {
                // SECTION 1: LISTENING (Nghe từ/câu và chọn nghĩa hoặc từ đúng)
                var speakTarget = firstEx != null && i % 2 == 1 ? firstEx.Sentence : item.Word;
                var opts = distractors.Select(d => d.MeaningVi).Append(item.MeaningVi).OrderBy(_ => rng.Next()).ToList();
                q = new ExamQuestion
                {
                    ExamId = exam.Id,
                    OrderIndex = i,
                    Section = ExamSkillSection.Listening,
                    AudioText = speakTarget,
                    Prompt = firstEx != null && i % 2 == 1
                        ? $"Nghe câu mẫu ({examType}) và chọn ý nghĩa tương ứng của từ khóa chính:"
                        : $"Nghe phát âm ({examType}) và chọn nghĩa đúng của từ vừa nghe:",
                    OptionsJson = J(opts),
                    CorrectAnswer = item.MeaningVi,
                    ExplanationVi = $"Âm thanh đọc: \"{speakTarget}\" — Từ \"{item.Word}\" ({item.Phonetic}) có nghĩa là: {item.MeaningVi}.",
                    Points = pointsPerQ
                };
            }
            else if (i < vocabEnd)
            {
                // SECTION 2: VOCABULARY (with language-specific exam format!)
                if (languageCode == "de" && meta.Article is "der" or "die" or "das")
                {
                    var bareNoun = item.Word.StartsWith(meta.Article + " ", StringComparison.OrdinalIgnoreCase)
                        ? item.Word[(meta.Article.Length + 1)..]
                        : item.Word;
                    var opts = new List<string> { "der", "die", "das", "die (Plural)" };
                    q = new ExamQuestion
                    {
                        ExamId = exam.Id,
                        OrderIndex = i,
                        Section = ExamSkillSection.Vocabulary,
                        Prompt = $"Chọn mạo từ giống (Artikel) đúng cho danh từ tiếng Đức: \"___ {bareNoun}\" ({item.MeaningVi})",
                        OptionsJson = J(opts),
                        CorrectAnswer = meta.Article,
                        ExplanationVi = $"Danh từ chuẩn là \"{item.Word}\" ({item.PartOfSpeech})" + (meta.Plural != null ? $", số nhiều: {meta.Plural}." : "."),
                        Points = pointsPerQ
                    };
                }
                else if (languageCode == "zh" && !string.IsNullOrWhiteSpace(item.Phonetic) && i % 2 == 0)
                {
                    var pinOpts = distractors
                        .Where(d => !string.IsNullOrWhiteSpace(d.Phonetic))
                        .Select(d => d.Phonetic)
                        .Distinct()
                        .Take(3)
                        .Append(item.Phonetic)
                        .OrderBy(_ => rng.Next())
                        .ToList();
                    if (pinOpts.Count == 4)
                    {
                        q = new ExamQuestion
                        {
                            ExamId = exam.Id,
                            OrderIndex = i,
                            Section = ExamSkillSection.Vocabulary,
                            Prompt = $"Chọn phiên âm Pinyin chính xác của chữ Hán \"{item.Word}\" ({item.MeaningVi}):",
                            OptionsJson = J(pinOpts),
                            CorrectAnswer = item.Phonetic,
                            ExplanationVi = $"\"{item.Word}\" đọc là {item.Phonetic}" + (meta.HanViet != null ? $" (Hán Việt: {meta.HanViet})." : "."),
                            Points = pointsPerQ
                        };
                    }
                    else
                    {
                        q = BuildMeaningQuestion(exam.Id, i, item, distractors, pointsPerQ, rng);
                    }
                }
                else
                {
                    q = BuildMeaningQuestion(exam.Id, i, item, distractors, pointsPerQ, rng);
                }
            }
            else if (i < readEnd)
            {
                // SECTION 3: READING IN CONTEXT (Điền từ / Đọc hiểu câu ví dụ)
                if (firstEx != null && firstEx.Sentence.Contains(item.Word, StringComparison.OrdinalIgnoreCase))
                {
                    var blanked = firstEx.Sentence.Replace(item.Word, "______", StringComparison.OrdinalIgnoreCase);
                    var wordOpts = distractors.Select(d => d.Word).Append(item.Word).OrderBy(_ => rng.Next()).ToList();
                    q = new ExamQuestion
                    {
                        ExamId = exam.Id,
                        OrderIndex = i,
                        Section = ExamSkillSection.Reading,
                        PassageExcerpt = blanked,
                        Prompt = $"Đọc câu ngữ cảnh trên và chọn từ đúng điền vào chỗ trống (Gợi ý: {item.MeaningVi}):",
                        OptionsJson = J(wordOpts),
                        CorrectAnswer = item.Word,
                        ExplanationVi = $"Câu hoàn chỉnh: \"{firstEx.Sentence}\"" + (!string.IsNullOrWhiteSpace(firstEx.TranslationVi) ? $" — Dịch: {firstEx.TranslationVi}" : ""),
                        Points = pointsPerQ
                    };
                }
                else
                {
                    var opts = distractors.Select(d => d.MeaningVi).Append(item.MeaningVi).OrderBy(_ => rng.Next()).ToList();
                    q = new ExamQuestion
                    {
                        ExamId = exam.Id,
                        OrderIndex = i,
                        Section = ExamSkillSection.Reading,
                        PassageExcerpt = firstEx?.Sentence ?? $"{item.Word} ({item.Phonetic})",
                        Prompt = $"Trong câu/cụm trên, từ \"{item.Word}\" mang nghĩa nào sau đây?",
                        OptionsJson = J(opts),
                        CorrectAnswer = item.MeaningVi,
                        ExplanationVi = $"\"{item.Word}\" ({item.Phonetic}) = {item.MeaningVi}.",
                        Points = pointsPerQ
                    };
                }
            }
            else
            {
                // SECTION 4: WRITING / REVERSE RECOGNITION (Chọn đúng cách viết ngoại ngữ từ nghĩa)
                var wordOpts = distractors.Select(d => d.Word).Append(item.Word).OrderBy(_ => rng.Next()).ToList();
                var hint = !string.IsNullOrWhiteSpace(item.Phonetic) ? $" [{item.Phonetic}]" : "";
                q = new ExamQuestion
                {
                    ExamId = exam.Id,
                    OrderIndex = i,
                    Section = ExamSkillSection.Writing,
                    Prompt = $"Chọn đúng cách viết của từ có nghĩa: \"{item.MeaningVi}\"{hint}",
                    OptionsJson = J(wordOpts),
                    CorrectAnswer = item.Word,
                    ExplanationVi = $"Cách viết đúng là \"{item.Word}\" ({item.PartOfSpeech}) — {item.MeaningVi}.",
                    Points = pointsPerQ
                };
            }

            exam.Questions.Add(q);
        }

        return exam;
    }

    private static ExamQuestion BuildMeaningQuestion(
        Guid examId, int index, VocabularyItem item, List<VocabularyItem> distractors, int points, Random rng)
    {
        var opts = distractors.Select(d => d.MeaningVi).Append(item.MeaningVi).OrderBy(_ => rng.Next()).ToList();
        var phon = !string.IsNullOrWhiteSpace(item.Phonetic) ? $" ({item.Phonetic})" : "";
        return new ExamQuestion
        {
            ExamId = examId,
            OrderIndex = index,
            Section = ExamSkillSection.Vocabulary,
            Prompt = $"Từ \"{item.Word}\"{phon} có nghĩa là gì?",
            OptionsJson = J(opts),
            CorrectAnswer = item.MeaningVi,
            ExplanationVi = $"\"{item.Word}\"{phon} ({item.PartOfSpeech}) nghĩa là: {item.MeaningVi}.",
            Points = points
        };
    }

    private static T? SafeDeserialize<T>(string? json)
    {
        if (string.IsNullOrWhiteSpace(json)) return default;
        try { return JsonSerializer.Deserialize<T>(json, JsonOpts); }
        catch { return default; }
    }
}
