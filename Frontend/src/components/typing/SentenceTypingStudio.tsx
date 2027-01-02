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
  Database,
  Award,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { recordActiveStudySeconds } from "@/lib/studyTimer";
import { useDVocab } from "@/context/DVocabContext";
import {
  POS_BADGE_META,
  SENTENCE_TYPING_UNITS,
  type TypingStep,
  type TypingUnit,
} from "@/data/sentenceTypingCatalog";
import { LANG_META, type LanguageCode } from "@/lib/types";

const LANGUAGES: LanguageCode[] = ["en", "zh", "ko", "de"];

function normalizeCompare(s: string, lang: LanguageCode): string {
  const cleaned = s
    .trim()
    .replace(/[.,!?;:。！？，、"'""''()（）]/g, "")
    .replace(/\s+/g, " ");
  return lang === "zh" ? cleaned.replace(/\s+/g, "") : cleaned.toLowerCase();
}

export default function SentenceTypingStudio() {
  const { allDecks, selectedLanguage, refreshProgress } = useDVocab();

  const [lang, setLang] = useState<LanguageCode>(selectedLanguage || "en");
  const [sourceMode, setSourceMode] = useState<"curated" | "deck">("curated");
  const [selectedUnitId, setSelectedUnitId] = useState<string>(() => {
    const initLang = selectedLanguage || "en";
    return (SENTENCE_TYPING_UNITS.find((u) => u.languageCode === initLang) || SENTENCE_TYPING_UNITS[0]).id;
  });

  useEffect(() => {
    if (selectedLanguage && selectedLanguage !== lang) {
      setLang(selectedLanguage);
      const first = SENTENCE_TYPING_UNITS.find((u) => u.languageCode === selectedLanguage);
      if (first) setSelectedUnitId(first.id);
    }
  }, [selectedLanguage, lang]);
  const [dynamicSteps, setDynamicSteps] = useState<TypingStep[]>([]);
  const [selectedDeckId, setSelectedDeckId] = useState<string>("");
  const [loadingDynamic, setLoadingDynamic] = useState(false);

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

  const unitsForLang = useMemo(
    () => SENTENCE_TYPING_UNITS.filter((u) => u.languageCode === lang),
    [lang]
  );

  const decksForLang = useMemo(
    () => allDecks.filter((d) => d.languageCode === lang && d.visibility === "Official"),
    [allDecks, lang]
  );

  const activeUnit: TypingUnit | undefined = useMemo(
    () => unitsForLang.find((u) => u.id === selectedUnitId) || unitsForLang[0],
    [unitsForLang, selectedUnitId]
  );

  const steps: TypingStep[] = useMemo(
    () => (sourceMode === "curated" ? activeUnit?.steps || [] : dynamicSteps),
    [sourceMode, activeUnit, dynamicSteps]
  );

  const currentStep = steps[stepIdx] || null;

  // Reset unit when language switches
  useEffect(() => {
    const first = SENTENCE_TYPING_UNITS.find((u) => u.languageCode === lang);
    if (first) setSelectedUnitId(first.id);
    setStepIdx(0);
    setInputValue("");
    setStatus("idle");
    setShowAnswerCard(false);
    setSessionStartMs(Date.now());
    setCharsTyped(0);
  }, [lang]);

  // Load real example sentences from any of the 37 decks (50k words!)
  const loadDeckSentences = useCallback(
    async (deckId: string) => {
      if (!deckId) return;
      setLoadingDynamic(true);
      try {
        const detail = await api.getDeckDetail(deckId, 1, 20);
        const generated: TypingStep[] = [];
        for (const item of detail.items) {
          const ex = item.examples?.[0];
          if (!ex?.sentence || !ex?.translationVi) continue;
          const cleanTarget = ex.sentence.replace(/[.!?。！？]+$/g, "").trim();
          const punct = ex.sentence.match(/[.!?。！？]+$/)?.[0] || ".";
          const words = lang === "zh" ? [item.word] : cleanTarget.split(/\s+/);
          generated.push({
            id: `dyn-${item.id}`,
            stage: "sentence",
            promptVi: ex.translationVi,
            target: cleanTarget,
            punctuation: punct,
            tokens:
              lang === "zh"
                ? [
                    {
                      text: cleanTarget,
                      phonetic: ex.reading || item.phonetic,
                      pos: "noun",
                      meaning: item.meaningVi,
                    },
                  ]
                : words.map((w) => ({
                    text: w,
                    phonetic: w.toLowerCase().includes(item.word.toLowerCase()) ? item.phonetic : "",
                    pos: w.toLowerCase().includes(item.word.toLowerCase()) ? "verb" : "noun",
                    meaning: w.toLowerCase().includes(item.word.toLowerCase()) ? item.meaningVi : "",
                  })),
            grammarNote: `Từ trọng tâm: "${item.word}" (${item.phonetic}) — ${item.meaningVi}`,
          });
          if (generated.length >= 12) break;
        }
        setDynamicSteps(generated);
        setStepIdx(0);
        setInputValue("");
        setStatus("idle");
        setShowAnswerCard(false);
      } finally {
        setLoadingDynamic(false);
      }
    },
    [lang]
  );

  useEffect(() => {
    if (sourceMode === "deck") {
      const targetId = selectedDeckId && decksForLang.some((d) => d.id === selectedDeckId)
        ? selectedDeckId
        : decksForLang[0]?.id;
      if (targetId) {
        setSelectedDeckId(targetId);
        loadDeckSentences(targetId);
      }
    }
  }, [sourceMode, decksForLang, selectedDeckId, loadDeckSentences]);

  // Active timer ticker while practicing
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        recordActiveStudySeconds(5);
      }
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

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
      setTimeout(() => inputRef.current?.focus(), 30);
    },
    [steps.length]
  );

  const handleSubmitOrContinue = useCallback(() => {
    if (!currentStep) return;

    // If already answered correctly, Enter advances to the next step!
    if (status === "correct") {
      if (stepIdx < steps.length - 1) {
        goStep(stepIdx + 1);
      } else {
        // Completed whole unit!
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
        goStep(0);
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
    inputValue,
    totalAttempts,
    correctAttempts,
    sessionStartMs,
    refreshProgress,
  ]);

  // AIOEnglish-exact keyboard shortcuts: Ctrl = Audio, Alt = Answer, Ctrl+Alt = Retry, Enter = Submit/Continue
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
        e.preventDefault();
        handleSubmitOrContinue();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePlayAudio, handleRetry, handleSubmitOrContinue]);

  // Build visual underline preview slots matching AIOEnglish's word-length blanks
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

  const progressPct = steps.length > 0 ? Math.round(((stepIdx + (status === "correct" ? 1 : 0)) / steps.length) * 100) : 0;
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
          <div className="flex items-center gap-2">
            <Keyboard className="w-6 h-6 text-[#7aa2f7]" />
            <h1 className="text-2xl font-bold text-[#7aa2f7]">
              Gõ câu 3 bước — Phản xạ trí nhớ cơ bắp
            </h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Luyện gõ theo lộ trình <strong>Từ mới → Cụm từ → Câu hoàn chỉnh</strong>, sai đâu sửa đó, phân màu từ loại + IPA/Pinyin ngay trên từng từ và điều khiển 100% bằng bàn phím.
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
            Hoàn thành: <strong className="text-amber-300">{completedIds.size}/{steps.length}</strong>
          </div>
        </div>
      </div>

      {/* Active Language Badge (or 4-Language Switcher when unscoped) + Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {selectedLanguage ? (
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#243451] text-[#93b8fa] border border-[#3d5b8c] text-xs font-semibold">
            <FlagIcon code={lang} className="w-4 h-3 rounded-[2px]" />
            <span>{LANG_META[lang].name} · {unitsForLang.length} chủ đề gõ câu</span>
          </div>
        ) : (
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

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-xs">
          <button
            type="button"
            onClick={() => setSourceMode("curated")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
              sourceMode === "curated" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Lộ trình 3 bước chuẩn
          </button>
          <button
            type="button"
            onClick={() => setSourceMode("deck")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
              sourceMode === "deck" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> Luyện từ kho 82.000 từ
          </button>
        </div>
      </div>

      {/* Unit / Deck Selector Strip */}
      {sourceMode === "curated" ? (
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
                }}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#243451]/70 border-[#4f78c8]"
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
      ) : (
        <div className="p-3.5 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-zinc-300 font-medium">
            Chọn bộ từ vựng để tạo bài Gõ câu từ câu ví dụ thật:
          </div>
          <select
            value={selectedDeckId}
            onChange={(e) => {
              setSelectedDeckId(e.target.value);
              loadDeckSentences(e.target.value);
            }}
            className="px-3 py-2 rounded-lg bg-[#141518] border border-[#323542] text-xs text-zinc-100 font-semibold max-w-md"
          >
            {decksForLang.map((d) => (
              <option key={d.id} value={d.id}>
                [{d.levelTag}] {d.title} ({d.wordCount} thẻ)
              </option>
            ))}
          </select>
        </div>
      )}

      {/* MAIN NOTEBOOK TYPING WORKSPACE (AIOEnglish Signature Design!) */}
      <div className="rounded-2xl bg-[#1a1c22] border border-[#2f3340] shadow-xl overflow-hidden">
        {/* Top Notebook Bar + Linear Progress */}
        <div className="px-5 py-3.5 border-b border-[#2a2d38] bg-[#20222a] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-400/35 text-[#8ab4f8] text-xs font-bold">
              {stageLabel}
            </span>
            <span className="text-xs text-zinc-400">
              Câu {steps.length > 0 ? stepIdx + 1 : 0} / {steps.length}
            </span>
          </div>

          {/* POS Color Legend */}
          <div className="hidden md:flex items-center gap-1.5 text-[10px]">
            {(["pronoun", "verb", "article", "noun", "adj", "conj"] as const).map((k) => {
              const m = POS_BADGE_META[k];
              return (
                <span key={k} className={`px-1.5 py-0.5 rounded border ${m.bg} ${m.border} ${m.text} font-semibold`}>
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

        {/* Center Ruled-Notebook Prompt & Typing Canvas */}
        {loadingDynamic ? (
          <div className="p-16 text-center text-sm text-zinc-400">
            Đang tạo bài gõ câu từ bộ từ vựng...
          </div>
        ) : !currentStep ? (
          <div className="p-16 text-center text-sm text-zinc-400">
            Chưa có dữ liệu câu cho lựa chọn này.
          </div>
        ) : (
          <div className="p-6 sm:p-10 space-y-7">
            {/* Vietnamese Meaning Prompt */}
            <div className="text-center space-y-2">
              <div className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                Gõ sang {LANG_META[lang].name}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                {currentStep.promptVi}
              </h2>
            </div>

            {/* Word-length Underline Slots (Exact AIOEnglish Mechanic!) */}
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
                const minWidthPx = Math.max(lang === "zh" ? 34 : 28, slot.expected.length * (lang === "zh" ? 30 : 14));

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
                placeholder={`Gõ câu tiếng ${LANG_META[lang].name.replace("Tiếng ", "")} rồi nhấn Enter...`}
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
                  Chưa khớp ở các từ gạch đỏ phía trên — sửa lại hoặc nhấn <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-200">Alt</kbd> để xem đáp án phân tích từng từ!
                </p>
              )}
              {status === "correct" && (
                <p className="text-center text-xs text-emerald-400 mt-2 font-semibold flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Chính xác tuyệt đối! Nhấn{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-200">Enter</kbd> để qua câu tiếp theo.
                </p>
              )}
            </div>

            {/* FLOATING COLOR-CODED POS + IPA + GRAMMAR BREAKDOWN CARD (Shown on Alt or Correct!) */}
            {showAnswerCard && (
              <div className="max-w-3xl mx-auto p-5 rounded-xl bg-[#20232d] border border-[#3a4054] space-y-4 animate-in fade-in duration-150">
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

                {/* Color-coded Word Pills with IPA/Pinyin directly above */}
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

            {/* AIOEnglish-exact Bottom Keyboard Action Bar */}
            <div className="pt-3 border-t border-[#2a2d38] flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                disabled={stepIdx <= 0}
                onClick={() => goStep(stepIdx - 1)}
                title="Câu trước"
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
                title="Câu tiếp"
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
