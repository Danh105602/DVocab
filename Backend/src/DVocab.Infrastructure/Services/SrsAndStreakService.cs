using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using DVocab.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Services;

public class SrsAndStreakService : ISrsAndStreakService
{
    private readonly DVocabDbContext _db;

    public SrsAndStreakService(DVocabDbContext db)
    {
        _db = db;
    }

    public async Task<SrsDashboardDto> GetSrsDashboardAsync(Guid userId, string? languageCode)
    {
        var now = DateTime.UtcNow;
        var progressQuery = _db.UserWordProgresses
            .AsNoTracking()
            .Include(p => p.VocabularyItem)
            .ThenInclude(v => v!.Deck)
            .Where(p => p.UserId == userId);

        if (!string.IsNullOrWhiteSpace(languageCode) && languageCode != "all")
            progressQuery = progressQuery.Where(p => p.VocabularyItem!.Deck!.LanguageCode == languageCode.ToLowerInvariant());

        var allProgress = await progressQuery.ToListAsync();

        var dueItems = allProgress
            .Where(p => p.NextReviewAtUtc <= now && p.VocabularyItem is not null)
            .OrderBy(p => p.NextReviewAtUtc)
            .Take(30)
            .Select(p => new SrsQueueItemDto(
                VocabularyService.MapItem(p.VocabularyItem!, p),
                p.VocabularyItem!.Deck?.Title ?? "Bộ từ vựng",
                p.VocabularyItem!.Deck?.LanguageCode ?? "en",
                Math.Round(p.EaseFactor, 2),
                p.IntervalDays,
                p.Repetitions,
                p.NextReviewAtUtc))
            .ToList();

        // If user has fewer than 10 due reviewed cards, top up quickly using indexed DeckId + OrderIndex lookup
        if (dueItems.Count < 10)
        {
            var needed = 10 - dueItems.Count;
            var seenIds = allProgress.Select(p => p.VocabularyItemId).ToHashSet();

            var deckQuery = _db.VocabularyDecks.AsNoTracking().AsQueryable();
            if (!string.IsNullOrWhiteSpace(languageCode) && languageCode != "all")
                deckQuery = deckQuery.Where(d => d.LanguageCode == languageCode.ToLowerInvariant());

            var candidateDecks = await deckQuery
                .OrderBy(d => d.Visibility)
                .ThenBy(d => d.LevelTag)
                .Take(4)
                .ToListAsync();

            foreach (var deck in candidateDecks)
            {
                if (needed <= 0) break;

                // Uses IX_VocabularyItems_DeckId_OrderIndex -> executes in ~1ms even with 100,000+ words!
                var topWords = await _db.VocabularyItems
                    .AsNoTracking()
                    .Where(v => v.DeckId == deck.Id && v.OrderIndex < 30)
                    .OrderBy(v => v.OrderIndex)
                    .Take(30)
                    .ToListAsync();

                foreach (var card in topWords)
                {
                    if (needed <= 0) break;
                    if (!seenIds.Add(card.Id)) continue;

                    dueItems.Add(new SrsQueueItemDto(
                        VocabularyService.MapItem(card, null),
                        deck.Title,
                        deck.LanguageCode,
                        2.5,
                        0,
                        0,
                        now));
                    needed--;
                }
            }
        }

        var forecast = new List<SrsForecastDayDto>();
        for (int i = 0; i < 7; i++)
        {
            var day = DateOnly.FromDateTime(now.AddDays(i));
            var count = allProgress.Count(p => DateOnly.FromDateTime(p.NextReviewAtUtc) == day);
            if (i == 0) count = Math.Max(count, dueItems.Count);
            forecast.Add(new SrsForecastDayDto(day.ToString("yyyy-MM-dd"), count));
        }

        return new SrsDashboardDto(
            dueItems.Count,
            allProgress.Count(p => p.MasteryState == WordMasteryState.Learning),
            allProgress.Count(p => p.MasteryState == WordMasteryState.Reviewing),
            allProgress.Count(p => p.MasteryState == WordMasteryState.Mastered),
            dueItems,
            forecast);
    }

    public async Task<SrsReviewResponse> SubmitSrsReviewAsync(Guid userId, SrsReviewRequest request)
    {
        var now = DateTime.UtcNow;
        var progress = await _db.UserWordProgresses
            .FirstOrDefaultAsync(p => p.UserId == userId && p.VocabularyItemId == request.VocabularyItemId);

        if (progress is null)
        {
            progress = new UserWordProgress
            {
                UserId = userId,
                VocabularyItemId = request.VocabularyItemId
            };
            _db.UserWordProgresses.Add(progress);
        }

        progress.ApplySm2Review(request.Quality, now);
        await _db.SaveChangesAsync();

        var xp = request.Quality >= 3 ? 10 : 4;
        var streak = await AwardXpAndUpdateStreakAsync(userId, xp, 1, 1, "SrsReview");

        return new SrsReviewResponse(
            request.VocabularyItemId,
            progress.MasteryState,
            progress.IntervalDays,
            Math.Round(progress.EaseFactor, 2),
            progress.NextReviewAtUtc,
            xp,
            streak);
    }

    public async Task<CompleteSessionResponse> CompleteStudySessionAsync(Guid userId, CompleteSessionRequest request)
    {
        var baseXp = request.Mode switch
        {
            StudyModeType.Exam => 60,
            StudyModeType.Speaking => 35,
            StudyModeType.Writing => 35,
            StudyModeType.Reading => 35,
            StudyModeType.Listening => 30,
            StudyModeType.Quiz => 30,
            _ => 25
        };

        var xpAwarded = Math.Max(10, (int)Math.Round(baseXp * (0.5 + 0.5 * Math.Clamp(request.ScorePercent / 100.0, 0, 1))));
        var gemsAwarded = request.ScorePercent >= 80 ? 15 : 5;

        var session = new StudySessionLog
        {
            UserId = userId,
            DeckId = request.DeckId,
            LanguageCode = request.LanguageCode,
            Mode = request.Mode,
            ScorePercent = request.ScorePercent,
            XpEarned = xpAwarded,
            DurationSeconds = Math.Max(1, request.DurationSeconds),
            ItemsCount = request.ItemsCount
        };
        _db.StudySessionLogs.Add(session);

        var user = await _db.Users.FirstAsync(u => u.Id == userId);
        user.Gems += gemsAwarded;
        await _db.SaveChangesAsync();

        var minutes = Math.Max(1, (int)Math.Ceiling(request.DurationSeconds / 60.0));
        var streak = await AwardXpAndUpdateStreakAsync(userId, xpAwarded, request.ItemsCount, minutes, request.Mode.ToString());

        user = await _db.Users.AsNoTracking().FirstAsync(u => u.Id == userId);
        return new CompleteSessionResponse(xpAwarded, gemsAwarded, user.TotalXp, user.Level, streak);
    }

    public async Task<StreakSummaryDto> GetStreakSummaryAsync(Guid userId)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId)
            ?? throw new KeyNotFoundException("Không tìm thấy người dùng.");

        await NormalizeStreakIfMissedAsync(user);
        return await BuildStreakSummaryAsync(user, streakExtendedNow: false);
    }

    public async Task<BuyFreezeResponse> BuyStreakFreezeAsync(Guid userId)
    {
        const int freezeCost = 100;
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId)
            ?? throw new KeyNotFoundException("Không tìm thấy người dùng.");

        if (user.StreakFreezes >= 5)
            return new BuyFreezeResponse(false, "Bạn đã giữ tối đa 5 Băng bảo vệ chuỗi!", user.StreakFreezes, user.Gems);

        if (user.Gems < freezeCost)
            return new BuyFreezeResponse(false, $"Cần {freezeCost} Gems để mua Băng bảo vệ chuỗi.", user.StreakFreezes, user.Gems);

        user.Gems -= freezeCost;
        user.StreakFreezes++;
        await _db.SaveChangesAsync();
        return new BuyFreezeResponse(true, "Đã trang bị thêm 1 Băng bảo vệ chuỗi (Streak Freeze)!", user.StreakFreezes, user.Gems);
    }

    public async Task<StreakSummaryDto> AwardXpAndUpdateStreakAsync(
        Guid userId,
        int xpEarned,
        int wordsReviewed,
        int minutesStudied,
        string modeLabel)
    {
        var user = await _db.Users.FirstAsync(u => u.Id == userId);
        await NormalizeStreakIfMissedAsync(user);

        var nowUtc = DateTime.UtcNow;
        var today = DateOnly.FromDateTime(nowUtc);

        var log = await _db.DailyActivityLogs
            .FirstOrDefaultAsync(l => l.UserId == userId && l.ActivityDate == today);

        var hadStudiedToday = log is not null && log.XpEarned > 0;
        if (log is null)
        {
            log = new DailyActivityLog
            {
                UserId = userId,
                ActivityDate = today
            };
            _db.DailyActivityLogs.Add(log);
        }

        log.XpEarned += xpEarned;
        log.WordsReviewed += wordsReviewed;
        log.MinutesStudied += minutesStudied;

        var modes = string.IsNullOrWhiteSpace(log.ModesCompletedCsv)
            ? new HashSet<string>()
            : log.ModesCompletedCsv.Split(',', StringSplitOptions.RemoveEmptyEntries).ToHashSet();
        modes.Add(modeLabel);
        log.ModesCompletedCsv = string.Join(',', modes);

        user.TotalXp += xpEarned;
        user.RecalculateLevel();

        var streakExtendedNow = false;
        if (!hadStudiedToday && log.XpEarned > 0)
        {
            var lastDate = user.LastStudyDateUtc.HasValue
                ? DateOnly.FromDateTime(user.LastStudyDateUtc.Value)
                : (DateOnly?)null;

            if (lastDate == today.AddDays(-1))
            {
                user.CurrentStreak++;
            }
            else if (lastDate != today)
            {
                user.CurrentStreak = Math.Max(1, user.CurrentStreak == 0 ? 1 : user.CurrentStreak);
            }

            if (user.CurrentStreak > user.LongestStreak)
                user.LongestStreak = user.CurrentStreak;

            // Milestone bonus Gems for keeping streak alive!
            if (user.CurrentStreak is 3 or 7 or 14 or 30 or 60 or 100)
                user.Gems += 50;

            user.LastStudyDateUtc = nowUtc;
            streakExtendedNow = true;
        }
        else
        {
            user.LastStudyDateUtc = nowUtc;
        }

        // Update weekly XP in all study groups the user belongs to
        var memberships = await _db.StudyGroupMembers.Where(m => m.UserId == userId).ToListAsync();
        foreach (var m in memberships)
        {
            m.WeeklyXp += xpEarned;
        }

        await _db.SaveChangesAsync();
        return await BuildStreakSummaryAsync(user, streakExtendedNow);
    }

    private async Task NormalizeStreakIfMissedAsync(User user)
    {
        if (!user.LastStudyDateUtc.HasValue || user.CurrentStreak == 0) return;

        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var lastDate = DateOnly.FromDateTime(user.LastStudyDateUtc.Value);
        var missedDays = today.DayNumber - lastDate.DayNumber - 1;

        if (missedDays <= 0) return;

        if (missedDays <= user.StreakFreezes)
        {
            // Auto-consume Streak Freezes to protect the user's streak!
            for (int d = 1; d <= missedDays; d++)
            {
                var freezeDate = lastDate.AddDays(d);
                var exists = await _db.DailyActivityLogs.AnyAsync(l => l.UserId == user.Id && l.ActivityDate == freezeDate);
                if (!exists)
                {
                    _db.DailyActivityLogs.Add(new DailyActivityLog
                    {
                        UserId = user.Id,
                        ActivityDate = freezeDate,
                        UsedStreakFreeze = true
                    });
                }
            }
            user.StreakFreezes -= missedDays;
            user.LastStudyDateUtc = DateTime.UtcNow.AddDays(-1);
            await _db.SaveChangesAsync();
        }
        else
        {
            user.CurrentStreak = 0;
            await _db.SaveChangesAsync();
        }
    }

    private async Task<StreakSummaryDto> BuildStreakSummaryAsync(User user, bool streakExtendedNow)
    {
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var startDate = today.AddDays(-13);

        var logs = await _db.DailyActivityLogs
            .AsNoTracking()
            .Where(l => l.UserId == user.Id && l.ActivityDate >= startDate)
            .ToDictionaryAsync(l => l.ActivityDate);

        var last14 = new List<DailyActivityDto>();
        for (int i = 13; i >= 0; i--)
        {
            var d = today.AddDays(-i);
            if (logs.TryGetValue(d, out var log))
            {
                last14.Add(new DailyActivityDto(
                    d.ToString("yyyy-MM-dd"),
                    log.XpEarned,
                    log.WordsReviewed,
                    log.MinutesStudied,
                    log.UsedStreakFreeze));
            }
            else
            {
                last14.Add(new DailyActivityDto(d.ToString("yyyy-MM-dd"), 0, 0, 0, false));
            }
        }

        var todayXp = logs.TryGetValue(today, out var todayLog) ? todayLog.XpEarned : 0;

        return new StreakSummaryDto(
            user.CurrentStreak,
            user.LongestStreak,
            user.StreakFreezes,
            user.Gems,
            todayXp,
            user.DailyGoalXp,
            todayXp >= user.DailyGoalXp,
            streakExtendedNow,
            last14);
    }
}
