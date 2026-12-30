using DVocab.Domain.Enums;

namespace DVocab.Application.DTOs;

public record LanguageDto(
    string Code,
    string Name,
    string NativeName,
    string Bcp47,
    string FlagCode,
    string DefaultAzureVoice,
    string ProficiencySystem,
    string AccentColor,
    int DeckCount,
    int WordCount);

public class VocabExampleDto
{
    public string Sentence { get; set; } = string.Empty;
    public string Reading { get; set; } = string.Empty;
    public string TranslationVi { get; set; } = string.Empty;
}

public class LanguageMetaDto
{
    // English
    public List<string>? WordFamily { get; set; }
    public List<string>? Collocations { get; set; }
    public List<string>? Synonyms { get; set; }
    public List<string>? Antonyms { get; set; }
    public string? IrregularForms { get; set; }

    // Korean
    public string? Hanja { get; set; }
    public string? PolitenessFormal { get; set; }
    public string? PolitenessPolite { get; set; }
    public string? PolitenessCasual { get; set; }
    public string? Honorific { get; set; }
    public string? Stem { get; set; }

    // Chinese
    public string? Traditional { get; set; }
    public string? HanViet { get; set; }
    public string? Tones { get; set; }
    public string? Radical { get; set; }
    public int? StrokeCount { get; set; }
    public string? MeasureWord { get; set; }
    public string? StrokeOrder { get; set; }
    public string? WritingRule { get; set; }

    // German
    public string? Article { get; set; } // der / die / das
    public string? Plural { get; set; }
    public string? VerbPrasens { get; set; }
    public string? VerbPrateritum { get; set; }
    public string? VerbPerfekt { get; set; }
    public string? CaseGov { get; set; }

    // Semantic Topic Assignment (v3-topics)
    public string? TopicId { get; set; }
}

public record VocabularyItemDto(
    Guid Id,
    Guid DeckId,
    string Word,
    string? SecondaryScript,
    string Phonetic,
    string PartOfSpeech,
    string LevelTag,
    string MeaningVi,
    string? MeaningTarget,
    string? HanVietOrRoot,
    string? Mnemonic,
    string? AudioUrl,
    List<VocabExampleDto> Examples,
    LanguageMetaDto Meta,
    WordMasteryState MasteryState,
    DateTime? NextReviewAtUtc,
    int Repetitions);

public record VocabularyDeckSummaryDto(
    Guid Id,
    string Title,
    string Description,
    string LanguageCode,
    string Category,
    string LevelTag,
    DeckVisibility Visibility,
    List<string> Tags,
    string AuthorName,
    string CoverColor,
    int WordCount,
    int MasteredCount,
    int DueCount,
    int CloneCount,
    DateTime CreatedAtUtc);

public record VocabularyDeckDetailDto(
    VocabularyDeckSummaryDto Summary,
    List<VocabularyItemDto> Items,
    int Page = 1,
    int PageSize = 50,
    int TotalItems = 0,
    int TotalPages = 1,
    string? ActiveTopicId = null,
    string? ActiveTopicTitle = null);

public record DeckTopicSummaryDto(
    string TopicId,
    int OrderIndex,
    string Title,
    string Badge,
    int WordCount,
    int MasteredCount,
    List<string> SampleWords);

public record DeckTopicsResponseDto(
    VocabularyDeckSummaryDto Deck,
    List<DeckTopicSummaryDto> Topics);

public record CreateVocabularyItemRequest(
    string Word,
    string? SecondaryScript,
    string Phonetic,
    string PartOfSpeech,
    string LevelTag,
    string MeaningVi,
    string? MeaningTarget,
    string? HanVietOrRoot,
    string? Mnemonic,
    List<VocabExampleDto>? Examples,
    LanguageMetaDto? Meta);

public record CreateDeckRequest(
    string Title,
    string Description,
    string LanguageCode,
    string Category,
    string LevelTag,
    DeckVisibility Visibility,
    List<string>? Tags,
    string? CoverColor,
    List<CreateVocabularyItemRequest>? Items);

public record DictionaryEntryDto(
    Guid Id,
    Guid DeckId,
    string DeckTitle,
    string LanguageCode,
    string Word,
    string? SecondaryScript,
    string Phonetic,
    string PartOfSpeech,
    string LevelTag,
    string MeaningVi,
    string? HanVietOrRoot,
    List<VocabExampleDto> Examples,
    LanguageMetaDto Meta,
    WordMasteryState MasteryState);
