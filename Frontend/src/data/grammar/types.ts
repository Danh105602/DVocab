import type { LanguageCode } from "@/lib/types";

export interface GrammarExample {
  sentence: string;
  phonetic?: string;
  meaningVi: string;
}

export interface GrammarQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface GrammarSubPoint {
  rule: string;
  noteVi: string;
}

export interface GrammarLesson {
  id: string;
  languageCode: LanguageCode;
  levelTag: string;
  category: string;
  title: string;
  formula: string;
  summaryVi: string;
  subPoints?: GrammarSubPoint[];
  commonMistake: { wrong: string; right: string; noteVi: string };
  examples: GrammarExample[];
  quiz: GrammarQuizItem[];
}
