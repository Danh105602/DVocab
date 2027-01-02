using DVocab.Domain.Enums;

namespace DVocab.Application.DTOs;

public class ReadingGlossaryEntryDto
{
    public string Word { get; set; } = string.Empty;
    public string Phonetic { get; set; } = string.Empty;
    public string MeaningVi { get; set; } = string.Empty;
    public string PartOfSpeech { get; set; } = string.Empty;
}

public class ReadingQuestionDto
{
    public string Id { get; set; } = string.Empty;
    public string Question { get; set; } = string.Empty;
    public List<string> Options { get; set; } = new();
    public int CorrectIndex { get; set; }
    public string ExplanationVi { get; set; } = string.Empty;
}

public record ReadingPassageDto(
    Guid Id,
    string LanguageCode,
    string Title,
    string LevelTag,
    string Topic,
    string ContentText,
    string PhoneticText,
    string TranslationVi,
    List<ReadingGlossaryEntryDto> Glossary,
    List<ReadingQuestionDto> Questions,
    int EstimatedMinutes,
    int XpReward);

public record SubmitReadingRequest(Guid PassageId, Dictionary<string, int> Answers, int DurationSeconds);

public record SubmitReadingResponse(
    int CorrectCount,
    int TotalQuestions,
    double ScorePercent,
    int XpAwarded,
    StreakSummaryDto Streak);

public record ReadingTierDto(
    string LevelTag,
    string Title,
    string Category,
    int CuratedPassagesCount,
    int TotalReadingPoolCount,
    int TotalQuestionsPoolCount,
    List<string> Topics);

public record ReadingRandomPackDto(
    string LanguageCode,
    string LevelTag,
    int TotalPoolCount,
    int TotalQuestionsPoolCount,
    int Seed,
    List<ReadingPassageDto> Passages);

public record ExamSummaryDto(
    Guid Id,
    string LanguageCode,
    string Title,
    string Description,
    string LevelTag,
    string ExamType,
    int DurationMinutes,
    int PassScorePercent,
    int QuestionCount,
    int XpReward,
    double? BestScorePercent);

public record ExamQuestionDto(
    Guid Id,
    ExamSkillSection Section,
    string Prompt,
    string? AudioText,
    string? PassageExcerpt,
    List<string> Options,
    int Points,
    int OrderIndex);

public record ExamDetailDto(
    ExamSummaryDto Summary,
    List<ExamQuestionDto> Questions);

public record SubmitExamRequest(
    Dictionary<Guid, string> Answers,
    int DurationSeconds);

public record GenerateExamRequest(
    string LanguageCode,
    string LevelTag,
    int QuestionCount = 12);

public record ExamQuestionFeedbackDto(
    Guid QuestionId,
    string Prompt,
    string? UserAnswer,
    string CorrectAnswer,
    bool IsCorrect,
    string ExplanationVi,
    int EarnedPoints,
    int MaxPoints);

public record ExamResultDto(
    Guid AttemptId,
    double ScorePercent,
    int EarnedPoints,
    int TotalPoints,
    bool Passed,
    int XpAwarded,
    int GemsAwarded,
    List<ExamQuestionFeedbackDto> Details,
    StreakSummaryDto Streak);

public record ExamAttemptSummaryDto(
    Guid AttemptId,
    Guid ExamId,
    string ExamTitle,
    string LanguageCode,
    double ScorePercent,
    bool Passed,
    DateTime CompletedAtUtc);

public record StudyGroupSummaryDto(
    Guid Id,
    string Name,
    string Description,
    string LanguageCode,
    string TargetLevel,
    string InviteCode,
    int MemberCount,
    int MaxMembers,
    bool IsMember,
    int TotalWeeklyXp);

public record GroupMemberDto(
    Guid UserId,
    string DisplayName,
    string AvatarColor,
    GroupRole Role,
    int CurrentStreak,
    int WeeklyXp,
    int TotalXp,
    int Level);

public record GroupMessageDto(
    Guid Id,
    Guid StudyGroupId,
    Guid UserId,
    string SenderName,
    string SenderAvatarColor,
    string Content,
    Guid? SharedDeckId,
    string? SharedDeckTitle,
    DateTime SentAtUtc);

public record StudyGroupDetailDto(
    StudyGroupSummaryDto Summary,
    List<GroupMemberDto> Members,
    List<GroupMessageDto> RecentMessages,
    List<VocabularyDeckSummaryDto> SharedDecks);

public record CreateGroupRequest(
    string Name,
    string Description,
    string LanguageCode,
    string TargetLevel);

public record SendGroupMessageRequest(string Content, Guid? SharedDeckId = null);
public record ShareDeckToGroupRequest(Guid DeckId);
public record PomodoroCompleteRequest(int Minutes, string? Topic = null);
public record GroupQuizAnswerRequest(Guid MessageId, int SelectedIndex);

public record GroupActionResultDto(
    bool Success,
    string Message,
    int XpAwarded,
    GroupMessageDto? BroadcastMessage,
    StreakSummaryDto? Streak);

public record GroupQuizAnswerResultDto(
    bool IsCorrect,
    int CorrectIndex,
    string CorrectAnswer,
    string ExplanationVi,
    int XpAwarded,
    StreakSummaryDto? Streak);
