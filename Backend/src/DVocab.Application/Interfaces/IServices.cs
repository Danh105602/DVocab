using DVocab.Application.DTOs;

namespace DVocab.Application.Interfaces;

public interface IAuthService
{
    Task<AuthResponse> RegisterAsync(RegisterRequest request);
    Task<AuthResponse> LoginAsync(LoginRequest request);
    Task<AuthResponse> QuickLoginAsync(QuickLoginRequest request);
    Task<AuthResponse> LoginOrRegisterExternalAsync(ExternalAuthUserInfo info);
    Task ChangePasswordAsync(Guid userId, ChangePasswordRequest request);
    Task<UserProfileDto> GetProfileAsync(Guid userId, bool isGuestDemo = false);
    Task<UserProfileDto> UpdateProfileAsync(Guid userId, UpdateProfileRequest request);
    Task<Guid> GetOrCreateDemoUserIdAsync();
}

public interface IVocabularyService
{
    Task<List<LanguageDto>> GetLanguagesAsync();
    Task<List<DictionaryEntryDto>> SearchDictionaryAsync(Guid userId, string query, string? languageCode = null, int limit = 30);
    Task<List<VocabularyDeckSummaryDto>> GetDecksAsync(Guid userId, string? languageCode, string? level, string? category, string? search);
    Task<DeckTopicsResponseDto?> GetDeckTopicsAsync(Guid userId, Guid deckId);
    Task<VocabularyDeckDetailDto?> GetDeckDetailAsync(Guid userId, Guid deckId, int page = 1, int pageSize = 50, string? search = null, string? topicId = null);
    Task<VocabularyDeckDetailDto> CreateDeckAsync(Guid userId, CreateDeckRequest request);
    Task<VocabularyItemDto> AddWordToDeckAsync(Guid userId, Guid deckId, CreateVocabularyItemRequest request);
    Task<VocabularyDeckDetailDto?> CloneDeckAsync(Guid userId, Guid deckId);
    Task<bool> DeleteDeckAsync(Guid userId, Guid deckId);
}

public interface ISrsAndStreakService
{
    Task<SrsDashboardDto> GetSrsDashboardAsync(Guid userId, string? languageCode);
    Task<SrsReviewResponse> SubmitSrsReviewAsync(Guid userId, SrsReviewRequest request);
    Task<CompleteSessionResponse> CompleteStudySessionAsync(Guid userId, CompleteSessionRequest request);
    Task<StreakSummaryDto> GetStreakSummaryAsync(Guid userId);
    Task<BuyFreezeResponse> BuyStreakFreezeAsync(Guid userId);
    Task<StreakSummaryDto> AwardXpAndUpdateStreakAsync(Guid userId, int xpEarned, int wordsReviewed, int minutesStudied, string modeLabel);
}

public interface ISpeechService
{
    Task<TtsResponse> SynthesizeSpeechAsync(TtsRequest request);
    Task<byte[]?> SynthesizeAudioBytesAsync(string text, string languageCode, double rate = 1.0, string? accent = null);
    Task<PronunciationAssessResponse> AssessPronunciationAsync(PronunciationAssessRequest request);
}

public interface IAiTutorService
{
    Task<WritingEvaluateResponse> EvaluateWritingAsync(WritingEvaluateRequest request);
}

public interface IReadingAndExamService
{
    Task<List<ReadingPassageDto>> GetReadingPassagesAsync(string? languageCode);
    Task<ReadingPassageDto?> GetReadingPassageByIdAsync(Guid id);
    Task<List<ReadingTierDto>> GetReadingTiersAsync(string languageCode);
    Task<ReadingRandomPackDto> GetRandomReadingPackAsync(
        string languageCode,
        string levelTag,
        int count = 6,
        string? topic = null,
        IReadOnlyCollection<string>? excludeIds = null);
    Task<SubmitReadingResponse> SubmitReadingAsync(Guid userId, SubmitReadingRequest request);

    Task<List<ExamSummaryDto>> GetExamsAsync(Guid userId, string? languageCode, string? levelTag = null);
    Task<ExamDetailDto?> GetExamDetailAsync(Guid userId, Guid examId);
    Task<ExamDetailDto> GenerateLevelExamAsync(Guid userId, GenerateExamRequest request);
    Task<ExamResultDto> SubmitExamAsync(Guid userId, Guid examId, SubmitExamRequest request);
    Task<List<ExamAttemptSummaryDto>> GetUserExamAttemptsAsync(Guid userId);
}

public interface IStudyGroupService
{
    Task<List<StudyGroupSummaryDto>> GetGroupsAsync(Guid userId, string? languageCode);
    Task<StudyGroupDetailDto?> GetGroupDetailAsync(Guid userId, Guid groupId);
    Task<StudyGroupDetailDto> CreateGroupAsync(Guid userId, CreateGroupRequest request);
    Task<StudyGroupDetailDto?> JoinGroupAsync(Guid userId, Guid groupId);
    Task<bool> LeaveGroupAsync(Guid userId, Guid groupId);
    Task<StudyGroupDetailDto?> JoinByInviteCodeAsync(Guid userId, string inviteCode);
    Task<GroupMessageDto> PostMessageAsync(Guid userId, Guid groupId, SendGroupMessageRequest request);
    Task<bool> ShareDeckAsync(Guid userId, Guid groupId, Guid deckId);
    Task<GroupActionResultDto> DailyCheckInAsync(Guid userId, Guid groupId);
    Task<GroupActionResultDto> NudgeMemberAsync(Guid userId, Guid groupId, Guid targetUserId);
    Task<GroupActionResultDto> CompletePomodoroAsync(Guid userId, Guid groupId, PomodoroCompleteRequest request);
    Task<GroupActionResultDto> CreateQuizChallengeAsync(Guid userId, Guid groupId);
    Task<GroupQuizAnswerResultDto?> AnswerQuizChallengeAsync(Guid userId, Guid groupId, GroupQuizAnswerRequest request);
    Task<LiveBattleStartResponse?> StartLiveBattleAsync(Guid userId, Guid groupId);
    Task<GroupActionResultDto> FinishLiveBattleAsync(Guid userId, Guid groupId, LiveBattleFinishRequest request);
}

public interface IAiStudioService
{
    Task<AiProviderStatusDto> GetAiStatusAsync();
    Task<AiChatResponse> ChatWithTutorAsync(Guid userId, AiChatRequest request);
    Task<RoleplayTurnResponse> ReplyRoleplayAsync(Guid userId, RoleplayTurnRequest request);
    Task<EssayRubricResponse> GradeEssayAsync(Guid userId, EssayRubricRequest request);
    Task<GradeTranslationResponse> GradeTranslationAsync(Guid userId, GradeTranslationRequest request);
    Task<List<TranslationTierDto>> GetTranslationTiersAsync(string languageCode);
    Task<TranslationRandomPackDto> GetRandomTranslationPackAsync(
        string languageCode,
        string levelTag,
        int count = 10,
        string? topic = null,
        IReadOnlyCollection<string>? excludeIds = null);
    Task<List<TranslationArticleDto>> GetTranslationArticlesAsync(
        string languageCode,
        string? levelTag = null,
        bool randomize = false,
        int limit = 30);
    Task<SmartVocabExtractResponse> ExtractVocabularyAsync(Guid userId, SmartVocabExtractRequest request);
    Task<AnalyticsOverviewDto> GetAnalyticsOverviewAsync(Guid userId);
    Task<ClaimQuestResponse> ClaimQuestRewardAsync(Guid userId, ClaimQuestRequest request);
}
