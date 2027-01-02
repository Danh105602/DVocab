"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  Eye,
  RotateCcw,
  CornerDownLeft,
  CheckCircle2,
  Sparkles,
  Keyboard,
  Award,
  Shuffle,
  RefreshCw,
  Layers,
  Zap,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { recordActiveStudySeconds } from "@/lib/studyTimer";
import { useDVocab } from "@/context/DVocabContext";
import {
  POS_BADGE_META,
  SENTENCE_TYPING_UNITS,
  type TypingPosTag,
  type TypingStep,
  type TypingToken,
  type TypingUnit,
} from "@/data/sentenceTypingCatalog";
import {
  LANG_META,
  type LanguageCode,
  type TranslationRandomPackDto,
  type TranslationSentenceDto,
  type TranslationTierDto,
} from "@/lib/types";

const LANGUAGES: LanguageCode[] = ["en", "zh", "ko", "de"];
const PACK_SIZES = [5, 10, 15, 20] as const;
const TYPING_SEEN_KEY = "dvocab_typing_seen_v1";

type SourceMode = "random_tier" | "curated";
type StepStyle = "three_step" | "sentence_only";

function loadTypingSeenMap(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(TYPING_SEEN_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveTypingSeenMap(map: Record<string, string[]>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(TYPING_SEEN_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function normalizeCompare(s: string, lang: LanguageCode): string {
  const cleaned = s
    .trim()
    .replace(/[.,!?;:。！？，、"'""''()（）«»]/g, "")
    .replace(/\s+/g, " ");
  return lang === "zh" ? cleaned.replace(/\s+/g, "") : cleaned.toLowerCase();
}

function mapPartOfSpeech(raw: string): TypingPosTag {
  const s = (raw || "").toLowerCase();
  if (s.includes("adv") || s.includes("trạng") || s.includes("副") || s.includes("부사")) return "adv";
  if (s.includes("pron") || s.includes("đại") || s.includes("代")) return "pronoun";
  if (s.includes("verb") || s.includes("động") || s.includes("动") || s.includes("동사")) return "verb";
  if (s.includes("adj") || s.includes("tính") || s.includes("形") || s.includes("형용")) return "adj";
  if (s.includes("prep") || s.includes("giới") || s.includes("介")) return "prep";
  if (s.includes("conj") || s.includes("liên") || s.includes("连")) return "conj";
  if (s.includes("art") || s.includes("mạo")) return "article";
  if (s.includes("part") || s.includes("trợ") || s.includes("助") || s.includes("조사")) return "particle";
  if (s.includes("num") || s.includes("số") || s.includes("数")) return "num";
  return "noun";
}

const EN_PRONOUNS = new Set(["i", "you", "he", "she", "it", "we", "they", "my", "your", "his", "her", "our", "their", "me", "him", "us", "them", "this", "that", "these", "those"]);
const EN_ARTICLES = new Set(["a", "an", "the"]);
const EN_PREPS = new Set(["in", "on", "at", "to", "for", "with", "of", "from", "by", "about", "after", "before", "into", "over", "under", "during", "between", "through"]);
const EN_CONJS = new Set(["and", "but", "or", "so", "because", "although", "while", "if", "when", "that", "than", "however"]);
const EN_AUX_VERBS = new Set(["am", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did", "can", "could", "will", "would", "should", "must", "may", "might"]);

const DE_PRONOUNS = new Set(["ich", "du", "er", "sie", "es", "wir", "ihr", "mein", "dein", "sein", "unser", "mich", "dich", "uns", "sich"]);
const DE_ARTICLES = new Set(["der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer"]);
const DE_PREPS = new Set(["in", "im", "an", "am", "auf", "mit", "für", "von", "zu", "zum", "zur", "bei", "nach", "über", "unter", "vor", "aus", "um", "durch"]);
const DE_CONJS = new Set(["und", "aber", "oder", "weil", "dass", "wenn", "obwohl", "denn", "sondern"]);

function inferWordPos(word: string, lang: LanguageCode): TypingPosTag {
  const w = word.toLowerCase().replace(/[.,!?;:()]/g, "");
  if (lang === "en") {
    if (EN_PRONOUNS.has(w)) return "pronoun";
    if (EN_ARTICLES.has(w)) return "article";
    if (EN_PREPS.has(w)) return "prep";
    if (EN_CONJS.has(w)) return "conj";
    if (EN_AUX_VERBS.has(w)) return "verb";
    if (/^\d+$/.test(w)) return "num";
  } else if (lang === "de") {
    if (DE_PRONOUNS.has(w)) return "pronoun";
    if (DE_ARTICLES.has(w)) return "article";
    if (DE_PREPS.has(w)) return "prep";
    if (DE_CONJS.has(w)) return "conj";
    if (/^\d+$/.test(w)) return "num";
  }
  return "noun";
}

function cleanFocusWord(raw: string, lang: LanguageCode): string {
  let clean = (raw || "").split(",")[0].trim();
  if (lang === "de") {
    clean = clean.replace(/^\(sich\)\s+/i, "").trim();
  }
  clean = clean.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  return clean;
}

function extractPhraseSpan(
  sentence: string,
  focusWord: string,
  lang: LanguageCode
): string | null {
  const cleanSent = sentence.replace(/[.!?。！？]+$/g, "").trim();
  if (!cleanSent) return null;

  if (lang === "zh") {
    // Split Chinese sentence by comma/clause punctuation and pick clause containing focusWord
    const clauses = cleanSent.split(/[，,；;、]/).map((c) => c.trim()).filter(Boolean);
    if (clauses.length >= 2) {
      const hit = clauses.find((c) => focusWord && c.includes(focusWord) && c.length >= 3 && c.length < cleanSent.length - 1);
      if (hit) return hit;
    }
    if (cleanSent.length >= 8) {
      const idx = focusWord ? cleanSent.indexOf(focusWord) : -1;
      if (idx >= 0) {
        const start = Math.max(0, idx - 2);
        const end = Math.min(cleanSent.length, idx + focusWord.length + 2);
        const sub = cleanSent.slice(start, end).trim();
        if (sub.length >= 3 && sub.length < cleanSent.length - 1) return sub;
      }
      return cleanSent.slice(0, Math.min(6, cleanSent.length - 2));
    }
    return null;
  }

  const words = cleanSent.split(/\s+/);
  if (words.length < 4) return null;

  const bareFocus = focusWord
    .replace(/^(der\/die|der|die|das)\s+/i, "")
    .toLowerCase();
  let focusIdx = bareFocus
    ? words.findIndex((w) => w.toLowerCase().includes(bareFocus))
    : -1;
  if (focusIdx < 0) focusIdx = Math.floor(words.length / 2);

  const start = Math.max(0, focusIdx - 1);
  const end = Math.min(words.length, start + 3);
  const adjustedStart = Math.max(0, end - 3);
  const phrase = words
    .slice(adjustedStart, end)
    .join(" ")
    .replace(/^[,;:]+|[,;:]+$/g, "")
    .trim();

  if (!phrase || normalizeCompare(phrase, lang) === normalizeCompare(cleanSent, lang)) {
    return null;
  }
  return phrase;
}

function buildTokensForText(
  text: string,
  focusWord: string,
  focusPhonetic: string,
  focusMeaningVi: string,
  focusPos: TypingPosTag,
  lang: LanguageCode
): TypingToken[] {
  if (lang === "zh") {
    return [
      {
        text,
        phonetic: focusPhonetic.replace(/^\/|\/$/g, ""),
        pos: focusPos,
        meaning: focusMeaningVi,
      },
    ];
  }

  const bareFocus = focusWord
    .replace(/^(der\/die|der|die|das)\s+/i, "")
    .toLowerCase();

  return text.split(/\s+/).map((w) => {
    const cleanW = w.toLowerCase().replace(/[.,!?;:()]/g, "");
    const isFocus = bareFocus.length >= 2 && cleanW.includes(bareFocus);
    return {
      text: w,
      phonetic: isFocus ? focusPhonetic.replace(/^\/|\/$/g, "") : "",
      pos: isFocus ? focusPos : inferWordPos(w, lang),
      meaning: isFocus ? focusMeaningVi : "",
    };
  });
}

function buildTypingStepsFromPack(
  sentences: TranslationSentenceDto[],
  lang: LanguageCode,
  stepStyle: StepStyle
): TypingStep[] {
  const out: TypingStep[] = [];

  for (const s of sentences) {
    const cleanSent = s.target.replace(/[.!?。！？]+$/g, "").trim();
    const punct = s.target.match(/[.!?。！？]+$/)?.[0] || (lang === "zh" ? "。" : ".");
    const focusWord = s.sourceType === "vocab_bank" ? cleanFocusWord(s.focusWord, lang) : "";
    const focusPos = mapPartOfSpeech(s.partOfSpeech);
    const focusMeaning = (s.focusMeaningVi || "").trim();

    if (stepStyle === "three_step" && focusWord && focusMeaning) {
      // STEP 1: Focus Word
      out.push({
        id: `${s.id}-w`,
        stage: "word",
        promptVi: `${focusMeaning} (${s.topic})`,
        target: focusWord,
        punctuation: "",
        tokens: [
          {
            text: focusWord,
            phonetic: (s.phonetic || "").replace(/^\/|\/$/g, ""),
            pos: focusPos,
            meaning: focusMeaning,
          },
        ],
        grammarNote: s.grammarHint,
      });

      // STEP 2: Natural Phrase containing the Focus Word
      const phrase = extractPhraseSpan(cleanSent, focusWord, lang);
      if (phrase && normalizeCompare(phrase, lang) !== normalizeCompare(focusWord, lang)) {
        out.push({
          id: `${s.id}-p`,
          stage: "phrase",
          promptVi: `Cụm từ chứa "${focusMeaning}" — trong câu: "${s.vi}"`,
          target: phrase,
          punctuation: "",
          tokens: buildTokensForText(phrase, focusWord, s.phonetic, focusMeaning, focusPos, lang),
          grammarNote: `Gõ cụm trích xuất trước khi ghép thành câu hoàn chỉnh. ${s.grammarHint}`,
        });
      }
    }

    // STEP 3: Full Sentence
    out.push({
      id: `${s.id}-s`,
      stage: "sentence",
      promptVi: s.vi,
      target: cleanSent,
      punctuation: punct,
      tokens: buildTokensForText(cleanSent, focusWord, s.phonetic, focusMeaning, focusPos, lang),
      grammarNote: s.grammarHint,
    });
  }

  return out;
}

export default function SentenceTypingStudio() {
  const { selectedLanguage, refreshProgress } = useDVocab();

  const [lang, setLang] = useState<LanguageCode>(selectedLanguage || "en");
  const [sourceMode, setSourceMode] = useState<SourceMode>("random_tier");
  const [stepStyle, setStepStyle] = useState<StepStyle>("three_step");

  // Dynamic 300+/tier Random Bank state
  const [tiers, setTiers] = useState<TranslationTierDto[]>([]);
  const [loadingTiers, setLoadingTiers] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [packSize, setPackSize] = useState<number>(5);
  const [randomPack, setRandomPack] = useState<TranslationRandomPackDto | null>(null);
  const [loadingPack, setLoadingPack] = useState(false);
  const [seenMap, setSeenMap] = useState<Record<string, string[]>>({});
  const [packJustFinished, setPackJustFinished] = useState(false);
  const packSeqRef = useRef(0);

  // Curated 3-step units state
  const [selectedUnitId, setSelectedUnitId] = useState<string>(() => {
    const initLang = selectedLanguage || "en";
    return (SENTENCE_TYPING_UNITS.find((u) => u.languageCode === initLang) || SENTENCE_TYPING_UNITS[0]).id;
  });

  // Active typing canvas state
  const [stepIdx, setStepIdx] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [status, setStatus] = useState<"idle" | "wrong" | "correct">("idle");
  const [showAnswerCard, setShowAnswerCard] = useState(false);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [correctAttempts, setCorrectAttempts] = useState(0);
  const [sessionStartMs, setSessionStartMs] = useState<number>(() => Date.now());
  const [charsTyped, setCharsTyped] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSeenMap(loadTypingSeenMap());
  }, []);

  useEffect(() => {
    if (selectedLanguage && selectedLanguage !== lang) {
      setLang(selectedLanguage);
      const first = SENTENCE_TYPING_UNITS.find((u) => u.languageCode === selectedLanguage);
      if (first) setSelectedUnitId(first.id);
    }
  }, [selectedLanguage, lang]);

  // Active timer ticker while practicing
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        recordActiveStudySeconds(5);
      }
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  const fetchRandomTypingPack = useCallback(
    async (
      targetLang: LanguageCode,
      targetLevel: string,
      size: number,
      topic: string,
      currentSeen: Record<string, string[]>
    ) => {
      if (!targetLevel) return;
      const seq = ++packSeqRef.current;
      setLoadingPack(true);
      setPackJustFinished(false);
      try {
        const key = `${targetLang}:${targetLevel}`;
        const excludeIds = currentSeen[key] || [];
        const pack = await api.getRandomTranslationPack({
          language: targetLang,
          level: targetLevel,
          count: size,
          topic,
          excludeIds,
        });
        if (seq !== packSeqRef.current) return;
        setRandomPack(pack);
        setStepIdx(0);
        setInputValue("");
        setStatus("idle");
        setShowAnswerCard(false);
        setSessionStartMs(Date.now());
        setCharsTyped(0);

        const nextIds = Array.from(
          new Set([...excludeIds, ...pack.sentences.map((s) => s.id)])
        );
        const trimmedIds =
          nextIds.length >= Math.max(pack.totalPoolCount - size, size)
            ? pack.sentences.map((s) => s.id)
            : nextIds;
        const updatedMap = { ...currentSeen, [key]: trimmedIds };
        setSeenMap(updatedMap);
        saveTypingSeenMap(updatedMap);
      } catch {
        // handled cleanly in UI
      } finally {
        if (seq === packSeqRef.current) setLoadingPack(false);
      }
    },
    []
  );

  // Load 300+/tier bank whenever language changes
  useEffect(() => {
    let cancelled = false;
    setLoadingTiers(true);
    setSelectedTopic("all");
    const first = SENTENCE_TYPING_UNITS.find((u) => u.languageCode === lang);
    if (first) setSelectedUnitId(first.id);

    api
      .getTranslationTiers(lang)
      .then((list) => {
        if (cancelled) return;
        setTiers(list);
        const firstLevel = list[0]?.levelTag || "";
        setSelectedTier(firstLevel);
        if (firstLevel) {
          void fetchRandomTypingPack(lang, firstLevel, packSize, "all", loadTypingSeenMap());
        }
      })
      .catch(() => {
        if (!cancelled) setTiers([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingTiers(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const unitsForLang = useMemo(
    () => SENTENCE_TYPING_UNITS.filter((u) => u.languageCode === lang),
    [lang]
  );

  const activeUnit: TypingUnit | undefined = useMemo(
    () => unitsForLang.find((u) => u.id === selectedUnitId) || unitsForLang[0],
    [unitsForLang, selectedUnitId]
  );

  const activeTierObj = useMemo(
    () => tiers.find((t) => t.levelTag === selectedTier) || tiers[0] || null,
    [tiers, selectedTier]
  );

  const totalPoolForLang = useMemo(
    () => tiers.reduce((sum, t) => sum + t.totalSentences, 0),
    [tiers]
  );

  const randomSteps: TypingStep[] = useMemo(() => {
    if (!randomPack?.sentences?.length) return [];
    return buildTypingStepsFromPack(randomPack.sentences, lang, stepStyle);
  }, [randomPack, lang, stepStyle]);

  const steps: TypingStep[] = useMemo(
    () => (sourceMode === "random_tier" ? randomSteps : activeUnit?.steps || []),
    [sourceMode, randomSteps, activeUnit]
  );

  const currentStep = steps[stepIdx] || steps[0] || null;
  const seenCountInTier = selectedTier ? (seenMap[`${lang}:${selectedTier}`] || []).length : 0;

  // Keep stepIdx in bounds when toggling 3-step vs sentence-only
  useEffect(() => {
    if (stepIdx >= steps.length && steps.length > 0) {
      setStepIdx(0);
      setInputValue("");
      setStatus("idle");
      setShowAnswerCard(false);
    }
  }, [steps.length, stepIdx]);

  function handleSelectTier(levelTag: string) {
    setSelectedTier(levelTag);
    setSelectedTopic("all");
    void fetchRandomTypingPack(lang, levelTag, packSize, "all", seenMap);
  }

  function handleSelectTopic(topic: string) {
    setSelectedTopic(topic);
    if (selectedTier) {
      void fetchRandomTypingPack(lang, selectedTier, packSize, topic, seenMap);
    }
  }

  function handleChangePackSize(sz: number) {
    setPackSize(sz);
    if (selectedTier) {
      void fetchRandomTypingPack(lang, selectedTier, sz, selectedTopic, seenMap);
    }
  }

  const handleRollNewRandomPack = useCallback(() => {
    if (!selectedTier) return;
    void fetchRandomTypingPack(lang, selectedTier, packSize, selectedTopic, seenMap);
  }, [selectedTier, fetchRandomTypingPack, lang, packSize, selectedTopic, seenMap]);

  function handleResetSeenForTier() {
    if (!selectedTier) return;
    const key = `${lang}:${selectedTier}`;
    const next = { ...seenMap, [key]: [] };
    setSeenMap(next);
    saveTypingSeenMap(next);
    void fetchRandomTypingPack(lang, selectedTier, packSize, selectedTopic, next);
  }

  function handlePickRandomCuratedUnit() {
    if (unitsForLang.length === 0) return;
    const others = unitsForLang.filter((u) => u.id !== activeUnit?.id);
    const pool = others.length > 0 ? others : unitsForLang;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedUnitId(pick.id);
    setStepIdx(0);
    setInputValue("");
    setStatus("idle");
    setShowAnswerCard(false);
    setPackJustFinished(false);
  }

  const handlePlayAudio = useCallback(() => {
    if (!currentStep) return;
    speakText(currentStep.target + (currentStep.punctuation || ""), lang);
  }, [currentStep, lang]);

  const handleRetry = useCallback(() => {
    setInputValue("");
    setStatus("idle");
    setShowAnswerCard(false);
    inputRef.current?.focus();
  }, []);

  const goStep = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= steps.length) return;
      setStepIdx(nextIndex);
      setInputValue("");
      setStatus("idle");
      setShowAnswerCard(false);
      setPackJustFinished(false);
      setTimeout(() => inputRef.current?.focus(), 30);
    },
    [steps.length]
  );

  const handleSubmitOrContinue = useCallback(() => {
    if (!currentStep) return;

    if (status === "correct") {
      if (stepIdx < steps.length - 1) {
        goStep(stepIdx + 1);
      } else {
        api
          .completeSession({
            languageCode: lang,
            mode: "Writing",
            scorePercent: totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 100,
            durationSeconds: Math.max(30, Math.round((Date.now() - sessionStartMs) / 1000)),
            itemsCount: steps.length,
          })
          .then(() => refreshProgress())
          .catch(() => {});

        if (sourceMode === "random_tier") {
          setPackJustFinished(true);
        } else {
          goStep(0);
        }
      }
      return;
    }

    const expected = normalizeCompare(currentStep.target, lang);
    const actual = normalizeCompare(inputValue, lang);
    setTotalAttempts((n) => n + 1);

    if (actual === expected) {
      setStatus("correct");
      setShowAnswerCard(true);
      setCorrectAttempts((n) => n + 1);
      setCharsTyped((n) => n + currentStep.target.length);
      setCompletedIds((prev) => new Set(prev).add(currentStep.id));
      speakText(currentStep.target + (currentStep.punctuation || ""), lang);
    } else {
      setStatus("wrong");
    }
  }, [
    currentStep,
    status,
    stepIdx,
    steps.length,
    goStep,
    lang,
    totalAttempts,
    correctAttempts,
    sessionStartMs,
    refreshProgress,
    inputValue,
    sourceMode,
  ]);

  // Global keyboard shortcuts (exact AIOEnglish experience!)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey && e.altKey) {
        e.preventDefault();
        handleRetry();
        return;
      }
      if (e.key === "Control" && !e.altKey && !e.shiftKey && !e.metaKey) {
        e.preventDefault();
        handlePlayAudio();
        return;
      }
      if (e.key === "Alt" && !e.ctrlKey && !e.shiftKey && !e.metaKey) {
        e.preventDefault();
        setShowAnswerCard((v) => !v);
        return;
      }
      if (e.key === "Enter") {
        // Avoid triggering when focus is on a select or button other than input
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "SELECT") return;
        e.preventDefault();
        handleSubmitOrContinue();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePlayAudio, handleRetry, handleSubmitOrContinue]);

  // Visual underline preview slots matching AIOEnglish's word-length blanks
  const targetSlots = useMemo(() => {
    if (!currentStep) return [];
    if (lang === "zh") {
      return currentStep.target.split("").map((ch, idx) => ({
        expected: ch,
        typed: inputValue.replace(/\s+/g, "")[idx] || "",
      }));
    }
    const expectedWords = currentStep.target.split(/\s+/);
    const typedWords = inputValue.trim().length > 0 ? inputValue.split(/\s+/) : [];
    return expectedWords.map((w, idx) => ({
      expected: w,
      typed: typedWords[idx] || "",
    }));
  }, [currentStep, inputValue, lang]);

  const completedInCurrentPack = useMemo(
    () => steps.filter((s) => completedIds.has(s.id)).length,
    [steps, completedIds]
  );

  const progressPct =
    steps.length > 0
      ? Math.round(((stepIdx + (status === "correct" ? 1 : 0)) / steps.length) * 100)
      : 0;
  const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 100;
  const elapsedMin = Math.max(0.25, (Date.now() - sessionStartMs) / 60000);
  const wpm = Math.round(charsTyped / 5 / elapsedMin);

  const stageLabel =
    currentStep?.stage === "word"
      ? "Bước 1 · Từ mới"
      : currentStep?.stage === "phrase"
      ? "Bước 2 · Cụm từ"
      : "Bước 3 · Câu hoàn chỉnh";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <FlagIcon code={lang} className="w-7 h-5 rounded-[3px] shrink-0" />
            <h1 className="text-2xl font-bold text-[#7aa2f7]">
              Gõ câu 3 bước Ngẫu nhiên · {LANG_META[lang].name}
            </h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Kho{" "}
            <strong className="text-zinc-200">
              {totalPoolForLang > 0
                ? `${totalPoolForLang.toLocaleString("vi-VN")} câu gốc (${(totalPoolForLang * 3).toLocaleString("vi-VN")}+ bước gõ)`
                : "hàng nghìn câu gốc"}
            </strong>{" "}
            (mỗi hạng ≥ 300 câu) — tự động rút đề ngẫu nhiên theo lộ trình{" "}
            <strong>Từ mới → Cụm từ → Câu hoàn chỉnh</strong> và điều khiển 100% bằng bàn phím.
          </p>
        </div>

        {/* Live WPM & Accuracy Pill */}
        <div className="flex items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] text-zinc-300">
            Chính xác: <strong className="text-emerald-400">{accuracy}%</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] text-zinc-300">
            Tốc độ: <strong className="text-[#8ab4f8]">{wpm} WPM</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] text-zinc-300">
            Hoàn thành:{" "}
            <strong className="text-amber-300">
              {completedInCurrentPack}/{steps.length}
            </strong>
          </div>
        </div>
      </div>

      {/* Fallback 4-language switcher only when unscoped */}
      {!selectedLanguage && (
        <div className="flex flex-wrap items-center gap-2">
          {LANGUAGES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                lang === code
                  ? "bg-[#243451] text-[#93b8fa] border-[#3d5b8c]"
                  : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-zinc-500"
              }`}
            >
              <FlagIcon code={code} className="w-4 h-3 rounded-[2px]" />
              <span>{LANG_META[code].name}</span>
            </button>
          ))}
        </div>
      )}

      {/* 2 Modes: Random Tier Bank (300+/tier) vs Curated Units */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setSourceMode("random_tier");
            setStepIdx(0);
            setInputValue("");
            setStatus("idle");
            setShowAnswerCard(false);
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            sourceMode === "random_tier"
              ? "bg-[#243451] border-[#5b8def] shadow-md"
              : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#3b66f5]/20 border border-[#4c75c5]/40 flex items-center justify-center text-[#8ab4f8] shrink-0">
              <Shuffle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                Gõ câu 3 bước Ngẫu nhiên theo Hạng
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">
                {tiers.length} hạng · mỗi hạng 413 – 10.600 câu · tự trộn bài mới không lặp
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-bold shrink-0">
            Mặc định
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setSourceMode("curated");
            setStepIdx(0);
            setInputValue("");
            setStatus("idle");
            setShowAnswerCard(false);
            setPackJustFinished(false);
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            sourceMode === "curated"
              ? "bg-[#243451] border-[#5b8def] shadow-md"
              : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                Bộ chủ đề 3 bước Biên soạn chuẩn
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">
                {unitsForLang.length} chủ đề gõ câu phân màu từ loại chi tiết từng chữ
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-[#3b66f5]/20 text-[#8ab4f8] text-[10px] font-bold shrink-0">
            {unitsForLang.length} chủ đề
          </span>
        </button>
      </div>

      {/* ==================== TAB 1: RANDOM 3-STEP BY TIER ==================== */}
      {sourceMode === "random_tier" && (
        <div className="space-y-4">
          {/* Tier Selector Grid */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-4 rounded-full bg-amber-400" />
              <h2 className="text-sm font-bold text-white">
                Chọn hạng luyện gõ ({LANG_META[lang].name} · {tiers.length} hạng lớn, mỗi hạng ≥ 300 câu)
              </h2>
            </div>

            {loadingTiers ? (
              <div className="p-6 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-xs text-zinc-400 text-center">
                Đang nạp kho câu gõ {LANG_META[lang].name}...
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
                {tiers.map((t) => {
                  const active = t.levelTag === selectedTier;
                  const seenCnt = (seenMap[`${lang}:${t.levelTag}`] || []).length;
                  return (
                    <button
                      key={t.levelTag}
                      type="button"
                      onClick={() => handleSelectTier(t.levelTag)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                        active
                          ? "bg-[#243451] border-[#5b8def] shadow"
                          : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-xs font-extrabold truncate ${
                            active ? "text-[#93b8fa]" : "text-white"
                          }`}
                        >
                          {t.levelTag}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-300 shrink-0">
                          {t.totalSentences.toLocaleString("vi-VN")} câu
                        </span>
                      </div>
                      <div className="text-[10px] text-zinc-400 truncate">
                        {seenCnt > 0
                          ? `Đã rút ${Math.min(seenCnt, t.totalSentences)}/${t.totalSentences} câu`
                          : `${(t.totalSentences * 3).toLocaleString("vi-VN")}+ bước gõ 3 nấc`}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Random Controls & 3-Step vs Fast Mode Strip */}
          <div className="p-4 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Step Style Switcher */}
              <div className="flex items-center gap-1 bg-[#14161c] border border-[#2b2e3a] p-1 rounded-xl text-xs">
                <button
                  type="button"
                  onClick={() => setStepStyle("three_step")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                    stepStyle === "three_step"
                      ? "bg-[#3b66f5] text-white"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  <Layers className="w-3 h-3" /> 3 bước (Từ→Cụm→Câu)
                </button>
                <button
                  type="button"
                  onClick={() => setStepStyle("sentence_only")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                    stepStyle === "sentence_only"
                      ? "bg-[#3b66f5] text-white"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  <Zap className="w-3 h-3" /> Gõ thẳng cả câu
                </button>
              </div>

              {/* Pack Size */}
              <div className="flex items-center gap-1 bg-[#14161c] border border-[#2b2e3a] p-1 rounded-xl text-xs">
                <span className="px-2 text-[11px] text-zinc-400 font-semibold">Số câu:</span>
                {PACK_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => handleChangePackSize(sz)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      packSize === sz
                        ? "bg-[#3b66f5] text-white"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              {/* Topic Filter */}
              {activeTierObj && activeTierObj.topics.length > 1 && (
                <select
                  value={selectedTopic}
                  onChange={(e) => handleSelectTopic(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#14161c] border border-[#2b2e3a] text-xs font-semibold text-zinc-200 outline-none focus:border-[#5b8def] cursor-pointer"
                >
                  <option value="all">
                    Tất cả chủ đề ({activeTierObj.totalSentences.toLocaleString("vi-VN")} câu)
                  </option>
                  {activeTierObj.topics.map((tp) => (
                    <option key={tp} value={tp}>
                      Chủ đề: {tp}
                    </option>
                  ))}
                </select>
              )}

              {randomPack && (
                <span className="text-[11px] text-zinc-400">
                  Mã đề #{randomPack.seed} · {steps.length} bước
                  {seenCountInTier > 0 && (
                    <>
                      {" · "}
                      <button
                        type="button"
                        onClick={handleResetSeenForTier}
                        className="text-[#8ab4f8] hover:underline cursor-pointer"
                      >
                        Đặt lại ({seenCountInTier} câu đã rút)
                      </button>
                    </>
                  )}
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={loadingPack || !selectedTier}
              onClick={handleRollNewRandomPack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-50 text-white text-xs font-bold shadow cursor-pointer"
            >
              <Shuffle className={`w-3.5 h-3.5 ${loadingPack ? "animate-spin" : ""}`} />
              {loadingPack ? "Đang rút đề..." : `Rút ${packSize} câu ngẫu nhiên mới`}
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: CURATED UNITS ==================== */}
      {sourceMode === "curated" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-zinc-400">
              Chọn 1 trong {unitsForLang.length} chủ đề biên soạn chuẩn cho {LANG_META[lang].name}:
            </span>
            <button
              type="button"
              onClick={handlePickRandomCuratedUnit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" /> Chọn chủ đề ngẫu nhiên
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {unitsForLang.map((u) => {
              const active = activeUnit?.id === u.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    setSelectedUnitId(u.id);
                    setStepIdx(0);
                    setInputValue("");
                    setStatus("idle");
                    setShowAnswerCard(false);
                    setPackJustFinished(false);
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? "bg-[#243451] border-[#5b8def]"
                      : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#3b66f5]/20 text-[#8ab4f8] text-[11px] font-bold">
                      {u.levelTag}
                    </span>
                    <span className="text-[11px] text-zinc-400">{u.steps.length} bước</span>
                  </div>
                  <div className="font-bold text-white text-sm mt-1.5">{u.title}</div>
                  <div className="text-xs text-zinc-400 mt-0.5 line-clamp-1">{u.subtitle}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== MAIN NOTEBOOK TYPING WORKSPACE ==================== */}
      <div className="rounded-2xl bg-[#1a1c22] border border-[#2f3340] shadow-xl overflow-hidden">
        {/* Top Notebook Bar + Linear Progress */}
        <div className="px-5 py-3.5 border-b border-[#2a2d38] bg-[#20222a] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-400/35 text-[#8ab4f8] text-xs font-bold flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" />
              {stageLabel}
            </span>
            <span className="text-xs text-zinc-400">
              Bước {steps.length > 0 ? stepIdx + 1 : 0} / {steps.length}
              {sourceMode === "random_tier" && selectedTier ? ` · Hạng ${selectedTier}` : ""}
            </span>
          </div>

          {/* POS Color Legend */}
          <div className="hidden md:flex items-center gap-1.5 text-[10px]">
            {(["pronoun", "verb", "article", "noun", "adj", "conj"] as const).map((k) => {
              const m = POS_BADGE_META[k];
              return (
                <span
                  key={k}
                  className={`px-1.5 py-0.5 rounded border ${m.bg} ${m.border} ${m.text} font-semibold`}
                >
                  {m.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Smooth Progress Line */}
        <div className="h-1.5 bg-[#141518] w-full">
          <div
            className="h-full bg-gradient-to-r from-[#3b66f5] to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Pack Completed Celebration Banner */}
        {packJustFinished && sourceMode === "random_tier" && (
          <div className="m-5 p-5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <div className="text-sm font-bold text-emerald-300">
                  Xuất sắc! Bạn đã hoàn thành trọn bộ {steps.length} bước gõ hạng {selectedTier}!
                </div>
                <div className="text-xs text-zinc-300 mt-0.5">
                  Độ chính xác {accuracy}% · Tốc độ {wpm} WPM · Đã cộng XP &amp; giữ vững chuỗi Streak.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRollNewRandomPack}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" /> Rút {packSize} câu ngẫu nhiên mới ngay
            </button>
          </div>
        )}

        {/* Center Ruled-Notebook Prompt & Typing Canvas */}
        {loadingPack && sourceMode === "random_tier" ? (
          <div className="p-16 text-center space-y-2">
            <RefreshCw className="w-6 h-6 text-[#8ab4f8] animate-spin mx-auto" />
            <div className="text-sm text-zinc-400">
              Đang rút ngẫu nhiên {packSize} câu &amp; tạo lộ trình 3 bước hạng {selectedTier}...
            </div>
          </div>
        ) : !currentStep ? (
          <div className="p-16 text-center text-sm text-zinc-400">
            Chưa có dữ liệu câu cho lựa chọn này. Hãy bấm &quot;Rút câu ngẫu nhiên mới&quot;.
          </div>
        ) : (
          <div className="p-6 sm:p-10 space-y-7">
            {/* Vietnamese Meaning Prompt */}
            <div className="text-center space-y-2">
              <div className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                {currentStep.stage === "word"
                  ? `Bước 1 · Gõ từ mới sang ${LANG_META[lang].name}`
                  : currentStep.stage === "phrase"
                  ? `Bước 2 · Gõ cụm từ sang ${LANG_META[lang].name}`
                  : `Bước 3 · Gõ câu hoàn chỉnh sang ${LANG_META[lang].name}`}
              </div>
              <h2 className="text-xl sm:text-3xl font-bold text-white leading-snug max-w-3xl mx-auto">
                {currentStep.promptVi}
              </h2>
            </div>

            {/* Word-length Underline Slots */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex flex-wrap items-end justify-center gap-x-3 gap-y-4 min-h-[68px] px-4 py-3 rounded-xl bg-[#14151a] border border-[#2a2d38] cursor-text"
            >
              {targetSlots.map((slot, idx) => {
                const isExact =
                  slot.typed.length > 0 &&
                  normalizeCompare(slot.typed, lang) === normalizeCompare(slot.expected, lang);
                const isWrongNow =
                  status === "wrong" &&
                  normalizeCompare(slot.typed, lang) !== normalizeCompare(slot.expected, lang);
                const minWidthPx = Math.max(
                  lang === "zh" ? 34 : 28,
                  slot.expected.length * (lang === "zh" ? 30 : 14)
                );

                return (
                  <span
                    key={idx}
                    style={{ minWidth: `${minWidthPx}px` }}
                    className={`inline-flex flex-col items-center border-b-2 pb-1 transition-colors ${
                      status === "correct" || isExact
                        ? "border-emerald-400 text-emerald-300"
                        : isWrongNow
                        ? "border-rose-500 text-rose-400"
                        : slot.typed
                        ? "border-[#5b8def] text-white"
                        : "border-zinc-600 text-zinc-500"
                    }`}
                  >
                    <span className="text-xl sm:text-2xl font-bold tracking-wide min-h-[32px]">
                      {slot.typed || "\u00A0"}
                    </span>
                  </span>
                );
              })}
              {currentStep.punctuation && (
                <span className="text-2xl font-bold text-zinc-400 pb-1">
                  {currentStep.punctuation}
                </span>
              )}
            </div>

            {/* Direct Typing Input Box */}
            <div className="max-w-2xl mx-auto">
              <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (status === "wrong") setStatus("idle");
                }}
                placeholder={`Gõ ${LANG_META[lang].name} rồi nhấn Enter...`}
                autoFocus
                className={`w-full px-4 py-3.5 rounded-xl bg-[#121318] border text-center text-lg font-semibold outline-none transition-colors ${
                  status === "correct"
                    ? "border-emerald-500 text-emerald-300"
                    : status === "wrong"
                    ? "border-rose-500 text-rose-300"
                    : "border-[#343846] focus:border-[#5b8def] text-white"
                }`}
              />
              {status === "wrong" && (
                <p className="text-center text-xs text-rose-400 mt-2 font-medium">
                  Chưa khớp ở các từ gạch đỏ phía trên — sửa lại hoặc nhấn{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-200">
                    Alt
                  </kbd>{" "}
                  để xem đáp án phân tích từng từ!
                </p>
              )}
              {status === "correct" && (
                <p className="text-center text-xs text-emerald-400 mt-2 font-semibold flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Chính xác tuyệt đối! Nhấn{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-200">
                    Enter
                  </kbd>{" "}
                  để qua bước tiếp theo.
                </p>
              )}
            </div>

            {/* Color-coded POS + IPA + Grammar Breakdown Card */}
            {showAnswerCard && (
              <div className="max-w-3xl mx-auto p-5 rounded-xl bg-[#20232d] border border-[#3a4054] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8ab4f8]">
                    Phân tích từng từ · Bấm vào từ để nghe phát âm
                  </span>
                  <button
                    type="button"
                    onClick={handlePlayAudio}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#2a344c] hover:bg-[#3b66f5] text-xs font-semibold text-white cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Nghe cả câu
                  </button>
                </div>

                <div className="flex flex-wrap items-end justify-center gap-3 pt-1">
                  {currentStep.tokens.map((tok, i) => {
                    const meta = POS_BADGE_META[tok.pos] || POS_BADGE_META.noun;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => speakText(tok.text, lang)}
                        title={`Nghe phát âm "${tok.text}"`}
                        className={`group flex flex-col items-center px-3 py-2 rounded-xl border ${meta.bg} ${meta.border} hover:scale-[1.03] transition-transform cursor-pointer`}
                      >
                        {tok.phonetic && (
                          <span className="text-[11px] font-mono text-zinc-300 mb-0.5">
                            /{tok.phonetic}/
                          </span>
                        )}
                        <span className="text-lg font-bold text-white flex items-center gap-1">
                          {tok.text}
                          <Volume2 className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                        </span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`text-[10px] font-bold ${meta.text}`}>{meta.label}</span>
                          {tok.meaning && (
                            <span className="text-[11px] text-zinc-400">· {tok.meaning}</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {currentStep.grammarNote && (
                  <div className="p-3 rounded-lg bg-[#161820] border border-[#2b2f3d] text-xs text-zinc-200 flex items-start gap-2">
                    <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300">Ghi chú ngữ pháp:</strong>{" "}
                      {currentStep.grammarNote}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Keyboard Action Bar */}
            <div className="pt-3 border-t border-[#2a2d38] flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                disabled={stepIdx <= 0}
                onClick={() => goStep(stepIdx - 1)}
                title="Bước trước"
                className="p-2.5 rounded-xl bg-[#222530] hover:bg-[#2c303e] disabled:opacity-35 border border-[#323645] text-zinc-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handlePlayAudio}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#222530] hover:bg-[#2c303e] border border-[#323645] text-xs font-semibold text-zinc-100 cursor-pointer"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-[#14151a] border border-[#3d4152] text-[10px] font-mono text-zinc-300">
                  Ctrl
                </kbd>
                <Volume2 className="w-3.5 h-3.5 text-[#8ab4f8]" />
                <span>Phát âm</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAnswerCard((v) => !v)}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#222530] hover:bg-[#2c303e] border border-[#323645] text-xs font-semibold text-zinc-100 cursor-pointer"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-[#14151a] border border-[#3d4152] text-[10px] font-mono text-zinc-300">
                  Alt
                </kbd>
                <Eye className="w-3.5 h-3.5 text-amber-300" />
                <span>{showAnswerCard ? "Ẩn đáp án" : "Hiện đáp án"}</span>
              </button>

              <button
                type="button"
                onClick={handleRetry}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#222530] hover:bg-[#2c303e] border border-[#323645] text-xs font-semibold text-zinc-100 cursor-pointer"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-[#14151a] border border-[#3d4152] text-[10px] font-mono text-zinc-300">
                  Ctrl+Alt
                </kbd>
                <RotateCcw className="w-3.5 h-3.5 text-zinc-300" />
                <span>Làm lại</span>
              </button>

              <button
                type="button"
                onClick={handleSubmitOrContinue}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-xs font-bold text-white cursor-pointer shadow"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-blue-700/80 border border-blue-400/50 text-[10px] font-mono text-white">
                  Enter
                </kbd>
                <CornerDownLeft className="w-3.5 h-3.5" />
                <span>{status === "correct" ? "Tiếp tục" : "Kiểm tra"}</span>
              </button>

              <button
                type="button"
                disabled={stepIdx >= steps.length - 1}
                onClick={() => goStep(stepIdx + 1)}
                title="Bước tiếp"
                className="p-2.5 rounded-xl bg-[#222530] hover:bg-[#2c303e] disabled:opacity-35 border border-[#323645] text-zinc-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
