using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using DVocab.Infrastructure.Persistence;
using DVocab.Infrastructure.Persistence.SeedData;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Services;

public class ReadingAndExamService : IReadingAndExamService
{
    private readonly DVocabDbContext _db;
    private readonly ISrsAndStreakService _streak;
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private static readonly ConcurrentDictionary<string, List<ReadingPassageDto>> ReadingPoolCache = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentDictionary<Guid, ReadingPassageDto> DynamicPassageLookup = new();

    private static readonly Dictionary<string, string[]> TierOrderByLang = new(StringComparer.OrdinalIgnoreCase)
    {
        ["en"] = new[] { "A1", "A2", "B1", "B2", "C1", "C2", "IELTS Core", "TOEIC", "THPT QG", "Chuyên ngành", "Mở rộng" },
        ["zh"] = new[] { "HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6", "HSK 7-9", "Thương mại", "Khoa học", "Báo chí", "Thành ngữ" },
        ["ko"] = new[] { "TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6" },
        ["de"] = new[] { "A1", "A2", "B1", "B2", "C1", "C2" }
    };

    private static readonly Dictionary<string, string> TopicLabelMap = new(StringComparer.OrdinalIgnoreCase)
    {
        ["greetings"] = "Giao tiếp & Chào hỏi",
        ["personal-info"] = "Thông tin cá nhân",
        ["personal"] = "Thông tin Cá nhân & Giới thiệu",
        ["countries"] = "Quốc gia & Quốc tịch",
        ["daily"] = "Sinh hoạt Hằng ngày",
        ["weather"] = "Thời tiết & Mùa trong năm",
        ["clothes"] = "Trang phục & Thời trang",
        ["colors"] = "Màu sắc & Hình dáng",
        ["body"] = "Cơ thể & Sức khỏe",
        ["sports"] = "Thể thao & Vận động",
        ["animals"] = "Động vật & Tự nhiên",
        ["transport"] = "Phương tiện & Giao thông",
        ["family-people"] = "Gia đình & Con người",
        ["family"] = "Gia đình & Người thân",
        ["numbers-quantity"] = "Số đếm & Lượng từ",
        ["numbers"] = "Số đếm & Thời lượng",
        ["time-weather"] = "Thời gian & Thời tiết",
        ["food-drink"] = "Ẩm thực & Đồ uống",
        ["food"] = "Ẩm thực & Nhà hàng",
        ["home-living"] = "Nhà cửa & Đời sống",
        ["home"] = "Nhà ở & Sinh hoạt",
        ["shopping-money"] = "Mua sắm & Tài chính",
        ["shopping"] = "Mua sắm & Tiêu dùng",
        ["travel-transport"] = "Du lịch & Giao thông",
        ["travel"] = "Du lịch & Di chuyển",
        ["city"] = "Đô thị & Giao thông",
        ["school-study"] = "Học tập & Giáo dục",
        ["school-work"] = "Học tập & Công việc",
        ["education"] = "Giáo dục & Trường học",
        ["work-career"] = "Công việc & Công sở",
        ["work"] = "Công việc & Văn phòng",
        ["career"] = "Nghề nghiệp & Sự nghiệp",
        ["leadership"] = "Lãnh đạo & Quản trị",
        ["business"] = "Kinh doanh & Doanh nghiệp",
        ["economy"] = "Kinh tế & Thị trường",
        ["macro-econ"] = "Kinh tế Vĩ mô",
        ["finance-gov"] = "Tài chính & Chính sách",
        ["health-body"] = "Sức khỏe & Cơ thể",
        ["health"] = "Sức khỏe & Y tế",
        ["health-psych"] = "Sức khỏe & Tâm lý",
        ["hobbies-media"] = "Giải trí & Truyền thông",
        ["hobbies"] = "Sở thích & Giải trí",
        ["lifestyle"] = "Lối sống & Thường ngày",
        ["media"] = "Truyền thông & Báo chí",
        ["tech-media"] = "Công nghệ & Truyền thông",
        ["nature-env"] = "Thiên nhiên & Môi trường",
        ["nature"] = "Thiên nhiên & Địa lý",
        ["environment"] = "Môi trường & Khí hậu",
        ["ecology"] = "Sinh thái & Bền vững",
        ["tech-science"] = "Công nghệ & Khoa học",
        ["tech"] = "Công nghệ & Kỹ thuật",
        ["science"] = "Khoa học & Nghiên cứu",
        ["deep-sci"] = "Khoa học Chuyên sâu",
        ["frontier-tech"] = "Công nghệ Tiên phong",
        ["research"] = "Nghiên cứu Học thuật",
        ["society-law"] = "Xã hội & Pháp lý",
        ["society"] = "Xã hội & Cộng đồng",
        ["social"] = "Quan hệ Xã hội",
        ["politics"] = "Chính trị & Đối ngoại",
        ["law-pol"] = "Pháp luật & Chính trị",
        ["law-policy"] = "Luật pháp & Chính sách",
        ["business-economy"] = "Kinh doanh & Kinh tế",
        ["culture-art"] = "Văn hóa & Nghệ thuật",
        ["culture"] = "Văn hóa & Phong tục",
        ["arts"] = "Nghệ thuật & Sáng tạo",
        ["literature"] = "Văn học & Ngôn ngữ",
        ["philosophy"] = "Triết học & Tư duy",
        ["mind-ethics"] = "Tâm lý & Đạo đức",
        ["opinion"] = "Quan điểm & Tranh luận",
        ["argument"] = "Lập luận & Nghị luận",
        ["discourse"] = "Diễn ngôn & Học thuật",
        ["rhetoric"] = "Tu từ & Hùng biện",
        ["feelings-traits"] = "Cảm xúc & Tính cách",
        ["actions-verbs"] = "Động từ & Hành động",
        ["verbs"] = "Động từ Thông dụng",
        ["adjectives"] = "Tính từ & Miêu tả",
        ["pronouns"] = "Đại từ & Xưng hô",
        ["grammar-words"] = "Liên từ & Từ chức năng",
        ["core-extra"] = "Giao tiếp Cốt lõi",
        // Specialized English packs
        ["ielts-acad"] = "IELTS Học thuật",
        ["ielts-econ"] = "IELTS Kinh tế",
        ["ielts-edu"] = "IELTS Giáo dục",
        ["ielts-env"] = "IELTS Môi trường",
        ["ielts-soc"] = "IELTS Xã hội",
        ["ielts-tech"] = "IELTS Công nghệ",
        ["toeic-contract"] = "TOEIC Hợp đồng & Pháp lý",
        ["toeic-finance"] = "TOEIC Tài chính & Ngân hàng",
        ["toeic-hr"] = "TOEIC Nhân sự & Tuyển dụng",
        ["toeic-ops"] = "TOEIC Vận hành & Văn phòng",
        ["thpt-culture"] = "THPT QG Văn hóa",
        ["thpt-edu"] = "THPT QG Giáo dục",
        ["thpt-env"] = "THPT QG Môi trường",
        ["thpt-life"] = "THPT QG Đời sống",
        ["thpt-soc"] = "THPT QG Xã hội",
        ["thpt-tech"] = "THPT QG Công nghệ",
        ["spec-arts"] = "Chuyên ngành Nghệ thuật",
        ["spec-econ"] = "Chuyên ngành Kinh tế",
        ["spec-law"] = "Chuyên ngành Pháp lý",
        ["spec-med"] = "Chuyên ngành Y học",
        ["spec-sci"] = "Chuyên ngành Khoa học",
        ["spec-tech"] = "Chuyên ngành Kỹ thuật",
        ["ext-daily"] = "Đời sống Mở rộng",
        ["ext-media"] = "Báo chí & Truyền thông",
        ["ext-mind"] = "Tư duy & Tâm lý",
        ["ext-nature"] = "Tự nhiên & Khám phá",
        ["ext-travel"] = "Du lịch & Văn hóa",
        ["ext-work"] = "Sự nghiệp & Kinh doanh",
        // Specialized Chinese packs
        ["zh-biz-fin"] = "Tài chính & Ngân hàng",
        ["zh-biz-mkt"] = "Marketing & Thương hiệu",
        ["zh-biz-office"] = "Công sở & Quản trị",
        ["zh-biz-trade"] = "Xuất nhập khẩu & Thương mại",
        ["zh-id-effort"] = "Thành ngữ Ý chí & Nỗ lực",
        ["zh-id-life"] = "Thành ngữ Đời sống",
        ["zh-id-nature"] = "Thành ngữ Thiên nhiên",
        ["zh-id-wisdom"] = "Thành ngữ Trí tuệ & Đối nhân",
        ["zh-news-econ"] = "Báo chí Kinh tế",
        ["zh-news-life"] = "Báo chí Đời sống",
        ["zh-news-soc"] = "Báo chí Xã hội",
        ["zh-news-world"] = "Thời sự Quốc tế",
        ["zh-spec-cult"] = "Chuyên ngành Văn hóa",
        ["zh-spec-law"] = "Chuyên ngành Pháp lý",
        ["zh-spec-med"] = "Chuyên ngành Y dược",
        ["zh-spec-tech"] = "Chuyên ngành Công nghệ"
    };

    private static readonly string[] ReadingGenres =
    {
        "Bản tin ngắn", "Ghi chú đời sống", "Email thực tế", "Nhật ký học tập",
        "Bài viết chuyên đề", "Thông báo & Hướng dẫn", "Blog chia sẻ", "Đoạn hội thoại"
    };

    public ReadingAndExamService(DVocabDbContext db, ISrsAndStreakService streak)
    {
        _db = db;
        _streak = streak;
    }

    public async Task<List<ReadingPassageDto>> GetReadingPassagesAsync(string? languageCode)
    {
        var q = _db.ReadingPassages.AsNoTracking().AsQueryable();
        if (!string.IsNullOrWhiteSpace(languageCode) && languageCode != "all")
            q = q.Where(r => r.LanguageCode == languageCode.ToLowerInvariant());

        var list = await q.OrderBy(r => r.LanguageCode).ThenBy(r => r.LevelTag).ToListAsync();
        return list.Select(MapPassage).ToList();
    }

    public async Task<ReadingPassageDto?> GetReadingPassageByIdAsync(Guid id)
    {
        var p = await _db.ReadingPassages.AsNoTracking().FirstOrDefaultAsync(r => r.Id == id);
        if (p is not null) return MapPassage(p);
        return DynamicPassageLookup.TryGetValue(id, out var dyn) ? dyn : null;
    }

    public async Task<List<ReadingTierDto>> GetReadingTiersAsync(string languageCode)
    {
        var lang = (languageCode ?? "en").Trim().ToLowerInvariant();
        var officialDecks = await _db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.LanguageCode == lang && d.Visibility == DeckVisibility.Official)
            .Select(d => new
            {
                d.LevelTag,
                d.Title,
                d.Category,
                WordCount = d.Items.Count()
            })
            .ToListAsync();

        var curatedCounts = await _db.ReadingPassages
            .AsNoTracking()
            .Where(r => r.LanguageCode == lang)
            .GroupBy(r => r.LevelTag)
            .Select(g => new { LevelTag = g.Key, Count = g.Count() })
            .ToListAsync();
        var curatedMap = curatedCounts.ToDictionary(x => x.LevelTag, x => x.Count, StringComparer.OrdinalIgnoreCase);

        var tiers = new List<ReadingTierDto>();
        foreach (var grp in officialDecks.GroupBy(d => d.LevelTag, StringComparer.OrdinalIgnoreCase))
        {
            var levelTag = grp.First().LevelTag;
            var wordCount = grp.Sum(x => x.WordCount);
            if (wordCount < 300) continue;

            var pool = await GetOrBuildReadingPoolAsync(lang, levelTag);
            if (pool.Count < 300) continue;

            curatedMap.TryGetValue(levelTag, out var curatedCnt);
            var totalQ = pool.Sum(p => p.Questions.Count);
            var topics = pool
                .Select(p => p.Topic)
                .Where(t => !string.IsNullOrWhiteSpace(t))
                .GroupBy(t => t)
                .OrderByDescending(g => g.Count())
                .Take(10)
                .Select(g => g.Key)
                .ToList();

            tiers.Add(new ReadingTierDto(
                levelTag,
                grp.First().Title,
                grp.First().Category,
                curatedCnt,
                pool.Count,
                totalQ,
                topics));
        }

        var order = TierOrderByLang.TryGetValue(lang, out var arr) ? arr : Array.Empty<string>();
        return tiers
            .OrderBy(t =>
            {
                var idx = Array.FindIndex(order, o => string.Equals(o, t.LevelTag, StringComparison.OrdinalIgnoreCase));
                return idx >= 0 ? idx : 999;
            })
            .ThenBy(t => t.LevelTag, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public async Task<ReadingRandomPackDto> GetRandomReadingPackAsync(
        string languageCode,
        string levelTag,
        int count = 6,
        string? topic = null,
        IReadOnlyCollection<string>? excludeIds = null)
    {
        var lang = (languageCode ?? "en").Trim().ToLowerInvariant();
        var clampedCount = Math.Clamp(count, 3, 15);

        if (string.IsNullOrWhiteSpace(levelTag))
        {
            var tiers = await GetReadingTiersAsync(lang);
            levelTag = tiers.FirstOrDefault()?.LevelTag ?? (lang == "zh" ? "HSK 1" : lang == "ko" ? "TOPIK 1" : "A1");
        }

        var pool = await GetOrBuildReadingPoolAsync(lang, levelTag);
        var filtered = string.IsNullOrWhiteSpace(topic) || string.Equals(topic, "all", StringComparison.OrdinalIgnoreCase)
            ? pool
            : pool.Where(p => string.Equals(p.Topic, topic.Trim(), StringComparison.OrdinalIgnoreCase)).ToList();

        if (filtered.Count == 0) filtered = pool;

        var excludeSet = excludeIds is { Count: > 0 }
            ? new HashSet<string>(excludeIds, StringComparer.OrdinalIgnoreCase)
            : new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        var unseen = filtered.Where(p => !excludeSet.Contains(p.Id.ToString())).ToList();
        var seen = filtered.Where(p => excludeSet.Contains(p.Id.ToString())).ToList();

        ShuffleInPlace(unseen);
        var chosen = unseen.Take(clampedCount).ToList();

        if (chosen.Count < clampedCount && seen.Count > 0)
        {
            ShuffleInPlace(seen);
            chosen.AddRange(seen.Take(clampedCount - chosen.Count));
        }

        var seed = Random.Shared.Next(100000, 999999);
        return new ReadingRandomPackDto(
            lang,
            levelTag,
            filtered.Count,
            filtered.Sum(p => p.Questions.Count),
            seed,
            chosen);
    }

    public async Task<SubmitReadingResponse> SubmitReadingAsync(Guid userId, SubmitReadingRequest request)
    {
        string langCode;
        int xpReward;
        List<ReadingQuestionDto> questions;

        var passage = await _db.ReadingPassages.AsNoTracking().FirstOrDefaultAsync(r => r.Id == request.PassageId);
        if (passage is not null)
        {
            langCode = passage.LanguageCode;
            xpReward = passage.XpReward;
            questions = JsonSerializer.Deserialize<List<ReadingQuestionDto>>(passage.QuestionsJson, JsonOpts) ?? new();
        }
        else if (DynamicPassageLookup.TryGetValue(request.PassageId, out var dyn))
        {
            langCode = dyn.LanguageCode;
            xpReward = dyn.XpReward;
            questions = dyn.Questions;
        }
        else
        {
            throw new KeyNotFoundException("Không tìm thấy bài đọc hiểu.");
        }

        int correct = 0;
        foreach (var q in questions)
        {
            if (request.Answers.TryGetValue(q.Id, out var ans) && ans == q.CorrectIndex)
                correct++;
        }

        var scorePercent = questions.Count > 0 ? Math.Round((double)correct / questions.Count * 100.0, 1) : 100;
        var xp = Math.Max(15, (int)Math.Round(xpReward * (0.4 + 0.6 * (scorePercent / 100.0))));
        var mins = Math.Max(1, (int)Math.Ceiling(request.DurationSeconds / 60.0));

        _db.StudySessionLogs.Add(new StudySessionLog
        {
            UserId = userId,
            LanguageCode = langCode,
            Mode = StudyModeType.Reading,
            ScorePercent = scorePercent,
            XpEarned = xp,
            DurationSeconds = Math.Max(1, request.DurationSeconds),
            ItemsCount = questions.Count
        });
        await _db.SaveChangesAsync();

        var streak = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, questions.Count, mins, "Reading");
        return new SubmitReadingResponse(correct, questions.Count, scorePercent, xp, streak);
    }

    public async Task<List<ExamSummaryDto>> GetExamsAsync(Guid userId, string? languageCode, string? levelTag = null)
    {
        var q = _db.Exams.AsNoTracking().Include(e => e.Questions).AsQueryable();
        if (!string.IsNullOrWhiteSpace(languageCode) && languageCode != "all")
            q = q.Where(e => e.LanguageCode == languageCode.ToLowerInvariant());
        if (!string.IsNullOrWhiteSpace(levelTag) && levelTag != "all")
            q = q.Where(e => e.LevelTag == levelTag);

        var exams = await q
            .OrderBy(e => e.LanguageCode)
            .ThenBy(e => e.LevelTag)
            .ThenBy(e => e.ExamType)
            .ToListAsync();

        var bestScores = await _db.ExamAttempts
            .AsNoTracking()
            .Where(a => a.UserId == userId)
            .GroupBy(a => a.ExamId)
            .Select(g => new { ExamId = g.Key, Best = g.Max(x => x.ScorePercent) })
            .ToDictionaryAsync(x => x.ExamId, x => x.Best);

        return exams.Select(e => new ExamSummaryDto(
            e.Id,
            e.LanguageCode,
            e.Title,
            e.Description,
            e.LevelTag,
            e.ExamType,
            e.DurationMinutes,
            e.PassScorePercent,
            e.Questions.Count,
            e.XpReward,
            bestScores.TryGetValue(e.Id, out var best) ? best : null)).ToList();
    }

    public async Task<ExamDetailDto> GenerateLevelExamAsync(Guid userId, GenerateExamRequest request)
    {
        var lang = request.LanguageCode.Trim().ToLowerInvariant();
        var level = request.LevelTag.Trim();

        // Map specialized certification tracks (IELTS, TOEIC, HSK 7-9, TOCFL) cleanly to their richest backing decks
        var mappedDeckLevel = (lang, level) switch
        {
            ("en", "IELTS Academic") => "IELTS Core",
            ("en", "IELTS General") => "B2",
            ("en", "TOEIC L&R") => "TOEIC",
            ("en", "TOEIC Bridge") => "A2",
            ("zh", "HSK 7-9") => "HSK 7-9",
            ("zh", "TOCFL Novice") => "HSK 1",
            ("zh", "TOCFL Band A") => "HSK 2",
            ("zh", "TOCFL Band B") => "HSK 4",
            ("zh", "TOCFL Band C") => "HSK 6",
            _ => level
        };

        var deck = await _db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.LanguageCode == lang && d.LevelTag == mappedDeckLevel)
            .OrderBy(d => d.Visibility)
            .FirstOrDefaultAsync()
            ?? await _db.VocabularyDecks
                .AsNoTracking()
                .Where(d => d.LanguageCode == lang)
                .OrderBy(d => d.Visibility)
                .FirstOrDefaultAsync()
            ?? throw new KeyNotFoundException($"Chưa có bộ từ vựng cho ngôn ngữ {lang.ToUpperInvariant()} hạng {level}.");

        var isTocfl = level.StartsWith("TOCFL", StringComparison.OrdinalIgnoreCase);
        var baseQuery = _db.VocabularyItems
            .AsNoTracking()
            .Where(v => v.DeckId == deck.Id);

        if (isTocfl)
        {
            var tradCount = await baseQuery.CountAsync(v => v.SecondaryScript != null && v.SecondaryScript != "");
            if (tradCount >= 12)
                baseQuery = baseQuery.Where(v => v.SecondaryScript != null && v.SecondaryScript != "");
        }

        var targetTake = Math.Clamp(Math.Max(80, request.QuestionCount + 40), 80, 260);
        var totalWords = await baseQuery.CountAsync();
        var maxOffset = Math.Max(0, totalWords - targetTake);
        var randomOffset = maxOffset > 0 ? Random.Shared.Next(0, maxOffset) : 0;

        var pool = await baseQuery
            .OrderBy(v => v.OrderIndex)
            .Skip(randomOffset)
            .Take(targetTake)
            .ToListAsync();

        if (pool.Count < request.QuestionCount)
        {
            var extra = await _db.VocabularyItems
                .AsNoTracking()
                .Where(v => v.Deck!.LanguageCode == lang && v.DeckId != deck.Id)
                .OrderBy(v => v.OrderIndex)
                .Take(targetTake)
                .ToListAsync();
            pool = pool.Concat(extra).GroupBy(x => x.Word.Trim().ToLowerInvariant()).Select(g => g.First()).ToList();
        }

        // Convert pool display words to Traditional Chinese (繁體字) for generated TOCFL mock exams!
        if (isTocfl)
        {
            foreach (var item in pool)
            {
                if (!string.IsNullOrWhiteSpace(item.SecondaryScript))
                    item.Word = item.SecondaryScript;
            }
        }

        var exam = ExamCatalog.BuildExamFromPool(lang, level, pool, request.QuestionCount);
        _db.Exams.Add(exam);
        await _db.SaveChangesAsync();

        return (await GetExamDetailAsync(userId, exam.Id))!;
    }

    public async Task<ExamDetailDto?> GetExamDetailAsync(Guid userId, Guid examId)
    {
        var exam = await _db.Exams
            .AsNoTracking()
            .Include(e => e.Questions.OrderBy(q => q.OrderIndex))
            .FirstOrDefaultAsync(e => e.Id == examId);
        if (exam is null) return null;

        var best = await _db.ExamAttempts
            .AsNoTracking()
            .Where(a => a.UserId == userId && a.ExamId == examId)
            .Select(a => (double?)a.ScorePercent)
            .MaxAsync();

        var summary = new ExamSummaryDto(
            exam.Id, exam.LanguageCode, exam.Title, exam.Description,
            exam.LevelTag, exam.ExamType, exam.DurationMinutes, exam.PassScorePercent,
            exam.Questions.Count, exam.XpReward, best);

        var qs = exam.Questions.Select(q => new ExamQuestionDto(
            q.Id,
            q.Section,
            q.Prompt,
            q.AudioText,
            q.PassageExcerpt,
            JsonSerializer.Deserialize<List<string>>(q.OptionsJson, JsonOpts) ?? new(),
            q.Points,
            q.OrderIndex)).ToList();

        return new ExamDetailDto(summary, qs);
    }

    public async Task<ExamResultDto> SubmitExamAsync(Guid userId, Guid examId, SubmitExamRequest request)
    {
        var exam = await _db.Exams
            .Include(e => e.Questions.OrderBy(q => q.OrderIndex))
            .FirstOrDefaultAsync(e => e.Id == examId)
            ?? throw new KeyNotFoundException("Không tìm thấy đề thi.");

        int earned = 0;
        int total = 0;
        var details = new List<ExamQuestionFeedbackDto>();

        foreach (var q in exam.Questions)
        {
            total += q.Points;
            request.Answers.TryGetValue(q.Id, out var userAns);
            var isCorrect = !string.IsNullOrWhiteSpace(userAns) &&
                            string.Equals(userAns.Trim(), q.CorrectAnswer.Trim(), StringComparison.OrdinalIgnoreCase);
            var pts = isCorrect ? q.Points : 0;
            earned += pts;

            details.Add(new ExamQuestionFeedbackDto(
                q.Id, q.Prompt, userAns, q.CorrectAnswer, isCorrect, q.ExplanationVi, pts, q.Points));
        }

        var scorePercent = total > 0 ? Math.Round((double)earned / total * 100.0, 1) : 0;
        var passed = scorePercent >= exam.PassScorePercent;
        var xp = passed ? exam.XpReward : Math.Max(20, exam.XpReward / 2);
        var gems = passed ? 40 : 10;

        var attempt = new ExamAttempt
        {
            ExamId = examId,
            UserId = userId,
            ScorePercent = scorePercent,
            EarnedPoints = earned,
            TotalPoints = total,
            Passed = passed,
            DurationSeconds = Math.Max(1, request.DurationSeconds),
            AnswersJson = JsonSerializer.Serialize(request.Answers, JsonOpts)
        };
        _db.ExamAttempts.Add(attempt);

        var user = await _db.Users.FirstAsync(u => u.Id == userId);
        user.Gems += gems;
        await _db.SaveChangesAsync();

        var mins = Math.Max(1, (int)Math.Ceiling(request.DurationSeconds / 60.0));
        var streak = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, exam.Questions.Count, mins, "Exam");

        return new ExamResultDto(attempt.Id, scorePercent, earned, total, passed, xp, gems, details, streak);
    }

    public async Task<List<ExamAttemptSummaryDto>> GetUserExamAttemptsAsync(Guid userId)
    {
        return await _db.ExamAttempts
            .AsNoTracking()
            .Include(a => a.Exam)
            .Where(a => a.UserId == userId)
            .OrderByDescending(a => a.CompletedAtUtc)
            .Take(20)
            .Select(a => new ExamAttemptSummaryDto(
                a.Id,
                a.ExamId,
                a.Exam!.Title,
                a.Exam.LanguageCode,
                a.ScorePercent,
                a.Passed,
                a.CompletedAtUtc))
            .ToListAsync();
    }

    private static ReadingPassageDto MapPassage(ReadingPassage p)
    {
        var glossary = JsonSerializer.Deserialize<List<ReadingGlossaryEntryDto>>(p.GlossaryJson, JsonOpts) ?? new();
        var questions = JsonSerializer.Deserialize<List<ReadingQuestionDto>>(p.QuestionsJson, JsonOpts) ?? new();
        return new ReadingPassageDto(
            p.Id, p.LanguageCode, p.Title, p.LevelTag, p.Topic,
            p.ContentText, p.PhoneticText, p.TranslationVi,
            glossary, questions, p.EstimatedMinutes, p.XpReward);
    }

    private sealed record RawExample(string? Sentence, string? Reading, string? TranslationVi);

    private sealed record VocabSentenceUnit(
        string Word,
        string Phonetic,
        string PartOfSpeech,
        string ShortMeaningVi,
        string Topic,
        string Sentence,
        string Reading,
        string TranslationVi);

    private async Task<List<ReadingPassageDto>> GetOrBuildReadingPoolAsync(string lang, string levelTag)
    {
        var cacheKey = $"{lang}:{levelTag}";
        if (ReadingPoolCache.TryGetValue(cacheKey, out var cached) && cached.Count > 0)
            return cached;

        var pool = new List<ReadingPassageDto>();

        // 1. Include all curated DB passages for this (lang, levelTag)
        var curated = await _db.ReadingPassages
            .AsNoTracking()
            .Where(r => r.LanguageCode == lang && r.LevelTag == levelTag)
            .OrderBy(r => r.Title)
            .ToListAsync();
        foreach (var p in curated)
        {
            pool.Add(MapPassage(p));
        }

        // 2. Build 300+ cohesive thematic reading passages from the tier's verified bilingual vocabulary bank
        var deckIds = await _db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.LanguageCode == lang && d.Visibility == DeckVisibility.Official && d.LevelTag == levelTag)
            .Select(d => d.Id)
            .ToListAsync();

        if (deckIds.Count > 0)
        {
            var rawItems = await _db.VocabularyItems
                .AsNoTracking()
                .Where(i => deckIds.Contains(i.DeckId))
                .Select(i => new
                {
                    i.Word,
                    i.Phonetic,
                    i.PartOfSpeech,
                    i.MeaningVi,
                    i.ExamplesJson,
                    i.LanguageMetaJson
                })
                .ToListAsync();

            var isCjk = lang is "zh" or "ko";
            var units = new List<VocabSentenceUnit>();
            var dedupSent = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

            foreach (var it in rawItems)
            {
                var exs = ParseRawExamples(it.ExamplesJson);
                var shortMean = FirstGloss(it.MeaningVi);
                if (string.IsNullOrWhiteSpace(shortMean)) continue;

                var topic = ExtractTopicLabel(it.LanguageMetaJson);
                foreach (var ex in exs)
                {
                    var sent = (ex.Sentence ?? "").Trim();
                    var vi = CleanVietnamese((ex.TranslationVi ?? "").Trim());
                    if (!IsGoodSentence(sent, vi, isCjk)) continue;
                    if (!dedupSent.Add(NormalizeKey(sent))) continue;

                    units.Add(new VocabSentenceUnit(
                        it.Word.Trim(),
                        (it.Phonetic ?? "").Trim(),
                        string.IsNullOrWhiteSpace(it.PartOfSpeech) ? "Từ vựng" : it.PartOfSpeech.Trim(),
                        shortMean,
                        topic,
                        sent,
                        !string.IsNullOrWhiteSpace(ex.Reading) ? ex.Reading.Trim() : (it.Phonetic ?? "").Trim(),
                        vi));
                    break;
                }
            }

            if (units.Count >= 16)
            {
                var byTopic = units
                    .GroupBy(u => u.Topic)
                    .OrderByDescending(g => g.Count())
                    .ToList();
                var allTopics = byTopic.Select(g => g.Key).ToList();
                if (allTopics.Count < 4)
                {
                    foreach (var fallbackTopic in new[] { "Giao tiếp & Chào hỏi", "Du lịch & Giao thông", "Công việc & Công sở", "Ẩm thực & Đời sống", "Giáo dục & Học tập", "Công nghệ & Khoa học" })
                    {
                        if (!allTopics.Contains(fallbackTopic)) allTopics.Add(fallbackTopic);
                    }
                }

                // Target >= 310 passages per tier (up to 650 for very large tiers so RAM stays ultra-light!)
                int targetDynamicCount = Math.Clamp(Math.Max(310 - pool.Count, units.Count / 3), 305, 650);
                var detRng = new Random(StableHash($"{lang}|{levelTag}|reading-bank-v1"));

                // Build deterministic topic-bucketed windows
                var bucketList = byTopic
                    .Select(g => (Topic: g.Key, Items: g.ToList()))
                    .Where(b => b.Items.Count >= 4)
                    .ToList();
                if (bucketList.Count == 0)
                {
                    bucketList.Add(("Tổng hợp", units));
                }

                int totalBucketWeight = bucketList.Sum(b => b.Items.Count);
                var bucketCursors = new int[bucketList.Count];

                for (int idx = 0; idx < targetDynamicCount; idx++)
                {
                    // Pick bucket proportionally so every topic is richly represented
                    int bIdx = PickWeightedBucket(bucketList, totalBucketWeight, idx);
                    var bucket = bucketList[bIdx];
                    var items = bucket.Items;

                    // Pick 4 distinct sentences from this topic using stride + offset so windows are diverse
                    var chosen4 = new List<VocabSentenceUnit>(4);
                    int startCursor = bucketCursors[bIdx];
                    int stride = items.Count >= 20 ? 1 + (idx % 3) : 1;
                    for (int k = 0; k < 4; k++)
                    {
                        var candidate = items[(startCursor + k * stride) % items.Count];
                        if (chosen4.All(x => x.Word != candidate.Word))
                            chosen4.Add(candidate);
                    }
                    // Fill if small topic bucket wrapped
                    int fillPos = (startCursor + 4) % items.Count;
                    while (chosen4.Count < 4)
                    {
                        var cand = items[fillPos % items.Count];
                        if (chosen4.All(x => x.Sentence != cand.Sentence))
                            chosen4.Add(cand);
                        else
                            chosen4.Add(units[(idx * 7 + chosen4.Count * 13) % units.Count]);
                        fillPos++;
                    }
                    bucketCursors[bIdx] = (startCursor + 2) % items.Count;

                    var passageId = CreateDeterministicGuid($"dvocab-read|{lang}|{levelTag}|{idx + 1}");
                    var genre = ReadingGenres[idx % ReadingGenres.Length];
                    var title = $"{genre}: {bucket.Topic} #{idx + 1} ({levelTag})";

                    var para1Native = $"{chosen4[0].Sentence} {chosen4[1].Sentence}";
                    var para2Native = $"{chosen4[2].Sentence} {chosen4[3].Sentence}";
                    var contentText = $"{para1Native}\n\n{para2Native}";

                    var para1Vi = $"{chosen4[0].TranslationVi} {chosen4[1].TranslationVi}";
                    var para2Vi = $"{chosen4[2].TranslationVi} {chosen4[3].TranslationVi}";
                    var translationVi = $"{para1Vi}\n\n{para2Vi}";

                    var phoneticText = string.Join(
                        "\n\n",
                        new[]
                        {
                            string.Join(" · ", chosen4.Take(2).Select(x => $"{x.Word}: {x.Phonetic}").Where(s => s.Length > 3)),
                            string.Join(" · ", chosen4.Skip(2).Select(x => $"{x.Word}: {x.Phonetic}").Where(s => s.Length > 3))
                        }.Where(s => !string.IsNullOrWhiteSpace(s)));

                    var glossary = chosen4
                        .Select(u => new ReadingGlossaryEntryDto
                        {
                            Word = StripArticleForHighlight(u.Word, lang),
                            Phonetic = u.Phonetic,
                            MeaningVi = u.ShortMeaningVi,
                            PartOfSpeech = u.PartOfSpeech
                        })
                        .GroupBy(g => g.Word, StringComparer.OrdinalIgnoreCase)
                        .Select(g => g.First())
                        .ToList();

                    var questions = BuildFourComprehensionQuestions(
                        passageId, lang, levelTag, bucket.Topic, chosen4, units, allTopics, detRng);

                    var dto = new ReadingPassageDto(
                        passageId,
                        lang,
                        title,
                        levelTag,
                        bucket.Topic,
                        contentText,
                        phoneticText,
                        translationVi,
                        glossary,
                        questions,
                        3,
                        35);

                    pool.Add(dto);
                    DynamicPassageLookup[passageId] = dto;
                }
            }
        }

        if (pool.Count > 0)
        {
            ReadingPoolCache[cacheKey] = pool;
        }
        return pool;
    }

    private static List<ReadingQuestionDto> BuildFourComprehensionQuestions(
        Guid passageId,
        string lang,
        string levelTag,
        string topic,
        List<VocabSentenceUnit> chosen4,
        List<VocabSentenceUnit> allUnits,
        List<string> allTopics,
        Random rng)
    {
        var qs = new List<ReadingQuestionDto>(4);
        var pidShort = passageId.ToString("N")[..8];

        // Q1: Main Topic Comprehension
        var topicDistractors = allTopics
            .Where(t => !string.Equals(t, topic, StringComparison.OrdinalIgnoreCase))
            .OrderBy(_ => rng.Next())
            .Take(3)
            .ToList();
        var (q1Opts, q1Ans) = BuildShuffledOptions(topic, topicDistractors, rng);
        qs.Add(new ReadingQuestionDto
        {
            Id = $"rq-{pidShort}-1",
            Question = "Chủ đề chính được đề cập xuyên suốt đoạn đọc trên là gì?",
            Options = q1Opts,
            CorrectIndex = q1Ans,
            ExplanationVi = $"Các câu và từ vựng trọng tâm ({string.Join(", ", chosen4.Select(x => x.Word))}) đều xoay quanh chủ đề \"{topic}\"."
        });

        // Q2: Vocabulary in Context
        var focusVocab = chosen4[rng.Next(chosen4.Count)];
        var meaningDistractors = PickDistractors(
            allUnits,
            u => u.ShortMeaningVi,
            focusVocab.ShortMeaningVi,
            3,
            rng);
        var (q2Opts, q2Ans) = BuildShuffledOptions(focusVocab.ShortMeaningVi, meaningDistractors, rng);
        qs.Add(new ReadingQuestionDto
        {
            Id = $"rq-{pidShort}-2",
            Question = $"Trong ngữ cảnh đoạn đọc, từ/cụm từ «{focusVocab.Word}» có nghĩa phù hợp nhất là gì?",
            Options = q2Opts,
            CorrectIndex = q2Ans,
            ExplanationVi = $"\"{focusVocab.Word}\" ({focusVocab.Phonetic}) mang nghĩa \"{focusVocab.ShortMeaningVi}\", xuất hiện trong câu: \"{focusVocab.Sentence}\" ({focusVocab.TranslationVi})."
        });

        // Q3: Specific Detail Comprehension
        var detailItem = chosen4.FirstOrDefault(u => u.Word != focusVocab.Word) ?? chosen4[0];
        var detailDistractors = PickDistractors(
            allUnits,
            u => u.TranslationVi,
            detailItem.TranslationVi,
            3,
            rng);
        var (q3Opts, q3Ans) = BuildShuffledOptions(detailItem.TranslationVi, detailDistractors, rng);
        qs.Add(new ReadingQuestionDto
        {
            Id = $"rq-{pidShort}-3",
            Question = $"Theo thông tin trong bài đọc, câu «{detailItem.Sentence}» diễn đạt ý nào sau đây?",
            Options = q3Opts,
            CorrectIndex = q3Ans,
            ExplanationVi = $"Dịch sát nghĩa của câu trong bài ({levelTag}): \"{detailItem.TranslationVi}\"."
        });

        // Q4: Contextual Cloze (Fill-in-the-blank from passage)
        var clozeItem = chosen4.FirstOrDefault(u =>
            u.Word != focusVocab.Word &&
            u.Word != detailItem.Word &&
            ContainsHighlightWord(u.Sentence, u.Word, lang))
            ?? chosen4.FirstOrDefault(u => ContainsHighlightWord(u.Sentence, u.Word, lang))
            ?? chosen4[chosen4.Count - 1];

        var bareWord = StripArticleForHighlight(clozeItem.Word, lang);
        var masked = MaskWordInSentence(clozeItem.Sentence, bareWord);
        if (masked != clozeItem.Sentence)
        {
            var wordDistractors = PickDistractors(
                allUnits,
                u => StripArticleForHighlight(u.Word, lang),
                bareWord,
                3,
                rng);
            var (q4Opts, q4Ans) = BuildShuffledOptions(bareWord, wordDistractors, rng);
            qs.Add(new ReadingQuestionDto
            {
                Id = $"rq-{pidShort}-4",
                Question = $"Chọn từ đúng ngữ cảnh để điền vào chỗ trống trong câu trích từ bài: «{masked}»",
                Options = q4Opts,
                CorrectIndex = q4Ans,
                ExplanationVi = $"Từ cần điền là \"{bareWord}\" ({clozeItem.ShortMeaningVi}) — câu hoàn chỉnh: \"{clozeItem.Sentence}\"."
            });
        }
        else
        {
            // Fallback Q4: Second detail question on another sentence from the passage
            var secondDetail = chosen4[chosen4.Count - 1];
            var fbDistractors = PickDistractors(allUnits, u => u.TranslationVi, secondDetail.TranslationVi, 3, rng);
            var (q4Opts, q4Ans) = BuildShuffledOptions(secondDetail.TranslationVi, fbDistractors, rng);
            qs.Add(new ReadingQuestionDto
            {
                Id = $"rq-{pidShort}-4",
                Question = $"Chi tiết nào sau đây ĐÚNG với nội dung đoạn văn?",
                Options = q4Opts,
                CorrectIndex = q4Ans,
                ExplanationVi = $"Nội dung khớp chính xác với câu trong bài: \"{secondDetail.Sentence}\" → \"{secondDetail.TranslationVi}\"."
            });
        }

        return qs;
    }

    private static (List<string> Options, int CorrectIndex) BuildShuffledOptions(
        string correct,
        List<string> distractors,
        Random rng)
    {
        var opts = new List<string> { correct };
        foreach (var d in distractors)
        {
            if (opts.Count >= 4) break;
            if (!opts.Contains(d, StringComparer.OrdinalIgnoreCase)) opts.Add(d);
        }
        while (opts.Count < 4)
        {
            opts.Add($"Phương án khác #{opts.Count}");
        }
        ShuffleInPlace(opts, rng);
        int idx = opts.FindIndex(o => string.Equals(o, correct, StringComparison.OrdinalIgnoreCase));
        return (opts, Math.Max(0, idx));
    }

    private static List<string> PickDistractors(
        List<VocabSentenceUnit> pool,
        Func<VocabSentenceUnit, string> selector,
        string correctVal,
        int needed,
        Random rng)
    {
        var res = new List<string>(needed);
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { correctVal };
        int attempts = 0;
        while (res.Count < needed && attempts < 60)
        {
            attempts++;
            var cand = selector(pool[rng.Next(pool.Count)]).Trim();
            if (!string.IsNullOrWhiteSpace(cand) && seen.Add(cand))
                res.Add(cand);
        }
        return res;
    }

    private static int PickWeightedBucket(List<(string Topic, List<VocabSentenceUnit> Items)> buckets, int totalWeight, int idx)
    {
        if (buckets.Count <= 1 || totalWeight <= 0) return 0;
        int pos = (idx * 37) % totalWeight;
        int acc = 0;
        for (int i = 0; i < buckets.Count; i++)
        {
            acc += buckets[i].Items.Count;
            if (pos < acc) return i;
        }
        return idx % buckets.Count;
    }

    private static string StripArticleForHighlight(string word, string lang)
    {
        var clean = word.Split(',')[0].Trim();
        if (lang == "de")
        {
            clean = Regex.Replace(clean, @"^(der/die|der|die|das)\s+", "", RegexOptions.IgnoreCase).Trim();
            clean = Regex.Replace(clean, @"^\(sich\)\s+", "", RegexOptions.IgnoreCase).Trim();
        }
        return string.IsNullOrWhiteSpace(clean) ? word.Trim() : clean;
    }

    private static bool ContainsHighlightWord(string sentence, string rawWord, string lang)
    {
        var bare = StripArticleForHighlight(rawWord, lang);
        return bare.Length >= 2 && sentence.Contains(bare, StringComparison.OrdinalIgnoreCase);
    }

    private static string MaskWordInSentence(string sentence, string word)
    {
        if (string.IsNullOrWhiteSpace(word) || word.Length < 2) return sentence;
        var idx = sentence.IndexOf(word, StringComparison.OrdinalIgnoreCase);
        if (idx < 0) return sentence;
        return sentence[..idx] + "________" + sentence[(idx + word.Length)..];
    }

    private static List<RawExample> ParseRawExamples(string? json)
    {
        if (string.IsNullOrWhiteSpace(json) || json.Length < 5) return new List<RawExample>();
        try
        {
            return JsonSerializer.Deserialize<List<RawExample>>(json, JsonOpts) ?? new List<RawExample>();
        }
        catch
        {
            return new List<RawExample>();
        }
    }

    private static string ExtractTopicLabel(string? metaJson)
    {
        if (string.IsNullOrWhiteSpace(metaJson) || metaJson.Length < 5) return "Đời sống & Tổng hợp";
        try
        {
            using var doc = JsonDocument.Parse(metaJson);
            if (doc.RootElement.TryGetProperty("topicId", out var prop))
            {
                var raw = (prop.GetString() ?? "").Trim();
                if (!string.IsNullOrWhiteSpace(raw))
                {
                    return TopicLabelMap.TryGetValue(raw, out var mapped) ? mapped : raw;
                }
            }
        }
        catch
        {
            // ignore
        }
        return "Đời sống & Tổng hợp";
    }

    private static string FirstGloss(string? meaningVi)
    {
        if (string.IsNullOrWhiteSpace(meaningVi)) return "";
        var first = meaningVi.Split(new[] { ';', '|', '\n' }, StringSplitOptions.RemoveEmptyEntries).FirstOrDefault()?.Trim() ?? "";
        if (first.Length > 68) first = first[..65] + "...";
        return first;
    }

    private static string CleanVietnamese(string vi)
    {
        if (string.IsNullOrWhiteSpace(vi)) return "";
        var openCount = vi.Count(c => c == '(');
        var closeCount = vi.Count(c => c == ')');
        if (openCount > closeCount)
        {
            var lastOpen = vi.LastIndexOf('(');
            if (lastOpen > 0) vi = vi[..lastOpen].TrimEnd(' ', ',', ';') + ".";
        }
        return vi.Trim();
    }

    private static bool IsGoodSentence(string target, string vi, bool isCjk)
    {
        if (string.IsNullOrWhiteSpace(target) || string.IsNullOrWhiteSpace(vi)) return false;
        if (isCjk)
        {
            if (target.Length < 5 || target.Length > 220) return false;
        }
        else
        {
            var wc = target.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
            if (wc < 4 || target.Length < 14 || target.Length > 280) return false;
        }
        return vi.Length >= 10 && vi.Length <= 300;
    }

    private static string NormalizeKey(string s)
        => Regex.Replace(s.ToLowerInvariant(), @"[\p{P}\p{S}\s]+", "");

    private static int StableHash(string input)
    {
        var bytes = MD5.HashData(Encoding.UTF8.GetBytes(input));
        return BitConverter.ToInt32(bytes, 0);
    }

    private static Guid CreateDeterministicGuid(string input)
        => new Guid(MD5.HashData(Encoding.UTF8.GetBytes(input)));

    private static void ShuffleInPlace<T>(IList<T> items, Random? rng = null)
    {
        var r = rng ?? Random.Shared;
        for (int i = items.Count - 1; i > 0; i--)
        {
            int j = r.Next(i + 1);
            (items[i], items[j]) = (items[j], items[i]);
        }
    }
}
