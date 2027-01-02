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
            ("en", "A1") => ("Cambridge A1", "Cambridge CEFR A1", 20, 65, 95),
            ("en", "A2") => ("Cambridge A2 KET", "Cambridge A2 Key (KET)", 25, 65, 105),
            ("en", "B1") => ("Cambridge B1 PET", "Cambridge B1 Preliminary (PET)", 30, 70, 120),
            ("en", "B2") => ("IELTS 6.5 / FCE B2", "IELTS 6.5 / Cambridge B2 First", 35, 70, 135),
            ("en", "C1") => ("IELTS 8.0 / CAE C1", "IELTS 8.0 / Cambridge C1 Advanced", 40, 75, 150),
            ("en", "C2") => ("Cambridge C2 CPE", "Cambridge C2 Proficiency (CPE)", 45, 75, 165),
            ("en", "IELTS Academic") => ("IELTS Academic", "IELTS Academic (Band 6.5–8.5)", 35, 70, 180),
            ("en", "IELTS General") => ("IELTS General", "IELTS General Training", 30, 65, 155),
            ("en", "TOEIC L&R") => ("ETS TOEIC L&R", "ETS TOEIC Listening & Reading (10–990)", 30, 65, 175),
            ("en", "TOEIC Bridge") => ("ETS TOEIC Bridge", "ETS TOEIC Bridge (A1–B1)", 20, 60, 130),

            ("zh", "HSK 1") => ("HSK 1", "HSK Cấp 1", 25, 60, 95),
            ("zh", "HSK 2") => ("HSK 2", "HSK Cấp 2", 30, 60, 105),
            ("zh", "HSK 3") => ("HSK 3", "HSK Cấp 3", 35, 65, 120),
            ("zh", "HSK 4") => ("HSK 4", "HSK Cấp 4", 40, 65, 135),
            ("zh", "HSK 5") => ("HSK 5", "HSK Cấp 5", 45, 70, 150),
            ("zh", "HSK 6") => ("HSK 6", "HSK Cấp 6", 50, 70, 165),
            ("zh", "HSK 7-9") => ("HSK 3.0 (7–9)", "HSK 3.0 Cao cấp (Bậc 7–9)", 40, 70, 200),
            ("zh", "TOCFL Novice") => ("TOCFL Novice", "TOCFL 準備級 (Phồn thể Đài Loan)", 20, 60, 110),
            ("zh", "TOCFL Band A") => ("TOCFL Band A", "TOCFL 基礎級 Band A (Phồn thể)", 25, 65, 135),
            ("zh", "TOCFL Band B") => ("TOCFL Band B", "TOCFL 進階高階級 Band B (Phồn thể)", 30, 65, 165),
            ("zh", "TOCFL Band C") => ("TOCFL Band C", "TOCFL 流利精通級 Band C (Phồn thể)", 35, 70, 200),

            ("ko", "TOPIK 1") => ("TOPIK I · Cấp 1", "TOPIK I (Cấp 1)", 25, 60, 95),
            ("ko", "TOPIK 2") => ("TOPIK I · Cấp 2", "TOPIK I (Cấp 2)", 30, 65, 105),
            ("ko", "TOPIK 3") => ("TOPIK II · Cấp 3", "TOPIK II (Cấp 3)", 35, 65, 120),
            ("ko", "TOPIK 4") => ("TOPIK II · Cấp 4", "TOPIK II (Cấp 4)", 40, 70, 135),
            ("ko", "TOPIK 5") => ("TOPIK II · Cấp 5", "TOPIK II (Cấp 5)", 45, 70, 150),
            ("ko", "TOPIK 6") => ("TOPIK II · Cấp 6", "TOPIK II (Cấp 6)", 50, 75, 165),

            ("de", "A1") => ("Goethe A1", "Goethe-Zertifikat A1", 25, 60, 95),
            ("de", "A2") => ("Goethe A2", "Goethe-Zertifikat A2", 30, 65, 105),
            ("de", "B1") => ("Goethe B1", "Goethe-Zertifikat B1", 35, 65, 120),
            ("de", "B2") => ("Goethe B2", "Goethe-Zertifikat B2", 40, 70, 135),
            ("de", "C1") => ("Goethe C1", "Goethe-Zertifikat C1 / TestDaF", 45, 70, 150),
            ("de", "C2") => ("Goethe C2", "Goethe-Zertifikat C2 (GDS)", 50, 75, 165),

            _ => ($"{lang.ToUpperInvariant()} {level}", $"{lang.ToUpperInvariant()} {level}", 20, 70, 95)
        };
    }

    /// <summary>
    /// Guarantees all 72 Structured International Certification Mock Exams
    /// (3 full exam sets per level x 6 tiers x 4 languages:
    ///  Phần 1: Bộ 1 Chuẩn Quốc tế · Phần 2: Bộ 2 Sưu tầm Thực tế · Phần 3: Bộ 3 Thi thử Online Tổng lực).
    /// </summary>
    public static async Task EnsureAllLevelExamsAsync(DVocabDbContext db)
    {
        var canonical = new List<Exam>(120);

        // Phần 1 · Bộ 1: 24 hand-crafted official international certification exams + 12 IELTS/TOEIC/HSK 7-9/TOCFL packs
        var set1 = new List<Exam>();
        set1.AddRange(EnglishExams.BuildAll());
        set1.AddRange(ChineseExams.BuildAll());
        set1.AddRange(KoreanExams.BuildAll());
        set1.AddRange(GermanExams.BuildAll());
        foreach (var e in set1)
        {
            if (!e.ExamType.Contains("Bộ 1"))
                e.ExamType = $"{e.ExamType} · Bộ 1";
        }
        canonical.AddRange(set1);
        canonical.AddRange(IeltsToeicExams.BuildAll());
        canonical.AddRange(Hsk3AndTocflExams.BuildAll());

        // Phần 2 (Bộ 2 · 12 câu) & Phần 3 (Bộ 3 · 15 câu): Built deterministically from our 72 authentic real-world passages
        var allPassages = ReadingCatalog.BuildAllPassages();
        var groupedPassages = allPassages
            .GroupBy(p => (p.LanguageCode.ToLowerInvariant(), p.LevelTag))
            .ToDictionary(g => g.Key, g => g.ToList());

        foreach (var kvp in groupedPassages)
        {
            var (lang, level) = kvp.Key;
            var passages = kvp.Value;
            if (passages.Count < 3) continue;

            canonical.Add(BuildCuratedSetFromPassages(lang, level, setNumber: 2, passages[0], passages[1], null));
            canonical.Add(BuildCuratedSetFromPassages(lang, level, setNumber: 3, passages[1], passages[2], passages[0]));
            if (passages.Count >= 5)
            {
                canonical.Add(BuildCuratedSetFromPassages(lang, level, setNumber: 4, passages[3], passages[4], passages[1]));
                canonical.Add(BuildCuratedSetFromPassages(lang, level, setNumber: 5, passages[4], passages[2], passages[3]));
            }
        }

        var canonicalTitles = canonical.Select(e => e.Title).ToHashSet();

        // Clean up legacy non-canonical exams (keep user-generated Practice sets)
        var existing = await db.Exams.ToListAsync();
        var legacy = existing
            .Where(e => !canonicalTitles.Contains(e.Title) && !e.ExamType.Contains("Practice"))
            .ToList();
        if (legacy.Count > 0)
        {
            db.Exams.RemoveRange(legacy);
            await db.SaveChangesAsync();
        }

        var existingByTitle = (await db.Exams.ToListAsync())
            .Where(e => canonicalTitles.Contains(e.Title))
            .GroupBy(e => e.Title)
            .ToDictionary(g => g.Key, g => g.First());

        var changed = false;
        foreach (var c in canonical)
        {
            if (existingByTitle.TryGetValue(c.Title, out var ex))
            {
                if (ex.ExamType != c.ExamType)
                {
                    ex.ExamType = c.ExamType;
                    changed = true;
                }
            }
            else
            {
                db.Exams.Add(c);
                changed = true;
            }
        }

        if (changed)
        {
            await db.SaveChangesAsync();
        }
    }

    private static Exam BuildCuratedSetFromPassages(
        string lang,
        string level,
        int setNumber,
        ReadingPassage primary,
        ReadingPassage secondary,
        ReadingPassage? tertiary)
    {
        var (examType, certName, baseDur, passPct, baseXp) = GetCertSpec(lang, level);
        var isHeavySet = setNumber == 3 || setNumber == 5;
        var partLabel = setNumber switch
        {
            2 => "Bộ 2 · Sưu tầm",
            3 => "Bộ 3 · Thi thử Online",
            4 => "Bộ 4 · Chuyên đề Thực chiến",
            5 => "Bộ 5 · Tổng ôn Nâng cao",
            _ => $"Bộ {setNumber}"
        };
        var setTitleSuffix = setNumber switch
        {
            2 => $"Đề thi thử Bộ 2 — Sưu tầm Thực tế ({certName})",
            3 => $"Đề thi thử Bộ 3 — Thi thử Online Tổng lực ({certName})",
            4 => $"Đề thi thử Bộ 4 — Chuyên đề Đời sống & Công việc ({certName})",
            5 => $"Đề thi thử Bộ 5 — Tổng ôn Nâng cao Chuyên sâu ({certName})",
            _ => $"Đề thi thử Bộ {setNumber} ({certName})"
        };

        var g1 = SafeDeserialize<List<ReadingGlossaryEntryDto>>(primary.GlossaryJson) ?? new();
        var g2 = SafeDeserialize<List<ReadingGlossaryEntryDto>>(secondary.GlossaryJson) ?? new();
        var g3 = tertiary != null ? (SafeDeserialize<List<ReadingGlossaryEntryDto>>(tertiary.GlossaryJson) ?? new()) : new();
        var allGloss = g1.Concat(g2).Concat(g3).GroupBy(x => x.Word.ToLowerInvariant()).Select(g => g.First()).ToList();

        var q1 = SafeDeserialize<List<ReadingQuestionDto>>(primary.QuestionsJson) ?? new();
        var q2 = SafeDeserialize<List<ReadingQuestionDto>>(secondary.QuestionsJson) ?? new();

        var p1Paras = primary.ContentText.Split("\n\n", StringSplitOptions.RemoveEmptyEntries);
        var p2Paras = secondary.ContentText.Split("\n\n", StringSplitOptions.RemoveEmptyEntries);

        var exam = new Exam
        {
            LanguageCode = lang,
            LevelTag = level,
            ExamType = $"{examType} · {partLabel}",
            Title = $"{level}: {setTitleSuffix}",
            Description = isHeavySet
                ? $"Đề thi thử tổng lực chuẩn {certName} (15 câu · 4 phần: Nghe hiểu thực tế, Từ vựng/Ngữ pháp ngữ cảnh, 2 bài Đọc hiểu & Viết)."
                : $"Bộ đề luyện thi thực tế chuẩn {certName} (12 câu · 4 phần: Nghe hội thoại/văn bản, Từ vựng ngữ cảnh, Đọc hiểu & Viết).",
            DurationMinutes = isHeavySet ? Math.Max(22, baseDur) : Math.Max(18, baseDur - 5),
            PassScorePercent = passPct,
            XpReward = isHeavySet ? baseXp + 25 : baseXp + 15
        };

        int order = 0;

        // 1. LISTENING SECTION (3 Qs in Set 2/4, 4 Qs in Set 3/5)
        int listenCount = isHeavySet ? 4 : 3;
        for (int i = 0; i < listenCount && i < allGloss.Count; i++)
        {
            var target = allGloss[i];
            var sourceText = i % 2 == 0
                ? (p1Paras.ElementAtOrDefault(i % Math.Max(1, p1Paras.Length)) ?? primary.ContentText)
                : (p2Paras.ElementAtOrDefault(i % Math.Max(1, p2Paras.Length)) ?? secondary.ContentText);

            var distractors = allGloss
                .Where(g => !string.Equals(g.Word, target.Word, StringComparison.OrdinalIgnoreCase)
                         && !string.Equals(g.MeaningVi, target.MeaningVi, StringComparison.OrdinalIgnoreCase))
                .Skip((i * 2) % Math.Max(1, allGloss.Count - 3))
                .Take(3)
                .ToList();
            if (distractors.Count < 3)
                distractors = allGloss.Where(g => g.Word != target.Word).Take(3).ToList();

            var opts = RotateOptions(distractors.Select(d => d.MeaningVi).Append(target.MeaningVi).ToList(), i + setNumber);
            var snippet = sourceText.Length > 210 ? sourceText[..210] + "..." : sourceText;

            exam.Questions.Add(new ExamQuestion
            {
                ExamId = exam.Id,
                OrderIndex = order++,
                Section = ExamSkillSection.Listening,
                AudioText = snippet,
                Prompt = $"[Phần Nghe {i + 1} · {examType}] Nghe đoạn audio và chọn nghĩa đúng nhất của từ khóa \"{target.Word}\" xuất hiện trong bài:",
                OptionsJson = J(opts),
                CorrectAnswer = target.MeaningVi,
                ExplanationVi = $"Từ khóa \"{target.Word}\" ({target.Phonetic}, {target.PartOfSpeech}) mang nghĩa: {target.MeaningVi}.",
                Points = 10
            });
        }

        // 2. VOCABULARY / GRAMMAR IN CONTEXT (3 Qs)
        for (int i = 0; i < 3 && (i + listenCount) < allGloss.Count; i++)
        {
            var target = allGloss[i + listenCount];
            var distractors = allGloss
                .Where(g => g.Word != target.Word)
                .Skip((i * 3 + 1) % Math.Max(1, allGloss.Count - 3))
                .Take(3)
                .ToList();
            if (distractors.Count < 3)
                distractors = allGloss.Where(g => g.Word != target.Word).Take(3).ToList();

            var rawPara = primary.ContentText.Contains(target.Word, StringComparison.OrdinalIgnoreCase)
                ? primary.ContentText
                : secondary.ContentText;
            var sentence = ExtractSentenceContaining(rawPara, target.Word);
            var blanked = sentence.Replace(target.Word, "______", StringComparison.OrdinalIgnoreCase);

            var opts = RotateOptions(distractors.Select(d => d.Word).Append(target.Word).ToList(), i + 2 + setNumber);

            exam.Questions.Add(new ExamQuestion
            {
                ExamId = exam.Id,
                OrderIndex = order++,
                Section = ExamSkillSection.Vocabulary,
                PassageExcerpt = blanked,
                Prompt = $"[Từ vựng & Ngữ cảnh · {examType}] Chọn từ phù hợp điền vào chỗ trống (Nghĩa: {target.MeaningVi}):",
                OptionsJson = J(opts),
                CorrectAnswer = target.Word,
                ExplanationVi = $"Đáp án đúng là \"{target.Word}\" ({target.Phonetic}) — {target.MeaningVi}. Câu đầy đủ: \"{sentence}\".",
                Points = 10
            });
        }

        // 3. READING COMPREHENSION SECTION (3 Qs from Primary in Set 2; 6 Qs from Primary + Secondary in Set 3!)
        foreach (var rq in q1.Take(3))
        {
            var correctOpt = rq.Options.ElementAtOrDefault(rq.CorrectIndex) ?? rq.Options.FirstOrDefault() ?? "";
            exam.Questions.Add(new ExamQuestion
            {
                ExamId = exam.Id,
                OrderIndex = order++,
                Section = ExamSkillSection.Reading,
                PassageExcerpt = $"【{primary.Title}】\n{primary.ContentText}",
                Prompt = $"[Đọc hiểu · {primary.Topic}] {rq.Question}",
                OptionsJson = J(rq.Options),
                CorrectAnswer = correctOpt,
                ExplanationVi = rq.ExplanationVi,
                Points = 10
            });
        }

        if (isHeavySet)
        {
            foreach (var rq in q2.Take(3))
            {
                var correctOpt = rq.Options.ElementAtOrDefault(rq.CorrectIndex) ?? rq.Options.FirstOrDefault() ?? "";
                exam.Questions.Add(new ExamQuestion
                {
                    ExamId = exam.Id,
                    OrderIndex = order++,
                    Section = ExamSkillSection.Reading,
                    PassageExcerpt = $"【{secondary.Title}】\n{secondary.ContentText}",
                    Prompt = $"[Đọc hiểu Phần 2 · {secondary.Topic}] {rq.Question}",
                    OptionsJson = J(rq.Options),
                    CorrectAnswer = correctOpt,
                    ExplanationVi = rq.ExplanationVi,
                    Points = 10
                });
            }
        }

        // 4. WRITING / EXPRESSION SECTION (3 Qs in Set 2/4, 2 Qs in Set 3/5)
        int writeCount = isHeavySet ? 2 : 3;
        var writeStart = Math.Max(0, allGloss.Count - writeCount);
        for (int i = 0; i < writeCount && (writeStart + i) < allGloss.Count; i++)
        {
            var target = allGloss[writeStart + i];
            var distractors = allGloss
                .Where(g => g.Word != target.Word)
                .Skip((i * 2) % Math.Max(1, allGloss.Count - 3))
                .Take(3)
                .ToList();
            if (distractors.Count < 3)
                distractors = allGloss.Where(g => g.Word != target.Word).Take(3).ToList();

            var opts = RotateOptions(distractors.Select(d => d.Word).Append(target.Word).ToList(), i + 1 + setNumber);
            var hint = !string.IsNullOrWhiteSpace(target.Phonetic) ? $" [{target.Phonetic}]" : "";

            exam.Questions.Add(new ExamQuestion
            {
                ExamId = exam.Id,
                OrderIndex = order++,
                Section = ExamSkillSection.Writing,
                Prompt = $"[Viết & Dùng từ chính xác · {examType}] Để diễn đạt \"{target.MeaningVi}\" ({target.PartOfSpeech}){hint} trong bài viết chuẩn {level}, cách viết nào chính xác?",
                OptionsJson = J(opts),
                CorrectAnswer = target.Word,
                ExplanationVi = $"Cách viết chuẩn: \"{target.Word}\" ({target.Phonetic}, {target.PartOfSpeech}) — {target.MeaningVi}.",
                Points = 10
            });
        }

        return exam;
    }

    private static string ExtractSentenceContaining(string fullText, string word)
    {
        var chunks = fullText.Split(new[] { '\n', '.', '!', '?', '。', '！', '？' }, StringSplitOptions.RemoveEmptyEntries);
        var match = chunks.FirstOrDefault(c => c.Contains(word, StringComparison.OrdinalIgnoreCase));
        if (!string.IsNullOrWhiteSpace(match)) return match.Trim();
        return fullText.Length > 160 ? fullText[..160].Trim() : fullText.Trim();
    }

    private static List<string> RotateOptions(List<string> items, int seed)
    {
        var list = items.Distinct().ToList();
        if (list.Count <= 1) return list;
        int shift = Math.Abs(seed) % list.Count;
        return list.Skip(shift).Concat(list.Take(shift)).ToList();
    }

    public static Task ExpandOfficialExamsToFullLengthAsync(DVocabDbContext db)
        => FullExamExpander.ExpandOfficialExamsToFullLengthAsync(db);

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
        questionCount = Math.Clamp(questionCount, 6, Math.Min(200, pool.Count));

        var rng = Random.Shared;
        var withExamples = pool.Where(p => !string.IsNullOrWhiteSpace(p.ExamplesJson) && p.ExamplesJson.Length > 10).OrderBy(_ => rng.Next()).ToList();
        var others = pool.Where(p => string.IsNullOrWhiteSpace(p.ExamplesJson) || p.ExamplesJson.Length <= 10).OrderBy(_ => rng.Next()).ToList();
        var selected = withExamples.Concat(others).Take(questionCount).ToList();

        var exam = new Exam
        {
            LanguageCode = languageCode.ToLowerInvariant(),
            Title = $"{levelTag}: Đề thi thử Bộ mở rộng #{rng.Next(100, 999)} ({questionCount} câu)",
            Description = $"Đề thi thử tạo tự động chuẩn {examType} (Nghe hiểu ngữ cảnh · Ngữ pháp/Từ vựng · Đọc điền từ · Viết).",
            LevelTag = levelTag,
            ExamType = $"{examType} · Practice",
            DurationMinutes = Math.Max(12, questionCount),
            PassScorePercent = passPct,
            XpReward = Math.Max(75, questionCount * 7)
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
