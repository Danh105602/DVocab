using DVocab.Domain.Enums;

namespace DVocab.Domain.Entities;

public class UserWordProgress
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public Guid VocabularyItemId { get; set; }

    public WordMasteryState MasteryState { get; set; } = WordMasteryState.New;
    public double EaseFactor { get; set; } = 2.5;
    public int IntervalDays { get; set; }
    public int Repetitions { get; set; }
    public int CorrectCount { get; set; }
    public int WrongCount { get; set; }
    public DateTime? LastReviewedAtUtc { get; set; }
    public DateTime NextReviewAtUtc { get; set; } = DateTime.UtcNow;

    public User? User { get; set; }
    public VocabularyItem? VocabularyItem { get; set; }

    /// <summary>
    /// SuperMemo-2 (SM-2) Spaced Repetition Algorithm
    /// quality: 0 (Total blackout) .. 5 (Perfect instant recall)
    /// </summary>
    public void ApplySm2Review(int quality, DateTime utcNow)
    {
        quality = Math.Clamp(quality, 0, 5);
        LastReviewedAtUtc = utcNow;

        if (quality < 3)
        {
            WrongCount++;
            Repetitions = 0;
            IntervalDays = 1;
            MasteryState = WordMasteryState.Learning;
            NextReviewAtUtc = utcNow.AddMinutes(10); // Review soon in the same day
        }
        else
        {
            CorrectCount++;
            if (Repetitions == 0)
            {
                IntervalDays = 1;
            }
            else if (Repetitions == 1)
            {
                IntervalDays = 6;
            }
            else
            {
                IntervalDays = Math.Max(1, (int)Math.Round(IntervalDays * EaseFactor));
            }

            Repetitions++;

            EaseFactor = EaseFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
            if (EaseFactor < 1.3) EaseFactor = 1.3;

            NextReviewAtUtc = utcNow.AddDays(IntervalDays);

            MasteryState = Repetitions switch
            {
                >= 4 when IntervalDays >= 14 => WordMasteryState.Mastered,
                >= 2 => WordMasteryState.Reviewing,
                _ => WordMasteryState.Learning
            };
        }
    }
}

public class DailyActivityLog
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public DateOnly ActivityDate { get; set; }
    public int XpEarned { get; set; }
    public int WordsReviewed { get; set; }
    public int MinutesStudied { get; set; }
    public string ModesCompletedCsv { get; set; } = string.Empty;
    public bool UsedStreakFreeze { get; set; }

    public User? User { get; set; }
}

public class StudySessionLog
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public Guid? DeckId { get; set; }
    public string LanguageCode { get; set; } = "en";
    public StudyModeType Mode { get; set; }
    public double ScorePercent { get; set; }
    public int XpEarned { get; set; }
    public int DurationSeconds { get; set; }
    public int ItemsCount { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;

    public User? User { get; set; }
}
