import type { LanguageCode } from "@/lib/types";
import type { LanguageAlphabetGuide } from "./types";
import { EN_ALPHABET } from "./enAlphabet";
import { ZH_ALPHABET } from "./zhAlphabet";
import { KO_ALPHABET } from "./koAlphabet";
import { DE_ALPHABET } from "./deAlphabet";

export * from "./types";

export const ALPHABET_GUIDES: Record<LanguageCode, LanguageAlphabetGuide> = {
  en: EN_ALPHABET,
  zh: ZH_ALPHABET,
  ko: KO_ALPHABET,
  de: DE_ALPHABET,
};
