export * from "./grammar/types";
import type { GrammarLesson } from "./grammar/types";
import { EN_GRAMMAR_LESSONS } from "./grammar/enGrammar";
import { ZH_GRAMMAR_LESSONS } from "./grammar/zhGrammar";
import { KO_GRAMMAR_LESSONS } from "./grammar/koGrammar";
import { DE_GRAMMAR_LESSONS } from "./grammar/deGrammar";

export const GRAMMAR_CATALOG: GrammarLesson[] = [
  ...EN_GRAMMAR_LESSONS,
  ...ZH_GRAMMAR_LESSONS,
  ...KO_GRAMMAR_LESSONS,
  ...DE_GRAMMAR_LESSONS,
];
