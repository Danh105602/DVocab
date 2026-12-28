namespace DVocab.Domain.Entities;

public class User
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;
    public string AvatarColor { get; set; } = "#6366f1";
    public string? AvatarUrl { get; set; }
    public string AuthProvider { get; set; } = "local"; // local, google, facebook, github
    public string? ProviderUserId { get; set; }
    public bool EmailVerified { get; set; }
    public string ActiveLanguageCode { get; set; } = "en";

    // Gamification & Streak
    public int TotalXp { get; set; }
    public int Level { get; set; } = 1;
    public int CurrentStreak { get; set; }
    public int LongestStreak { get; set; }
    public int StreakFreezes { get; set; } = 2;
    public int Gems { get; set; } = 150;
    public int DailyGoalXp { get; set; } = 50;
    public DateTime? LastStudyDateUtc { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;

    public ICollection<VocabularyDeck> CreatedDecks { get; set; } = new List<VocabularyDeck>();
    public ICollection<UserWordProgress> WordProgresses { get; set; } = new List<UserWordProgress>();
    public ICollection<DailyActivityLog> ActivityLogs { get; set; } = new List<DailyActivityLog>();
    public ICollection<StudyGroupMember> GroupMemberships { get; set; } = new List<StudyGroupMember>();
    public ICollection<ExamAttempt> ExamAttempts { get; set; } = new List<ExamAttempt>();

    public void RecalculateLevel()
    {
        // 150 XP per level scaling smoothly
        Level = Math.Max(1, 1 + (int)Math.Floor(Math.Sqrt(TotalXp / 75.0)));
    }
}
