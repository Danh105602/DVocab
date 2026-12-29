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

public class StudyGroupService : IStudyGroupService
{
    private readonly DVocabDbContext _db;
    private readonly ISrsAndStreakService _streak;
    private static readonly JsonSerializerOptions QuizJsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private sealed class GroupQuizPayload
    {
        public string Word { get; set; } = string.Empty;
        public string Phonetic { get; set; } = string.Empty;
        public string LanguageCode { get; set; } = "en";
        public string DeckTitle { get; set; } = string.Empty;
        public List<string> Options { get; set; } = new();
        public int CorrectIndex { get; set; }
        public string Explanation { get; set; } = string.Empty;
    }

    public StudyGroupService(DVocabDbContext db, ISrsAndStreakService streak)
    {
        _db = db;
        _streak = streak;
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

    public async Task<bool> LeaveGroupAsync(Guid userId, Guid groupId)
    {
        var member = await _db.StudyGroupMembers
            .FirstOrDefaultAsync(m => m.StudyGroupId == groupId && m.UserId == userId);
        if (member is null) return false;

        var totalMembers = await _db.StudyGroupMembers.CountAsync(m => m.StudyGroupId == groupId);
        if (member.Role == GroupRole.Owner && totalMembers <= 1)
            return false;

        var user = await _db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == userId);
        _db.StudyGroupMembers.Remove(member);

        if (member.Role == GroupRole.Owner)
        {
            var nextOwner = await _db.StudyGroupMembers
                .Where(m => m.StudyGroupId == groupId && m.UserId != userId)
                .OrderByDescending(m => m.WeeklyXp)
                .FirstOrDefaultAsync();
            if (nextOwner != null)
                nextOwner.Role = GroupRole.Owner;
        }

        if (user != null)
        {
            _db.GroupMessages.Add(new GroupMessage
            {
                StudyGroupId = groupId,
                UserId = userId,
                SenderName = user.DisplayName,
                SenderAvatarColor = user.AvatarColor,
                Content = $"[SYSTEM] {user.DisplayName} đã rời khỏi nhóm học."
            });
        }

        await _db.SaveChangesAsync();
        return true;
    }

    private async Task<StudyGroupMember?> EnsureMembershipAsync(Guid userId, Guid groupId)
    {
        var member = await _db.StudyGroupMembers
            .FirstOrDefaultAsync(m => m.StudyGroupId == groupId && m.UserId == userId);
        if (member is not null) return member;

        var exists = await _db.StudyGroups.AnyAsync(g => g.Id == groupId);
        if (!exists) return null;

        member = new StudyGroupMember
        {
            StudyGroupId = groupId,
            UserId = userId,
            Role = GroupRole.Member,
            WeeklyXp = 0
        };
        _db.StudyGroupMembers.Add(member);
        return member;
    }

    public async Task<GroupActionResultDto> DailyCheckInAsync(Guid userId, Guid groupId)
    {
        var member = await EnsureMembershipAsync(userId, groupId);
        if (member is null)
            return new GroupActionResultDto(false, "Không tìm thấy nhóm học.", 0, null, null);

        var todayStart = DateTime.UtcNow.Date;
        var alreadyCheckedIn = await _db.GroupMessages.AnyAsync(m =>
            m.StudyGroupId == groupId &&
            m.UserId == userId &&
            m.SentAtUtc >= todayStart &&
            m.Content.StartsWith("[CHECKIN]"));

        if (alreadyCheckedIn)
        {
            var currentStreak = await _streak.GetStreakSummaryAsync(userId);
            return new GroupActionResultDto(false, "Hôm nay bạn đã điểm danh cùng nhóm rồi! Quay lại vào ngày mai nhé 🔥", 0, null, currentStreak);
        }

        const int xp = 25;
        member.WeeklyXp += xp;
        var streakSummary = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, 0, 2, "GroupCheckIn");
        var user = await _db.Users.FirstAsync(u => u.Id == userId);

        var msg = new GroupMessage
        {
            StudyGroupId = groupId,
            UserId = userId,
            SenderName = user.DisplayName,
            SenderAvatarColor = user.AvatarColor,
            Content = $"[CHECKIN] {user.DisplayName} đã điểm danh giữ lửa hôm nay! Chuỗi 🔥 {streakSummary.CurrentStreak} ngày (+{xp} XP cho nhóm).",
            SentAtUtc = DateTime.UtcNow
        };
        _db.GroupMessages.Add(msg);
        await _db.SaveChangesAsync();

        var dto = new GroupMessageDto(msg.Id, msg.StudyGroupId, msg.UserId, msg.SenderName, msg.SenderAvatarColor, msg.Content, null, null, msg.SentAtUtc);
        return new GroupActionResultDto(true, $"Điểm danh thành công! +{xp} XP & giữ chuỗi {streakSummary.CurrentStreak} ngày 🔥", xp, dto, streakSummary);
    }

    public async Task<GroupActionResultDto> NudgeMemberAsync(Guid userId, Guid groupId, Guid targetUserId)
    {
        var member = await EnsureMembershipAsync(userId, groupId);
        if (member is null)
            return new GroupActionResultDto(false, "Không tìm thấy nhóm học.", 0, null, null);

        var sender = await _db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == userId);
        var target = await _db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == targetUserId);
        if (sender is null || target is null)
            return new GroupActionResultDto(false, "Không tìm thấy thành viên.", 0, null, null);

        var msg = new GroupMessage
        {
            StudyGroupId = groupId,
            UserId = userId,
            SenderName = sender.DisplayName,
            SenderAvatarColor = sender.AvatarColor,
            Content = $"[NUDGE] 🔔 {sender.DisplayName} vừa nhắc học {target.DisplayName}: \"Vào ôn vài thẻ để giữ chuỗi 🔥 {target.CurrentStreak} ngày nhé!\"",
            SentAtUtc = DateTime.UtcNow
        };
        _db.GroupMessages.Add(msg);
        await _db.SaveChangesAsync();

        var dto = new GroupMessageDto(msg.Id, msg.StudyGroupId, msg.UserId, msg.SenderName, msg.SenderAvatarColor, msg.Content, null, null, msg.SentAtUtc);
        return new GroupActionResultDto(true, $"Đã gửi lời nhắc giữ Streak tới {target.DisplayName}!", 0, dto, null);
    }

    public async Task<GroupActionResultDto> CompletePomodoroAsync(Guid userId, Guid groupId, PomodoroCompleteRequest request)
    {
        var member = await EnsureMembershipAsync(userId, groupId);
        if (member is null)
            return new GroupActionResultDto(false, "Không tìm thấy nhóm học.", 0, null, null);

        var mins = Math.Clamp(request.Minutes, 1, 90);
        var xp = Math.Clamp(mins * 2, 15, 120);
        var topic = string.IsNullOrWhiteSpace(request.Topic) ? "Tự học tập trung cùng nhóm" : request.Topic.Trim();

        member.WeeklyXp += xp;
        var streakSummary = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, 0, mins, "GroupPomodoro");
        var user = await _db.Users.FirstAsync(u => u.Id == userId);

        var msg = new GroupMessage
        {
            StudyGroupId = groupId,
            UserId = userId,
            SenderName = user.DisplayName,
            SenderAvatarColor = user.AvatarColor,
            Content = $"[POMODORO] ⏱️ {user.DisplayName} vừa hoàn thành phiên tập trung {mins} phút · Mục tiêu: \"{topic}\" (+{xp} XP đóng góp cho nhóm!).",
            SentAtUtc = DateTime.UtcNow
        };
        _db.GroupMessages.Add(msg);
        await _db.SaveChangesAsync();

        var dto = new GroupMessageDto(msg.Id, msg.StudyGroupId, msg.UserId, msg.SenderName, msg.SenderAvatarColor, msg.Content, null, null, msg.SentAtUtc);
        return new GroupActionResultDto(true, $"Hoàn thành phiên tập trung {mins} phút! +{xp} XP cho bạn & nhóm.", xp, dto, streakSummary);
    }

    public async Task<GroupActionResultDto> CreateQuizChallengeAsync(Guid userId, Guid groupId)
    {
        var group = await _db.StudyGroups
            .Include(g => g.SharedDecks)
            .FirstOrDefaultAsync(g => g.Id == groupId);
        if (group is null)
            return new GroupActionResultDto(false, "Không tìm thấy nhóm học.", 0, null, null);

        await EnsureMembershipAsync(userId, groupId);
        var user = await _db.Users.FirstAsync(u => u.Id == userId);

        var deckIds = group.SharedDecks.Select(sd => sd.VocabularyDeckId).ToList();
        var poolQuery = _db.VocabularyItems
            .AsNoTracking()
            .Include(i => i.Deck)
            .Where(i => i.Deck != null && i.MeaningVi != "" && i.Word != "");

        List<VocabularyItem> candidates;
        if (deckIds.Count > 0)
        {
            candidates = await poolQuery
                .Where(i => deckIds.Contains(i.DeckId))
                .Take(120)
                .ToListAsync();
        }
        else
        {
            candidates = new List<VocabularyItem>();
        }

        if (candidates.Count < 4)
        {
            candidates = await poolQuery
                .Where(i => i.Deck!.LanguageCode == group.LanguageCode)
                .Take(160)
                .ToListAsync();
        }

        if (candidates.Count < 4)
            return new GroupActionResultDto(false, "Chưa đủ dữ liệu từ vựng để tạo câu đố cho nhóm này.", 0, null, null);

        var picked = candidates[Random.Shared.Next(candidates.Count)];
        var distractors = candidates
            .Where(c => c.Id != picked.Id && !string.Equals(c.MeaningVi, picked.MeaningVi, StringComparison.OrdinalIgnoreCase))
            .OrderBy(_ => Random.Shared.Next())
            .Take(3)
            .Select(c => c.MeaningVi.Trim())
            .ToList();

        if (distractors.Count < 3)
            return new GroupActionResultDto(false, "Chưa đủ phương án nhiễu cho câu đố.", 0, null, null);

        var options = new List<string>(distractors) { picked.MeaningVi.Trim() }
            .OrderBy(_ => Random.Shared.Next())
            .ToList();
        var correctIndex = options.IndexOf(picked.MeaningVi.Trim());

        string? firstExample = null;
        if (!string.IsNullOrWhiteSpace(picked.ExamplesJson) && picked.ExamplesJson != "[]")
        {
            try
            {
                using var doc = JsonDocument.Parse(picked.ExamplesJson);
                if (doc.RootElement.ValueKind == JsonValueKind.Array && doc.RootElement.GetArrayLength() > 0)
                {
                    var el = doc.RootElement[0];
                    if (el.TryGetProperty("sentence", out var sProp))
                        firstExample = sProp.GetString();
                }
            }
            catch { }
        }

        var hanVietPart = string.IsNullOrWhiteSpace(picked.HanVietOrRoot) ? "" : $" [Hán-Việt: {picked.HanVietOrRoot}]";
        var explanation = string.IsNullOrWhiteSpace(firstExample)
            ? $"\"{picked.Word}\" ({picked.Phonetic}){hanVietPart} có nghĩa là: {picked.MeaningVi}."
            : $"\"{picked.Word}\" ({picked.Phonetic}){hanVietPart} = {picked.MeaningVi}. Ví dụ: {firstExample}";

        var payload = new GroupQuizPayload
        {
            Word = picked.Word,
            Phonetic = picked.Phonetic ?? string.Empty,
            LanguageCode = group.LanguageCode,
            DeckTitle = picked.Deck?.Title ?? group.Name,
            Options = options,
            CorrectIndex = correctIndex,
            Explanation = explanation
        };

        var msg = new GroupMessage
        {
            StudyGroupId = groupId,
            UserId = userId,
            SenderName = user.DisplayName,
            SenderAvatarColor = user.AvatarColor,
            Content = "[QUIZ]" + JsonSerializer.Serialize(payload, QuizJsonOpts),
            SharedDeckId = picked.DeckId,
            SentAtUtc = DateTime.UtcNow
        };
        _db.GroupMessages.Add(msg);
        await _db.SaveChangesAsync();

        var dto = new GroupMessageDto(msg.Id, msg.StudyGroupId, msg.UserId, msg.SenderName, msg.SenderAvatarColor, msg.Content, msg.SharedDeckId, picked.Deck?.Title, msg.SentAtUtc);
        return new GroupActionResultDto(true, "Đã tạo câu đố từ vựng mới cho cả nhóm!", 0, dto, null);
    }

    public async Task<GroupQuizAnswerResultDto?> AnswerQuizChallengeAsync(Guid userId, Guid groupId, GroupQuizAnswerRequest request)
    {
        var msg = await _db.GroupMessages
            .AsNoTracking()
            .FirstOrDefaultAsync(m => m.Id == request.MessageId && m.StudyGroupId == groupId);
        if (msg is null || !msg.Content.StartsWith("[QUIZ]"))
            return null;

        var payload = JsonSerializer.Deserialize<GroupQuizPayload>(msg.Content[6..], QuizJsonOpts);
        if (payload is null || payload.Options.Count == 0)
            return null;

        var isCorrect = request.SelectedIndex == payload.CorrectIndex;
        var correctAnswer = payload.CorrectIndex >= 0 && payload.CorrectIndex < payload.Options.Count
            ? payload.Options[payload.CorrectIndex]
            : string.Empty;

        int xp = isCorrect ? 15 : 3;
        StreakSummaryDto? streakSummary = null;
        var member = await EnsureMembershipAsync(userId, groupId);
        if (member is not null)
        {
            member.WeeklyXp += xp;
            await _db.SaveChangesAsync();
            streakSummary = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, 1, 1, "GroupQuiz");
        }

        return new GroupQuizAnswerResultDto(
            isCorrect,
            payload.CorrectIndex,
            correctAnswer,
            payload.Explanation,
            xp,
            streakSummary);
    }

    public async Task<LiveBattleStartResponse?> StartLiveBattleAsync(Guid userId, Guid groupId)
    {
        var group = await _db.StudyGroups
            .Include(g => g.SharedDecks)
            .FirstOrDefaultAsync(g => g.Id == groupId);
        if (group is null) return null;

        await EnsureMembershipAsync(userId, groupId);
        var user = await _db.Users.FirstAsync(u => u.Id == userId);

        var deckIds = group.SharedDecks.Select(sd => sd.VocabularyDeckId).ToList();
        var poolQuery = _db.VocabularyItems
            .AsNoTracking()
            .Include(i => i.Deck)
            .Where(i => i.Deck != null && i.MeaningVi != "" && i.Word != "");

        var candidates = deckIds.Count > 0
            ? await poolQuery.Where(i => deckIds.Contains(i.DeckId)).Take(180).ToListAsync()
            : new List<VocabularyItem>();

        if (candidates.Count < 10)
            candidates = await poolQuery.Where(i => i.Deck!.LanguageCode == group.LanguageCode).Take(200).ToListAsync();

        if (candidates.Count < 6) return null;

        var selectedWords = candidates.OrderBy(_ => Random.Shared.Next()).Take(5).ToList();
        var questions = new List<LiveBattleQuestionDto>();
        int idx = 0;

        foreach (var item in selectedWords)
        {
            var distractors = candidates
                .Where(c => c.Id != item.Id && !string.Equals(c.MeaningVi, item.MeaningVi, StringComparison.OrdinalIgnoreCase))
                .OrderBy(_ => Random.Shared.Next())
                .Take(3)
                .Select(c => c.MeaningVi.Trim())
                .ToList();
            if (distractors.Count < 3) continue;

            var opts = new List<string>(distractors) { item.MeaningVi.Trim() }.OrderBy(_ => Random.Shared.Next()).ToList();
            var cIdx = opts.IndexOf(item.MeaningVi.Trim());
            questions.Add(new LiveBattleQuestionDto(
                idx++,
                item.Word,
                item.Phonetic ?? "",
                group.LanguageCode,
                opts,
                cIdx,
                $"\"{item.Word}\" ({item.Phonetic}) = {item.MeaningVi}"));
        }

        if (questions.Count == 0) return null;

        return new LiveBattleStartResponse(
            Guid.NewGuid(),
            groupId,
            group.LanguageCode,
            user.DisplayName,
            15,
            questions);
    }

    public async Task<GroupActionResultDto> FinishLiveBattleAsync(Guid userId, Guid groupId, LiveBattleFinishRequest request)
    {
        var member = await EnsureMembershipAsync(userId, groupId);
        if (member is null)
            return new GroupActionResultDto(false, "Không tìm thấy nhóm học.", 0, null, null);

        var xp = Math.Clamp(15 + request.CorrectCount * 10, 15, 75);
        member.WeeklyXp += xp;
        var streak = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, request.TotalQuestions, 3, "GroupBattle");
        var user = await _db.Users.FirstAsync(u => u.Id == userId);

        var msg = new GroupMessage
        {
            StudyGroupId = groupId,
            UserId = userId,
            SenderName = user.DisplayName,
            SenderAvatarColor = user.AvatarColor,
            Content = $"[POMODORO] ⚔️ {user.DisplayName} vừa hoàn thành Đấu trường Đố nhanh: {request.CorrectCount}/{request.TotalQuestions} câu đúng · {request.ScorePoints} điểm (+{xp} XP cho nhóm!).",
            SentAtUtc = DateTime.UtcNow
        };
        _db.GroupMessages.Add(msg);
        await _db.SaveChangesAsync();

        var dto = new GroupMessageDto(msg.Id, msg.StudyGroupId, msg.UserId, msg.SenderName, msg.SenderAvatarColor, msg.Content, null, null, msg.SentAtUtc);
        return new GroupActionResultDto(true, $"⚔️ Hoàn thành Đấu trường! {request.CorrectCount}/{request.TotalQuestions} đúng (+{xp} XP).", xp, dto, streak);
    }
}
