using DVocab.Domain.Enums;

namespace DVocab.Domain.Entities;

public class ReadingPassage
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string LanguageCode { get; set; } = "en";
    public string Title { get; set; } = string.Empty;
    public string LevelTag { get; set; } = "A2";
    public string Topic { get; set; } = "Cuộc sống";
    public string ContentText { get; set; } = string.Empty;
    public string PhoneticText { get; set; } = string.Empty;
    public string TranslationVi { get; set; } = string.Empty;

    /// <summary>
    /// JSON array: [{ word, phonetic, meaningVi, partOfSpeech }]
    /// </summary>
    public string GlossaryJson { get; set; } = "[]";

    /// <summary>
    /// JSON array: [{ id, question, options: [], correctIndex, explanationVi }]
    /// </summary>
    public string QuestionsJson { get; set; } = "[]";

    public int EstimatedMinutes { get; set; } = 5;
    public int XpReward { get; set; } = 35;

    public Language? Language { get; set; }
}

public class Exam
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string LanguageCode { get; set; } = "en";
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string LevelTag { get; set; } = "B1";
    public string ExamType { get; set; } = "Mock Test"; // IELTS, TOPIK, HSK, Goethe
    public int DurationMinutes { get; set; } = 15;
    public int PassScorePercent { get; set; } = 70;
    public int XpReward { get; set; } = 80;

    public Language? Language { get; set; }
    public ICollection<ExamQuestion> Questions { get; set; } = new List<ExamQuestion>();
    public ICollection<ExamAttempt> Attempts { get; set; } = new List<ExamAttempt>();
}

public class ExamQuestion
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ExamId { get; set; }
    public ExamSkillSection Section { get; set; } = ExamSkillSection.Vocabulary;
    public string Prompt { get; set; } = string.Empty;
    public string? AudioText { get; set; } // Text to speak for Listening questions
    public string? PassageExcerpt { get; set; } // Optional reading excerpt
    public string OptionsJson { get; set; } = "[]";
    public string CorrectAnswer { get; set; } = string.Empty;
    public string ExplanationVi { get; set; } = string.Empty;
    public int Points { get; set; } = 10;
    public int OrderIndex { get; set; }

    public Exam? Exam { get; set; }
}

public class ExamAttempt
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ExamId { get; set; }
    public Guid UserId { get; set; }
    public double ScorePercent { get; set; }
    public int EarnedPoints { get; set; }
    public int TotalPoints { get; set; }
    public bool Passed { get; set; }
    public int DurationSeconds { get; set; }
    public string AnswersJson { get; set; } = "[]";
    public DateTime CompletedAtUtc { get; set; } = DateTime.UtcNow;

    public Exam? Exam { get; set; }
    public User? User { get; set; }
}
