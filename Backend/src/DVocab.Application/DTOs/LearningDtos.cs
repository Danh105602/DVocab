using DVocab.Domain.Enums;

namespace DVocab.Application.DTOs;

public record SrsQueueItemDto(
    VocabularyItemDto Item,
    string DeckTitle,
    string LanguageCode,
    double EaseFactor,
    int IntervalDays,
    int Repetitions,
    DateTime NextReviewAtUtc);

public record SrsForecastDayDto(string Date, int DueCount);

public record SrsDashboardDto(
    int DueNowCount,
    int LearningCount,
    int ReviewingCount,
    int MasteredCount,
    List<SrsQueueItemDto> DueItems,
    List<SrsForecastDayDto> Next7DaysForecast);

public record SrsReviewRequest(Guid VocabularyItemId, int Quality);

public record SrsReviewResponse(
    Guid VocabularyItemId,
    WordMasteryState MasteryState,
    int NextIntervalDays,
    double EaseFactor,
    DateTime NextReviewAtUtc,
    int XpAwarded,
    StreakSummaryDto Streak);

public record CompleteSessionRequest(
    Guid? DeckId,
    string LanguageCode,
    StudyModeType Mode,
    double ScorePercent,
    int DurationSeconds,
    int ItemsCount);

public record CompleteSessionResponse(
    int XpAwarded,
    int GemsAwarded,
    int NewTotalXp,
    int NewLevel,
    StreakSummaryDto Streak);

public record DailyActivityDto(
    string Date,
    int XpEarned,
    int WordsReviewed,
    int MinutesStudied,
    bool UsedStreakFreeze);

public record StreakSummaryDto(
    int CurrentStreak,
    int LongestStreak,
    int StreakFreezes,
    int Gems,
    int TodayXp,
    int DailyGoalXp,
    bool GoalReachedToday,
    bool StreakExtendedNow,
    List<DailyActivityDto> Last14Days);

public record BuyFreezeResponse(bool Success, string Message, int StreakFreezes, int Gems);
