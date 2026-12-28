using DVocab.Domain.Enums;

namespace DVocab.Domain.Entities;

public class Language
{
    public string Code { get; set; } = string.Empty; // en, ko, zh, de
    public string Name { get; set; } = string.Empty;
    public string NativeName { get; set; } = string.Empty;
    public string Bcp47 { get; set; } = string.Empty; // en-US, ko-KR, zh-CN, de-DE
    public string FlagCode { get; set; } = string.Empty;
    public string DefaultAzureVoice { get; set; } = string.Empty;
    public string ProficiencySystem { get; set; } = string.Empty; // CEFR, TOPIK, HSK, Goethe
    public string AccentColor { get; set; } = "#6366f1";
}

public class VocabularyDeck
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string LanguageCode { get; set; } = "en";
    public string Category { get; set; } = "Giao tiếp";
    public string LevelTag { get; set; } = "A1";
    public DeckVisibility Visibility { get; set; } = DeckVisibility.Official;
    public string TagsCsv { get; set; } = string.Empty;
    public Guid? AuthorId { get; set; }
    public string AuthorName { get; set; } = "DVocab Official";
    public string CoverColor { get; set; } = "#4f46e5";
    public int CloneCount { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;

    public Language? Language { get; set; }
    public User? Author { get; set; }
    public ICollection<VocabularyItem> Items { get; set; } = new List<VocabularyItem>();
}

public class VocabularyItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid DeckId { get; set; }
    public string Word { get; set; } = string.Empty;
    public string? SecondaryScript { get; set; } // Traditional Hanzi / Hanja / German Gender Article
    public string Phonetic { get; set; } = string.Empty; // IPA / Pinyin / Romanization
    public string PartOfSpeech { get; set; } = string.Empty;
    public string LevelTag { get; set; } = string.Empty;
    public string MeaningVi { get; set; } = string.Empty;
    public string? MeaningTarget { get; set; }
    public string? HanVietOrRoot { get; set; } // Hán-Việt cho Trung/Hàn hoặc gốc từ
    public string? Mnemonic { get; set; }
    public string? AudioUrl { get; set; }
    public string? ImageUrl { get; set; }
    public int OrderIndex { get; set; }

    /// <summary>
    /// JSON array of VocabExample: [{ sentence, reading, translationVi }]
    /// </summary>
    public string ExamplesJson { get; set; } = "[]";

    /// <summary>
    /// Rich language-specific metadata JSON:
    /// - EN: wordFamily, collocations, synonyms, antonyms, irregularForms
    /// - KO: hanja, politenessFormal, politenessPolite, politenessCasual, honorific, stem
    /// - ZH: traditional, hanViet, tones, radical, strokeCount, measureWord
    /// - DE: article (der/die/das), plural, verbPrasens, verbPrateritum, verbPerfekt, caseGov
    /// </summary>
    public string LanguageMetaJson { get; set; } = "{}";

    public VocabularyDeck? Deck { get; set; }
    public ICollection<UserWordProgress> Progresses { get; set; } = new List<UserWordProgress>();
}
