using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using DVocab.Infrastructure.Persistence.SeedData.Exams;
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
            ("en", "A1") => ("Cambridge A1", "Đề luyện tập bổ sung chuẩn Cambridge A1", 12, 65, 85),
            ("en", "A2") => ("Cambridge A2 KET", "Đề luyện tập bổ sung chuẩn Cambridge A2 Key", 15, 65, 95),
            ("en", "B1") => ("Cambridge B1 PET", "Đề luyện tập bổ sung chuẩn Cambridge B1 PET", 15, 70, 105),
            ("en", "B2") => ("IELTS 6.5 / FCE B2", "Đề luyện tập bổ sung chuẩn IELTS / FCE B2", 18, 70, 115),
            ("en", "C1") => ("IELTS 8.0 / CAE C1", "Đề luyện tập bổ sung chuẩn IELTS / CAE C1", 20, 75, 135),
            ("en", "C2") => ("Cambridge C2 CPE", "Đề luyện tập bổ sung chuẩn Cambridge C2 CPE", 20, 75, 150),

            ("zh", "HSK 1") => ("HSK 1", "Đề luyện tập bổ sung chuẩn HSK 1", 12, 60, 85),
            ("zh", "HSK 2") => ("HSK 2", "Đề luyện tập bổ sung chuẩn HSK 2", 15, 60, 95),
            ("zh", "HSK 3") => ("HSK 3", "Đề luyện tập bổ sung chuẩn HSK 3", 15, 65, 105),
            ("zh", "HSK 4") => ("HSK 4", "Đề luyện tập bổ sung chuẩn HSK 4", 18, 65, 120),
            ("zh", "HSK 5") => ("HSK 5", "Đề luyện tập bổ sung chuẩn HSK 5", 20, 70, 135),
            ("zh", "HSK 6") => ("HSK 6", "Đề luyện tập bổ sung chuẩn HSK 6", 20, 70, 150),

            ("ko", "TOPIK 1") => ("TOPIK I · Cấp 1", "Đề luyện tập bổ sung chuẩn TOPIK 1", 12, 60, 85),
            ("ko", "TOPIK 2") => ("TOPIK I · Cấp 2", "Đề luyện tập bổ sung chuẩn TOPIK 2", 15, 65, 95),
            ("ko", "TOPIK 3") => ("TOPIK II · Cấp 3", "Đề luyện tập bổ sung chuẩn TOPIK 3", 15, 65, 105),
            ("ko", "TOPIK 4") => ("TOPIK II · Cấp 4", "Đề luyện tập bổ sung chuẩn TOPIK 4", 18, 70, 120),
            ("ko", "TOPIK 5") => ("TOPIK II · Cấp 5", "Đề luyện tập bổ sung chuẩn TOPIK 5", 20, 70, 135),
            ("ko", "TOPIK 6") => ("TOPIK II · Cấp 6", "Đề luyện tập bổ sung chuẩn TOPIK 6", 20, 75, 150),

            ("de", "A1") => ("Goethe A1", "Đề luyện tập bổ sung chuẩn Goethe A1", 12, 60, 85),
            ("de", "A2") => ("Goethe A2", "Đề luyện tập bổ sung chuẩn Goethe A2", 15, 65, 95),
            ("de", "B1") => ("Goethe B1", "Đề luyện tập bổ sung chuẩn Goethe B1", 15, 65, 110),
            ("de", "B2") => ("Goethe B2", "Đề luyện tập bổ sung chuẩn Goethe B2", 18, 70, 125),
            ("de", "C1") => ("Goethe C1", "Đề luyện tập bổ sung chuẩn Goethe C1", 20, 70, 140),
            ("de", "C2") => ("Goethe C2", "Đề luyện tập bổ sung chuẩn Goethe C2", 20, 75, 155),

            _ => ($"{lang.ToUpperInvariant()} {level}", $"Đề luyện thi {lang.ToUpperInvariant()} {level}", 15, 70, 90)
        };
    }

    /// <summary>
    /// Replaces legacy/placeholder exams and guarantees all 24 Authentic International Certification Exams
    /// (Cambridge/IELTS A1–C2, HSK 1–6, TOPIK 1–6, Goethe A1–C2) exist in SQL Server / PostgreSQL.
    /// </summary>
    public static async Task EnsureAllLevelExamsAsync(DVocabDbContext db)
    {
        var canonical = new List<Exam>();
        canonical.AddRange(EnglishExams.BuildAll());
        canonical.AddRange(ChineseExams.BuildAll());
        canonical.AddRange(KoreanExams.BuildAll());
        canonical.AddRange(GermanExams.BuildAll());

        var canonicalTitles = canonical.Select(e => e.Title).ToHashSet();

        // Remove legacy non-international exams so the Exam Center contains strictly authentic international exams
        var existing = await db.Exams.ToListAsync();
        var legacy = existing.Where(e => !canonicalTitles.Contains(e.Title) && !e.ExamType.Contains("Practice")).ToList();
        if (legacy.Count > 0)
        {
            db.Exams.RemoveRange(legacy);
            await db.SaveChangesAsync();
        }

        var existingTitles = (await db.Exams.AsNoTracking().Select(e => e.Title).ToListAsync()).ToHashSet();
        var toAdd = canonical.Where(e => !existingTitles.Contains(e.Title)).ToList();
        if (toAdd.Count > 0)
        {
            db.Exams.AddRange(toAdd);
            await db.SaveChangesAsync();
        }
    }

    /// <summary>
    /// Builds an extra randomized practice exam for a specific Language & Level
    /// mixing contextual listening, cloze reading, grammar (der/die/das, pinyin), and writing tasks.
    /// </summary>
    public static Exam BuildExamFromPool(
        string languageCode,
        string levelTag,
        List<VocabularyItem> pool,
        int questionCount = 12)
    {
        var (examType, _, _, passPct, _) = GetCertSpec(languageCode, levelTag);
        questionCount = Math.Clamp(questionCount, 6, Math.Min(20, pool.Count));

        var rng = Random.Shared;
        // Prefer items that have real contextual example sentences!
        var withExamples = pool.Where(p => !string.IsNullOrWhiteSpace(p.ExamplesJson) && p.ExamplesJson.Length > 10).OrderBy(_ => rng.Next()).ToList();
        var others = pool.Where(p => string.IsNullOrWhiteSpace(p.ExamplesJson) || p.ExamplesJson.Length <= 10).OrderBy(_ => rng.Next()).ToList();
        var selected = withExamples.Concat(others).Take(questionCount).ToList();

        var exam = new Exam
        {
            LanguageCode = languageCode.ToLowerInvariant(),
            Title = $"Đề luyện thêm chuẩn {examType} #{rng.Next(100, 999)} ({questionCount} câu)",
            Description = $"Đề luyện tập bổ sung chuẩn {examType} (Nghe hiểu ngữ cảnh · Ngữ pháp/Từ vựng · Đọc điền từ · Viết).",
            LevelTag = levelTag,
            ExamType = $"{examType} · Practice",
            DurationMinutes = Math.Max(10, questionCount),
            PassScorePercent = passPct,
            XpReward = Math.Max(70, questionCount * 7)
        };

        int listenEnd = Math.Max(2, questionCount / 4);
        int vocabEnd = listenEnd + Math.Max(3, (int)Math.Round(questionCount * 0.35));
        int readEnd = Math.Min(questionCount - 1, vocabEnd + Math.Max(2, questionCount / 5));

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
                var speakTarget = firstEx != null ? firstEx.Sentence : item.Word;
                var opts = distractors.Select(d => d.MeaningVi).Append(item.MeaningVi).OrderBy(_ => rng.Next()).ToList();
                q = new ExamQuestion
                {
                    ExamId = exam.Id, OrderIndex = i, Section = ExamSkillSection.Listening,
                    AudioText = speakTarget,
                    Prompt = $"[Nghe hiểu · {examType}] Nghe đoạn audio và chọn nội dung / nghĩa tương ứng:",
                    OptionsJson = J(opts), CorrectAnswer = item.MeaningVi,
                    ExplanationVi = $"Nội dung nghe: \"{speakTarget}\" — Từ khóa \"{item.Word}\" ({item.Phonetic}): {item.MeaningVi}.",
                    Points = 10
                };
            }
            else if (i < vocabEnd)
            {
                if (languageCode == "de" && meta.Article is "der" or "die" or "das")
                {
                    var bare = item.Word.StartsWith(meta.Article + " ", StringComparison.OrdinalIgnoreCase)
                        ? item.Word[(meta.Article.Length + 1)..] : item.Word;
                    q = new ExamQuestion
                    {
                        ExamId = exam.Id, OrderIndex = i, Section = ExamSkillSection.Vocabulary,
                        Prompt = $"[Grammatik · {examType}] Chọn mạo từ đúng (Nominativ): \"___ {bare}\" ({item.MeaningVi})",
                        OptionsJson = J(new[] { "der", "die", "das", "die (Plural)" }),
                        CorrectAnswer = meta.Article,
                        ExplanationVi = $"Giống chuẩn là \"{item.Word}\" ({item.PartOfSpeech}).",
                        Points = 10
                    };
                }
                else if (languageCode == "zh" && !string.IsNullOrWhiteSpace(item.Phonetic))
                {
                    var pinOpts = distractors.Where(d => !string.IsNullOrWhiteSpace(d.Phonetic)).Select(d => d.Phonetic).Distinct().Take(3).Append(item.Phonetic).OrderBy(_ => rng.Next()).ToList();
                    q = pinOpts.Count == 4
                        ? new ExamQuestion
                        {
                            ExamId = exam.Id, OrderIndex = i, Section = ExamSkillSection.Vocabulary,
                            Prompt = $"[词汇 · {examType}] Chọn Pinyin chuẩn của chữ Hán \"{item.Word}\" ({item.MeaningVi}):",
                            OptionsJson = J(pinOpts), CorrectAnswer = item.Phonetic,
                            ExplanationVi = $"\"{item.Word}\" đọc là {item.Phonetic} ({item.MeaningVi}).",
                            Points = 10
                        }
                        : BuildClozeQuestion(exam.Id, i, examType, item, firstEx, distractors, rng);
                }
                else
                {
                    q = BuildClozeQuestion(exam.Id, i, examType, item, firstEx, distractors, rng);
                }
            }
            else if (i < readEnd)
            {
                q = BuildClozeQuestion(exam.Id, i, examType, item, firstEx, distractors, rng);
                q.Section = ExamSkillSection.Reading;
            }
            else
            {
                var wordOpts = distractors.Select(d => d.Word).Append(item.Word).OrderBy(_ => rng.Next()).ToList();
                var hint = !string.IsNullOrWhiteSpace(item.Phonetic) ? $" ({item.Phonetic})" : "";
                q = new ExamQuestion
                {
                    ExamId = exam.Id, OrderIndex = i, Section = ExamSkillSection.Writing,
                    Prompt = $"[Viết / Chính tả · {examType}] Chọn cách viết chuẩn xác cho nghĩa: \"{item.MeaningVi}\"{hint}",
                    OptionsJson = J(wordOpts), CorrectAnswer = item.Word,
                    ExplanationVi = $"Cách viết chuẩn: \"{item.Word}\" ({item.PartOfSpeech}) — {item.MeaningVi}.",
                    Points = 10
                };
            }

            exam.Questions.Add(q);
        }

        return exam;
    }

    private static ExamQuestion BuildClozeQuestion(
        Guid examId, int idx, string examType, VocabularyItem item, VocabExampleDto? ex, List<VocabularyItem> distractors, Random rng)
    {
        if (ex != null && ex.Sentence.Contains(item.Word, StringComparison.OrdinalIgnoreCase))
        {
            var blanked = ex.Sentence.Replace(item.Word, "______", StringComparison.OrdinalIgnoreCase);
            var wordOpts = distractors.Select(d => d.Word).Append(item.Word).OrderBy(_ => rng.Next()).ToList();
            return new ExamQuestion
            {
                ExamId = examId, OrderIndex = idx, Section = ExamSkillSection.Vocabulary,
                PassageExcerpt = blanked,
                Prompt = $"[Điền từ ngữ cảnh · {examType}] Chọn từ phù hợp điền vào chỗ trống (Nghĩa: {item.MeaningVi}):",
                OptionsJson = J(wordOpts), CorrectAnswer = item.Word,
                ExplanationVi = $"Câu chuẩn: \"{ex.Sentence}\"" + (!string.IsNullOrWhiteSpace(ex.TranslationVi) ? $" ({ex.TranslationVi})" : ""),
                Points = 10
            };
        }

        var opts = distractors.Select(d => d.MeaningVi).Append(item.MeaningVi).OrderBy(_ => rng.Next()).ToList();
        return new ExamQuestion
        {
            ExamId = examId, OrderIndex = idx, Section = ExamSkillSection.Vocabulary,
            PassageExcerpt = ex?.Sentence,
            Prompt = $"[Ngữ cảnh · {examType}] Trong trình độ {item.LevelTag}, từ \"{item.Word}\" ({item.Phonetic}) biểu đạt ý nghĩa nào?",
            OptionsJson = J(opts), CorrectAnswer = item.MeaningVi,
            ExplanationVi = $"\"{item.Word}\" ({item.Phonetic}) — {item.MeaningVi}.",
            Points = 10
        };
    }

    private static T? SafeDeserialize<T>(string? json)
    {
        if (string.IsNullOrWhiteSpace(json)) return default;
        try { return JsonSerializer.Deserialize<T>(json, JsonOpts); }
        catch { return default; }
    }
}
