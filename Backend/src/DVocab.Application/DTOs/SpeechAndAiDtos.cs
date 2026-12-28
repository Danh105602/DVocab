namespace DVocab.Application.DTOs;

public record TtsRequest(string Text, string LanguageCode, double Rate = 1.0);

public record TtsResponse(
    bool UseBrowserFallback,
    string? AudioBase64,
    string ContentType,
    string VoiceName,
    string Provider);

public record PronunciationAssessRequest(
    string TargetText,
    string LanguageCode,
    string? AudioBase64,
    string? SpokenTranscriptFallback);

public record WordPronunciationScoreDto(
    string Word,
    double AccuracyScore,
    string ErrorType);

public record PronunciationAssessResponse(
    double AccuracyScore,
    double FluencyScore,
    double CompletenessScore,
    double PronunciationScore,
    string RecognizedText,
    List<WordPronunciationScoreDto> Words,
    string FeedbackVi,
    string Provider,
    bool UsedFallback);

public record WritingEvaluateRequest(
    string LanguageCode,
    string Prompt,
    string UserText,
    string? TargetWord = null);

public record WritingEvaluateResponse(
    int Score,
    string CorrectedText,
    string FeedbackVi,
    List<string> GrammarTips,
    string BetterSuggestion,
    string Provider,
    bool UsedFallback);
