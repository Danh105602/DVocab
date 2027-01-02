using System.Text.Json;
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
        return p is null ? null : MapPassage(p);
    }

    public async Task<SubmitReadingResponse> SubmitReadingAsync(Guid userId, SubmitReadingRequest request)
    {
        var passage = await _db.ReadingPassages.AsNoTracking().FirstOrDefaultAsync(r => r.Id == request.PassageId)
            ?? throw new KeyNotFoundException("Không tìm thấy bài đọc hiểu.");

        var questions = JsonSerializer.Deserialize<List<ReadingQuestionDto>>(passage.QuestionsJson, JsonOpts) ?? new();
        int correct = 0;
        foreach (var q in questions)
        {
            if (request.Answers.TryGetValue(q.Id, out var ans) && ans == q.CorrectIndex)
                correct++;
        }

        var scorePercent = questions.Count > 0 ? Math.Round((double)correct / questions.Count * 100.0, 1) : 100;
        var xp = Math.Max(15, (int)Math.Round(passage.XpReward * (0.4 + 0.6 * (scorePercent / 100.0))));
        var mins = Math.Max(1, (int)Math.Ceiling(request.DurationSeconds / 60.0));

        _db.StudySessionLogs.Add(new StudySessionLog
        {
            UserId = userId,
            LanguageCode = passage.LanguageCode,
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
}
