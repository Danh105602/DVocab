import type { LanguageCode } from "@/lib/types";

export interface AlphabetEntry {
  id: string;
  /** Primary display symbol, e.g., "A a", "b", "ㄱ", "Ä ä" */
  symbol: string;
  /** Text passed to TTS when pronouncing the letter/sound itself */
  speakLetter: string;
  /** Official letter name or category label, e.g., "gi-yeok (기역)" or "A /eɪ/" */
  name: string;
  /** IPA or Pinyin / Romanization */
  phonetic: string;
  /** Group name inside the language's starter alphabet */
  group: string;
  /** Vietnamese pronunciation approximation & mouth-position guide */
  pronunciationTipVi: string;
  /** Beginner sample word */
  sampleWord: string;
  samplePhonetic: string;
  sampleMeaningVi: string;
}

export interface LanguageAlphabetGuide {
  languageCode: LanguageCode;
  titleVi: string;
  subtitleVi: string;
  totalNoteVi: string;
  starterTipsVi: string[];
  entries: AlphabetEntry[];
}
