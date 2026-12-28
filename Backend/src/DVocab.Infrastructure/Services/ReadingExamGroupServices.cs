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

        var deck = await _db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.LanguageCode == lang && d.LevelTag == level)
            .OrderBy(d => d.Visibility)
            .FirstOrDefaultAsync()
            ?? throw new KeyNotFoundException($"Chưa có bộ từ vựng cho ngôn ngữ {lang.ToUpperInvariant()} hạng {level}.");

        var totalWords = await _db.VocabularyItems.AsNoTracking().CountAsync(v => v.DeckId == deck.Id);
        var maxOffset = Math.Max(0, totalWords - 80);
        var randomOffset = maxOffset > 0 ? Random.Shared.Next(0, maxOffset) : 0;

        var pool = await _db.VocabularyItems
            .AsNoTracking()
            .Where(v => v.DeckId == deck.Id)
            .OrderBy(v => v.OrderIndex)
            .Skip(randomOffset)
            .Take(80)
            .ToListAsync();

        if (pool.Count < 6)
        {
            pool = await _db.VocabularyItems
                .AsNoTracking()
                .Where(v => v.DeckId == deck.Id)
                .OrderBy(v => v.OrderIndex)
                .Take(80)
                .ToListAsync();
        }

        var exam = ExamCatalog.BuildExamFromPool(lang, level, pool, request.QuestionCount, isOfficialSeed: false);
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

public class StudyGroupService : IStudyGroupService
{
    private readonly DVocabDbContext _db;

    public StudyGroupService(DVocabDbContext db)
    {
        _db = db;
    }

    public async Task<List<StudyGroupSummaryDto>> GetGroupsAsync(Guid userId, string? languageCode)
    {
        var q = _db.StudyGroups
            .AsNoTracking()
            .Include(g => g.Members)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(languageCode) && languageCode != "all")
            q = q.Where(g => g.LanguageCode == languageCode.ToLowerInvariant());

        var groups = await q.OrderByDescending(g => g.Members.Count).ToListAsync();
        return groups.Select(g => new StudyGroupSummaryDto(
            g.Id,
            g.Name,
            g.Description,
            g.LanguageCode,
            g.TargetLevel,
            g.InviteCode,
            g.Members.Count,
            g.MaxMembers,
            g.Members.Any(m => m.UserId == userId),
            g.Members.Sum(m => m.WeeklyXp))).ToList();
    }

    public async Task<StudyGroupDetailDto?> GetGroupDetailAsync(Guid userId, Guid groupId)
    {
        var group = await _db.StudyGroups
            .AsNoTracking()
            .Include(g => g.Members).ThenInclude(m => m.User)
            .Include(g => g.Messages.OrderByDescending(msg => msg.SentAtUtc).Take(50))
            .Include(g => g.SharedDecks).ThenInclude(sd => sd.VocabularyDeck)
            .FirstOrDefaultAsync(g => g.Id == groupId);

        if (group is null) return null;

        var sharedDeckIds = group.SharedDecks.Select(sd => sd.VocabularyDeckId).ToList();
        var sharedDeckCounts = sharedDeckIds.Count > 0
            ? await _db.VocabularyItems.AsNoTracking()
                .Where(i => sharedDeckIds.Contains(i.DeckId))
                .GroupBy(i => i.DeckId)
                .Select(g => new { DeckId = g.Key, Count = g.Count() })
                .ToDictionaryAsync(x => x.DeckId, x => x.Count)
            : new Dictionary<Guid, int>();

        var summary = new StudyGroupSummaryDto(
            group.Id, group.Name, group.Description, group.LanguageCode,
            group.TargetLevel, group.InviteCode, group.Members.Count,
            group.MaxMembers, group.Members.Any(m => m.UserId == userId),
            group.Members.Sum(m => m.WeeklyXp));

        var members = group.Members
            .Where(m => m.User is not null)
            .OrderByDescending(m => m.WeeklyXp)
            .ThenByDescending(m => m.User!.CurrentStreak)
            .Select(m => new GroupMemberDto(
                m.UserId,
                m.User!.DisplayName,
                m.User.AvatarColor,
                m.Role,
                m.User.CurrentStreak,
                m.WeeklyXp,
                m.User.TotalXp,
                m.User.Level))
            .ToList();

        var deckTitles = group.SharedDecks
            .Where(sd => sd.VocabularyDeck is not null)
            .ToDictionary(sd => sd.VocabularyDeckId, sd => sd.VocabularyDeck!.Title);

        var messages = group.Messages
            .OrderBy(m => m.SentAtUtc)
            .Select(m => new GroupMessageDto(
                m.Id,
                m.StudyGroupId,
                m.UserId,
                m.SenderName,
                m.SenderAvatarColor,
                m.Content,
                m.SharedDeckId,
                m.SharedDeckId.HasValue && deckTitles.TryGetValue(m.SharedDeckId.Value, out var t) ? t : null,
                m.SentAtUtc))
            .ToList();

        var sharedDecks = group.SharedDecks
            .Where(sd => sd.VocabularyDeck is not null)
            .Select(sd =>
            {
                var d = sd.VocabularyDeck!;
                var tags = string.IsNullOrWhiteSpace(d.TagsCsv)
                    ? new List<string>()
                    : d.TagsCsv.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();
                var cnt = sharedDeckCounts.GetValueOrDefault(d.Id, 0);
                return new VocabularyDeckSummaryDto(
                    d.Id, d.Title, d.Description, d.LanguageCode, d.Category,
                    d.LevelTag, d.Visibility, tags, d.AuthorName, d.CoverColor,
                    cnt, 0, cnt, d.CloneCount, d.CreatedAtUtc);
            })
            .ToList();

        return new StudyGroupDetailDto(summary, members, messages, sharedDecks);
    }

    public async Task<StudyGroupDetailDto> CreateGroupAsync(Guid userId, CreateGroupRequest request)
    {
        var code = $"{request.LanguageCode.ToUpperInvariant()}-{Random.Shared.Next(1000, 9999)}";
        var group = new StudyGroup
        {
            Name = request.Name.Trim(),
            Description = request.Description.Trim(),
            LanguageCode = request.LanguageCode.Trim().ToLowerInvariant(),
            TargetLevel = string.IsNullOrWhiteSpace(request.TargetLevel) ? "B1" : request.TargetLevel.Trim(),
            InviteCode = code,
            OwnerId = userId
        };

        var user = await _db.Users.FirstAsync(u => u.Id == userId);
        group.Members.Add(new StudyGroupMember
        {
            StudyGroupId = group.Id,
            UserId = userId,
            Role = GroupRole.Owner,
            WeeklyXp = 120
        });
        group.Messages.Add(new GroupMessage
        {
            StudyGroupId = group.Id,
            UserId = userId,
            SenderName = user.DisplayName,
            SenderAvatarColor = user.AvatarColor,
            Content = $"Chào mừng mọi người đến với nhóm {group.Name}! Cùng nhau giữ chuỗi Streak mỗi ngày nhé!"
        });

        _db.StudyGroups.Add(group);
        await _db.SaveChangesAsync();
        return (await GetGroupDetailAsync(userId, group.Id))!;
    }

    public async Task<StudyGroupDetailDto?> JoinGroupAsync(Guid userId, Guid groupId)
    {
        var group = await _db.StudyGroups.Include(g => g.Members).FirstOrDefaultAsync(g => g.Id == groupId);
        if (group is null) return null;

        if (!group.Members.Any(m => m.UserId == userId))
        {
            var user = await _db.Users.FirstAsync(u => u.Id == userId);
            _db.StudyGroupMembers.Add(new StudyGroupMember
            {
                StudyGroupId = groupId,
                UserId = userId,
                Role = GroupRole.Member,
                WeeklyXp = Math.Min(user.TotalXp, 150)
            });
            _db.GroupMessages.Add(new GroupMessage
            {
                StudyGroupId = groupId,
                UserId = userId,
                SenderName = user.DisplayName,
                SenderAvatarColor = user.AvatarColor,
                Content = $"👋 {user.DisplayName} vừa tham gia nhóm (🔥 Streak {user.CurrentStreak} ngày)!"
            });
            await _db.SaveChangesAsync();
        }

        return await GetGroupDetailAsync(userId, groupId);
    }

    public async Task<StudyGroupDetailDto?> JoinByInviteCodeAsync(Guid userId, string inviteCode)
    {
        var clean = inviteCode.Trim().ToUpperInvariant();
        var group = await _db.StudyGroups.FirstOrDefaultAsync(g => g.InviteCode.ToUpper() == clean);
        if (group is null) return null;
        return await JoinGroupAsync(userId, group.Id);
    }

    public async Task<GroupMessageDto> PostMessageAsync(Guid userId, Guid groupId, SendGroupMessageRequest request)
    {
        var user = await _db.Users.FirstAsync(u => u.Id == userId);
        var msg = new GroupMessage
        {
            StudyGroupId = groupId,
            UserId = userId,
            SenderName = user.DisplayName,
            SenderAvatarColor = user.AvatarColor,
            Content = request.Content.Trim(),
            SharedDeckId = request.SharedDeckId,
            SentAtUtc = DateTime.UtcNow
        };
        _db.GroupMessages.Add(msg);

        string? deckTitle = null;
        if (request.SharedDeckId.HasValue)
        {
            var deck = await _db.VocabularyDecks.AsNoTracking().FirstOrDefaultAsync(d => d.Id == request.SharedDeckId.Value);
            deckTitle = deck?.Title;
        }

        await _db.SaveChangesAsync();
        return new GroupMessageDto(
            msg.Id, msg.StudyGroupId, msg.UserId, msg.SenderName,
            msg.SenderAvatarColor, msg.Content, msg.SharedDeckId, deckTitle, msg.SentAtUtc);
    }

    public async Task<bool> ShareDeckAsync(Guid userId, Guid groupId, Guid deckId)
    {
        var exists = await _db.GroupSharedDecks
            .AnyAsync(sd => sd.StudyGroupId == groupId && sd.VocabularyDeckId == deckId);
        if (exists) return true;

        var deck = await _db.VocabularyDecks.FirstOrDefaultAsync(d => d.Id == deckId);
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId);
        if (deck is null || user is null) return false;

        _db.GroupSharedDecks.Add(new GroupSharedDeck
        {
            StudyGroupId = groupId,
            VocabularyDeckId = deckId,
            SharedByUserId = userId
        });
        _db.GroupMessages.Add(new GroupMessage
        {
            StudyGroupId = groupId,
            UserId = userId,
            SenderName = user.DisplayName,
            SenderAvatarColor = user.AvatarColor,
            Content = $"📚 Đã chia sẻ bộ từ vựng \"{deck.Title}\" ({deck.LevelTag}) cho cả nhóm cùng học!",
            SharedDeckId = deckId
        });
        await _db.SaveChangesAsync();
        return true;
    }
}
