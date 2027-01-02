namespace DVocab.Application.DTOs;

public record RoleplayTurnRequest(
    string LanguageCode,
    string ScenarioId,
    string ScenarioTitle,
    string LevelTag,
    string UserMessage,
    int TurnIndex);

public record RoleplayTurnResponse(
    string AiReplyTarget,
    string AiReplyPhonetic,
    string AiReplyVi,
    string NaturalSuggestion,
    string FeedbackVi,
    int FluencyScore,
    List<string> SuggestedNextReplies,
    int XpAwarded,
    string Provider,
    StreakSummaryDto? Streak);

public record EssayRubricRequest(
    string LanguageCode,
    string ExamSystem,
    string LevelTag,
    string PromptTitle,
    string EssayText);

public record RubricCriterionScore(
    string Name,
    double Score,
    double MaxScore,
    string FeedbackVi);

public record EssayRubricResponse(
    double OverallScore,
    double MaxScore,
    string EstimatedBand,
    int WordOrCharCount,
    List<RubricCriterionScore> Criteria,
    List<string> StrengthsVi,
    List<string> ImprovementsVi,
    string UpgradedSample,
    int XpAwarded,
    string Provider,
    StreakSummaryDto? Streak);

public record SmartVocabExtractRequest(
    string LanguageCode,
    string RawText,
    string Mode, // "article" | "csv"
    bool CreateDeck = false,
    string? DeckTitle = null);

public record ExtractedVocabWordDto(
    string Word,
    string Phonetic,
    string MeaningVi,
    string LevelTag,
    string PartOfSpeech,
    bool MatchedInDictionary);

public record SmartVocabExtractResponse(
    List<ExtractedVocabWordDto> Words,
    int MatchedCount,
    Guid? CreatedDeckId,
    string? CreatedDeckTitle);

public record HeatmapDayDto(string Date, int Xp, int Minutes, int Intensity);

public record SkillRadarDto(int Listening, int Speaking, int Reading, int Writing);

public record CertEstimateDto(
    string LanguageCode,
    string CertName,
    string EstimatedTier,
    int MasteredWords,
    double AvgExamScore,
    int ReadinessPercent);

public record QuestItemDto(
    string Id,
    string Title,
    string Description,
    int Progress,
    int Target,
    int RewardGems,
    int RewardXp,
    bool Completed);

public record AnalyticsOverviewDto(
    List<HeatmapDayDto> Heatmap,
    SkillRadarDto SkillRadar,
    List<CertEstimateDto> CertEstimates,
    List<QuestItemDto> Quests,
    int TotalStudyMinutes,
    int TotalSessions,
    int PassedExamsCount,
    int MasteredWordsCount);

public record ClaimQuestRequest(string QuestId, int RewardGems, int RewardXp);

public record ClaimQuestResponse(
    bool Claimed,
    string Message,
    int NewGems,
    int NewTotalXp,
    StreakSummaryDto Streak);

public record LiveBattleQuestionDto(
    int Index,
    string Word,
    string Phonetic,
    string LanguageCode,
    List<string> Options,
    int CorrectIndex,
    string ExplanationVi);

public record LiveBattleStartResponse(
    Guid BattleId,
    Guid GroupId,
    string LanguageCode,
    string StartedBy,
    int SecondsPerQuestion,
    List<LiveBattleQuestionDto> Questions);

public record LiveBattleFinishRequest(
    int ScorePoints,
    int CorrectCount,
    int TotalQuestions);

public record AiChatTurnDto(string Role, string Content);

public record AiChatRequest(
    string LanguageCode,
    string Mode, // "free_tutor" | "roleplay" | "quick_help"
    string Message,
    List<AiChatTurnDto>? History = null,
    string? ScenarioTitle = null,
    string? LevelTag = null,
    string? CustomProvider = null,
    string? CustomApiKey = null);

public record AiChatResponse(
    string ReplyTarget,
    string ReplyPhonetic,
    string ReplyVi,
    string CorrectionVi,
    List<string> SuggestedReplies,
    int FluencyScore,
    int XpAwarded,
    string Provider,
    bool IsRealLlm,
    StreakSummaryDto? Streak);

public record AiProviderStatusDto(
    bool HasServerGemini,
    bool HasServerGroq,
    bool HasServerOpenAi,
    string ActiveServerProvider);

public record GradeTranslationRequest(
    string LanguageCode,
    string Direction, // "vi_to_target" | "target_to_vi"
    string SourceText,
    string ReferenceText,
    string UserTranslation,
    List<string>? AlternativeReferences = null,
    string? GrammarHint = null);

public record GradeTranslationResponse(
    int Score,
    string Verdict,
    string FeedbackVi,
    string GrammarTipVi,
    string NaturalVersion,
    List<string> MatchedTokens,
    List<string> MissingTokens,
    int XpAwarded,
    StreakSummaryDto? Streak);

public record TranslationTierDto(
    string LevelTag,
    string Title,
    string Category,
    int TotalSentences,
    int ReadingArticlesCount,
    List<string> Topics);

public record TranslationSentenceDto(
    string Id,
    string LevelTag,
    string Topic,
    string Vi,
    string Target,
    string Phonetic,
    string FocusWord,
    string FocusMeaningVi,
    string PartOfSpeech,
    string GrammarHint,
    string SourceType);

public record TranslationRandomPackDto(
    string LanguageCode,
    string LevelTag,
    string PackTitle,
    int TotalPoolCount,
    int ReturnedCount,
    int Seed,
    List<TranslationSentenceDto> Sentences);

public record TranslationArticleDto(
    string Id,
    string LanguageCode,
    string LevelTag,
    string Category,
    string Title,
    string SummaryVi,
    List<TranslationSentenceDto> Sentences);
