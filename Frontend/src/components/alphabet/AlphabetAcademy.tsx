"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Volume2,
  Play,
  Square,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  XCircle,
  Shuffle,
  PenTool,
  Puzzle,
  BookOpen,
  Mic,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  AudioLines,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import HanziStrokeGuide from "@/components/HanziStrokeGuide";
import AlphabetWritingPad from "@/components/alphabet/AlphabetWritingPad";
import AlphabetCombinerLab from "@/components/alphabet/AlphabetCombinerLab";
import { ALPHABET_GUIDES, type AlphabetEntry } from "@/data/alphabet";
import { speakText } from "@/lib/speech";
import { useDVocab } from "@/context/DVocabContext";
import { LANG_META, type LanguageCode } from "@/lib/types";

const LANGUAGES: LanguageCode[] = ["en", "zh", "ko", "de"];
const MASTERED_KEY = "dvocab_alphabet_mastered_v1";

type AcademyTab = "chart" | "writing" | "combiner" | "quiz";
type QuizKind = "listen" | "read";

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results?: { [i: number]: { [j: number]: { transcript?: string } } } }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

const LANG_CARDS: { code: LanguageCode; shortStat: string; subtitle: string }[] = [
  { code: "en", shortStat: "26 chữ A–Z", subtitle: "5 Nguyên âm · 21 Phụ âm · Phonics" },
  { code: "zh", shortStat: "68 mục Pinyin", subtitle: "23 Thanh mẫu · 24 Vận mẫu · 5 Thanh" },
  { code: "ko", shortStat: "40 Hangul + 7 Batchim", subtitle: "19 Phụ âm · 21 Nguyên âm · Ghép khối" },
  { code: "de", shortStat: "30 chữ + 8 Tổ hợp", subtitle: "26 A–Z · Ä, Ö, Ü, ß · Quy tắc đọc" },
];

export default function AlphabetAcademy({ initialLang = "en" }: { initialLang?: LanguageCode }) {
  const { selectedLanguage } = useDVocab();
  const [lang, setLang] = useState<LanguageCode>(initialLang);
  const [tab, setTab] = useState<AcademyTab>("chart");
  const [selectedGroup, setSelectedGroup] = useState<string>("ALL");
  const [selectedId, setSelectedId] = useState<string>(ALPHABET_GUIDES[initialLang].entries[0].id);

  // Auto-play state
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [autoSpeed, setAutoSpeed] = useState<number>(0.82);
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Persisted mastered letters
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  // Mic practice state
  const [recording, setRecording] = useState(false);
  const [micTranscript, setMicTranscript] = useState("");
  const [micHit, setMicHit] = useState<boolean | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  // Dedicated 2-mode Quiz state
  const [quizKind, setQuizKind] = useState<QuizKind>("listen");
  const [quizTarget, setQuizTarget] = useState<AlphabetEntry | null>(null);
  const [quizOptions, setQuizOptions] = useState<AlphabetEntry[]>([]);
  const [quizPickedId, setQuizPickedId] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MASTERED_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) setMasteredIds(arr);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, []);

  const guide = ALPHABET_GUIDES[lang];

  const groups = useMemo(() => {
    const map = new Map<string, AlphabetEntry[]>();
    for (const entry of guide.entries) {
      if (!map.has(entry.group)) map.set(entry.group, []);
      map.get(entry.group)!.push(entry);
    }
    return Array.from(map.entries());
  }, [guide]);

  const visibleEntries = useMemo(() => {
    if (selectedGroup === "ALL") return guide.entries;
    return guide.entries.filter((e) => e.group === selectedGroup);
  }, [guide, selectedGroup]);

  const activeEntry = useMemo(
    () => guide.entries.find((e) => e.id === selectedId) || visibleEntries[0] || guide.entries[0],
    [guide, selectedId, visibleEntries]
  );

  const activeVisibleIdx = useMemo(
    () => visibleEntries.findIndex((e) => e.id === activeEntry.id),
    [visibleEntries, activeEntry]
  );

  const masteredInLang = useMemo(
    () => guide.entries.filter((e) => masteredIds.includes(e.id)).length,
    [guide, masteredIds]
  );
  const progressPct = Math.round((masteredInLang / Math.max(1, guide.entries.length)) * 100);

  function saveMastered(next: string[]) {
    setMasteredIds(next);
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function toggleMastered(id: string) {
    if (masteredIds.includes(id)) {
      saveMastered(masteredIds.filter((x) => x !== id));
    } else {
      saveMastered([...masteredIds, id]);
    }
  }

  function markMastered(id: string) {
    if (!masteredIds.includes(id)) {
      saveMastered([...masteredIds, id]);
    }
  }

  function stopAutoPlay() {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    setAutoPlaying(false);
  }

  function switchLanguage(code: LanguageCode) {
    stopAutoPlay();
    setLang(code);
    setSelectedGroup("ALL");
    setSelectedId(ALPHABET_GUIDES[code].entries[0].id);
    setMicTranscript("");
    setMicHit(null);
    setMicError(null);
    setQuizTarget(null);
    setQuizPickedId(null);
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (visibleEntries.length === 0) return;
    setAutoPlaying(true);

    let idx = Math.max(0, activeVisibleIdx);
    const step = () => {
      if (idx >= visibleEntries.length) {
        setAutoPlaying(false);
        return;
      }
      const item = visibleEntries[idx];
      setSelectedId(item.id);
      speakText(item.speakLetter, lang, autoSpeed);
      idx += 1;
      autoTimerRef.current = setTimeout(step, 1300);
    };
    step();
  }

  function stepEntry(delta: number) {
    stopAutoPlay();
    const nextIdx = activeVisibleIdx + delta;
    if (nextIdx >= 0 && nextIdx < visibleEntries.length) {
      const nextItem = visibleEntries[nextIdx];
      setSelectedId(nextItem.id);
      setMicTranscript("");
      setMicHit(null);
      setMicError(null);
      speakText(nextItem.speakLetter, lang, 0.85);
    }
  }

  function testMicSampleWord(targetWord: string) {
    setMicError(null);
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setMicError("Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome/Edge để luyện Mic.");
      return;
    }
    const rec = new SR();
    rec.lang = LANG_META[lang].bcp47;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setRecording(true);
    setMicTranscript("");
    setMicHit(null);

    rec.onresult = (ev) => {
      const tr = (ev.results?.[0]?.[0]?.transcript || "").trim();
      setMicTranscript(tr);
      const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff가-힣äöüß]/g, "");
      const ok = norm(tr).includes(norm(targetWord)) || norm(targetWord).includes(norm(tr));
      setMicHit(ok && norm(tr).length > 0);
      if (ok) markMastered(activeEntry.id);
      setRecording(false);
    };
    rec.onerror = () => {
      setMicError("Không thu được âm thanh. Vui lòng kiểm tra quyền Micro.");
      setRecording(false);
    };
    rec.onend = () => setRecording(false);
    rec.start();
  }

  function startQuizRound(kind: QuizKind = quizKind, pool: AlphabetEntry[] = visibleEntries) {
    const src = pool.length >= 4 ? pool : guide.entries;
    const target = src[Math.floor(Math.random() * src.length)];
    const distractors = src
      .filter((e) => e.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    setQuizKind(kind);
    setQuizTarget(target);
    setQuizOptions(options);
    setQuizPickedId(null);
    if (kind === "listen") {
      speakText(target.speakLetter, lang, 0.8);
    }
  }

  function handleQuizPick(opt: AlphabetEntry) {
    if (!quizTarget || quizPickedId) return;
    setQuizPickedId(opt.id);
    setQuizTotal((t) => t + 1);
    if (opt.id === quizTarget.id) {
      setQuizCorrect((c) => c + 1);
      setQuizStreak((s) => s + 1);
      markMastered(quizTarget.id);
    } else {
      setQuizStreak(0);
    }
  }

  // Ensure quiz initializes when opening Quiz tab
  useEffect(() => {
    if (tab === "quiz" && !quizTarget) {
      startQuizRound(quizKind, visibleEntries);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, lang]);

  return (
    <div className="space-y-6">
      {/* Top Hero Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#243451] border border-[#3d5b8c] text-xs font-bold text-[#93b8fa]">
            <GraduationCap className="w-4 h-4" />
            <span>Bước 1 · Nền tảng Nhập môn bắt buộc trước khi học từ vựng</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#7aa2f7]">
            {selectedLanguage
              ? `Bảng chữ cái & Nhập môn ${LANG_META[lang].name}`
              : "Bảng chữ cái & Hệ thống chữ viết 4 Ngôn ngữ"}
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Học chuẩn từ con số 0: nghe từng chữ cái chậm rãi, xem khẩu hình miệng, tập viết trực tiếp trên bảng kẻ ô, ghép vần/khối âm tiết thực tế và kiểm tra phản xạ nhận diện mặt chữ.
          </p>
        </div>

        {/* Mastery Progress Card */}
        <div className="p-4 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] min-w-[250px] space-y-2">
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="text-zinc-400 font-semibold">Đã thuộc ({LANG_META[lang].name})</span>
            <span className="font-extrabold text-[#8ab4f8]">
              {masteredInLang}/{guide.entries.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#2a2c34] overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <Link
            href="/pronunciation"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#8ab4f8] hover:underline pt-0.5"
          >
            <AudioLines className="w-3.5 h-3.5" /> Đã thuộc bảng chữ? Sang Luyện Âm vị chuyên sâu →
          </Link>
        </div>
      </div>

      {/* 4 Language Foundation Selector Cards (only shown when no workspace language is locked) */}
      {!selectedLanguage && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LANG_CARDS.map((card) => {
            const active = lang === card.code;
            const total = ALPHABET_GUIDES[card.code].entries.length;
            const done = ALPHABET_GUIDES[card.code].entries.filter((e) =>
              masteredIds.includes(e.id)
            ).length;
            return (
              <button
                key={card.code}
                type="button"
                onClick={() => switchLanguage(card.code)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
                  active
                    ? "bg-[#243451] border-[#4b7bec] shadow-md"
                    : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FlagIcon code={card.code} className="w-7 h-5 rounded-[3px] shrink-0" />
                    <span className="font-bold text-white text-sm truncate">
                      {LANG_META[card.code].name}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-[#3b66f5]/20 text-[#93b8fa] text-[10px] font-bold shrink-0">
                    {done}/{total}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#8ab4f8]">{card.shortStat}</div>
                <div className="text-[11px] text-zinc-400 leading-snug">{card.subtitle}</div>
              </button>
            );
          })}
        </div>
      )}

      {/* 4 Deep Learning Mode Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#1a1c22] border border-[#2f3340]">
        {(
          [
            { id: "chart", icon: BookOpen, label: "1. Bảng chữ cái", sub: `${guide.entries.length} chữ · Nghe & Khẩu hình` },
            { id: "writing", icon: PenTool, label: "2. Tập viết tay", sub: "Bảng kẻ ô ly · Tô nét mẫu" },
            { id: "combiner", icon: Puzzle, label: "3. Ghép âm & Quy tắc", sub: lang === "ko" ? "Ghép Hangul 140 âm" : lang === "zh" ? "4 Thanh điệu & 8 Nét" : lang === "en" ? "Magic-E & Digraphs" : "6 Quy tắc đọc Đức" },
            { id: "quiz", icon: Sparkles, label: "4. Kiểm tra phản xạ", sub: "Nghe chọn chữ · Đọc mặt chữ" },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          const isAct = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                stopAutoPlay();
                setTab(t.id);
              }}
              className={`flex items-center gap-2.5 p-3 rounded-xl text-left cursor-pointer ${
                isAct
                  ? "bg-[#3b66f5] text-white shadow"
                  : "text-zinc-300 hover:bg-[#222530]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold leading-tight truncate">{t.label}</div>
                <div className={`text-[10px] truncate mt-0.5 ${isAct ? "text-blue-100" : "text-zinc-400"}`}>
                  {t.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Content Container */}
      <div className="rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-5 sm:p-6 space-y-5">
        {/* ==================== TAB 1: MASTER INTERACTIVE CHART ==================== */}
        {tab === "chart" && (
          <div className="space-y-5">
            {/* Guide Banner + Auto-play controls */}
            <div className="p-4 rounded-xl bg-[#14161c] border border-[#2a2d38] flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1 max-w-2xl">
                <h2 className="text-base font-bold text-white">{guide.titleVi}</h2>
                <p className="text-xs text-zinc-400 leading-relaxed">{guide.subtitleVi}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={autoSpeed}
                  onChange={(e) => setAutoSpeed(Number(e.target.value))}
                  className="px-2.5 py-2 rounded-xl bg-[#1c1f29] border border-[#323646] text-xs font-semibold text-zinc-200 cursor-pointer outline-none"
                >
                  <option value={0.65}>Tốc độ chậm 0.65x</option>
                  <option value={0.82}>Tốc độ chuẩn 0.82x</option>
                  <option value={1.0}>Tốc độ nhanh 1.0x</option>
                </select>
                {autoPlaying ? (
                  <button
                    type="button"
                    onClick={stopAutoPlay}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" /> Dừng đọc tự động
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={startAutoPlay}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Đọc lần lượt cả nhóm
                  </button>
                )}
              </div>
            </div>

            {/* Group Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  stopAutoPlay();
                  setSelectedGroup("ALL");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  selectedGroup === "ALL"
                    ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                    : "bg-[#14161c] text-zinc-300 border-[#2b2e3a] hover:border-[#4b6cb7]"
                }`}
              >
                Tất cả ({guide.entries.length})
              </button>
              {groups.map(([groupName, items]) => (
                <button
                  key={groupName}
                  type="button"
                  onClick={() => {
                    stopAutoPlay();
                    setSelectedGroup(groupName);
                    if (items[0]) setSelectedId(items[0].id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    selectedGroup === groupName
                      ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                      : "bg-[#14161c] text-zinc-300 border-[#2b2e3a] hover:border-[#4b6cb7]"
                  }`}
                >
                  {groupName} ({items.length})
                </button>
              ))}
            </div>

            {/* Split Grid + Detailed Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 space-y-4">
                {(selectedGroup === "ALL" ? groups : groups.filter(([g]) => g === selectedGroup)).map(
                  ([groupName, items]) => (
                    <div key={groupName} className="space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        {groupName}
                      </div>
                      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-2">
                        {items.map((item) => {
                          const isAct = item.id === activeEntry.id;
                          const isDone = masteredIds.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                stopAutoPlay();
                                setSelectedId(item.id);
                                setMicTranscript("");
                                setMicHit(null);
                                speakText(item.speakLetter, lang, 0.85);
                              }}
                              className={`relative p-2.5 rounded-xl border text-center cursor-pointer ${
                                isAct
                                  ? "bg-[#3b66f5] border-[#6b90ff] text-white shadow-md scale-[1.03]"
                                  : isDone
                                    ? "bg-emerald-500/10 border-emerald-500/40 text-zinc-100 hover:border-emerald-400"
                                    : "bg-[#14161c] border-[#2a2d38] text-zinc-100 hover:border-[#4b6cb7] hover:bg-[#1c1f29]"
                              }`}
                            >
                              {isDone && (
                                <CheckCircle2
                                  className={`w-3 h-3 absolute top-1 right-1 ${
                                    isAct ? "text-white" : "text-emerald-400"
                                  }`}
                                />
                              )}
                              <div className="text-base sm:text-lg font-extrabold leading-tight">
                                {item.symbol}
                              </div>
                              <div
                                className={`text-[10px] mt-0.5 truncate ${
                                  isAct ? "text-blue-100" : "text-zinc-400"
                                }`}
                              >
                                {item.sampleWord}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* Right Sticky Inspector */}
              <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
                <div className="p-5 rounded-2xl bg-[#14161c] border border-[#2a2d38] space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-[11px] font-bold">
                        {activeEntry.group}
                      </span>
                      <div className="text-4xl font-extrabold text-white mt-2 tracking-tight">
                        {activeEntry.symbol}
                      </div>
                      <div className="text-sm font-semibold text-[#8ab4f8] mt-1">
                        {activeEntry.name} · <span className="font-mono">{activeEntry.phonetic}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(activeEntry.speakLetter, lang, 0.85)}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" /> Nghe chữ
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(activeEntry.speakLetter, lang, 0.65)}
                        className="px-3 py-1.5 rounded-lg bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-[11px] font-semibold text-zinc-200 cursor-pointer"
                      >
                        Chậm 0.65x
                      </button>
                    </div>
                  </div>

                  {/* Mouth Position Tip */}
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-100 leading-relaxed">
                    <strong className="text-amber-300">Khẩu hình &amp; mẹo phát âm:</strong>{" "}
                    {activeEntry.pronunciationTipVi}
                  </div>

                  {/* Sample Word + Mic Test */}
                  <div className="p-4 rounded-xl bg-[#1c1f29] border border-[#323646] space-y-3">
                    <button
                      type="button"
                      onClick={() => speakText(activeEntry.sampleWord, lang, 0.88)}
                      className="w-full text-left cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold text-emerald-400">
                        <span>Từ ví dụ nhập môn (bấm để nghe)</span>
                        <Volume2 className="w-4 h-4" />
                      </div>
                      <div className="text-2xl font-bold text-white mt-1">{activeEntry.sampleWord}</div>
                      <div className="text-xs font-mono text-[#8ab4f8] mt-0.5">{activeEntry.samplePhonetic}</div>
                      <div className="text-xs text-zinc-400 mt-0.5">{activeEntry.sampleMeaningVi}</div>
                    </button>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#2a2d38]">
                      <button
                        type="button"
                        disabled={recording}
                        onClick={() => testMicSampleWord(activeEntry.sampleWord)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer ${
                          recording ? "bg-rose-600 animate-pulse" : "bg-emerald-600 hover:bg-emerald-500"
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5" />
                        {recording ? "Đang nghe..." : "Đọc thử từ mẫu"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setTab("writing")}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white border border-[#3d5b8c] text-xs font-bold cursor-pointer"
                      >
                        <PenTool className="w-3.5 h-3.5" /> Tập viết chữ này
                      </button>
                    </div>

                    {micError && <div className="text-xs text-rose-400">{micError}</div>}
                    {micHit !== null && (
                      <div
                        className={`p-2.5 rounded-lg border text-xs flex items-center gap-2 ${
                          micHit
                            ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200"
                            : "bg-amber-500/15 border-amber-500/40 text-amber-200"
                        }`}
                      >
                        {micHit ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-amber-400 shrink-0" />
                        )}
                        <span>
                          Bạn đọc: <strong>&quot;{micTranscript}&quot;</strong>{" "}
                          {micHit ? "— Chuẩn xác! Đã đánh dấu thuộc." : "— Hãy nghe lại và thử thêm lần nữa."}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Prev / Mark Mastered / Next */}
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={activeVisibleIdx <= 0}
                      onClick={() => stepEntry(-1)}
                      className="flex items-center gap-1 px-3 py-2 rounded-xl bg-[#222530] hover:bg-[#2d3140] disabled:opacity-40 border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" /> Trước
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleMastered(activeEntry.id)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        masteredIds.includes(activeEntry.id)
                          ? "bg-emerald-600 border-emerald-500 text-white"
                          : "bg-[#1c1f29] hover:bg-[#243451] border-[#323646] text-zinc-200"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {masteredIds.includes(activeEntry.id) ? "Đã thuộc chữ này" : "Đánh dấu đã thuộc"}
                    </button>

                    <button
                      type="button"
                      disabled={activeVisibleIdx < 0 || activeVisibleIdx >= visibleEntries.length - 1}
                      onClick={() => stepEntry(1)}
                      className="flex items-center gap-1 px-3 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-40 text-white text-xs font-bold cursor-pointer disabled:cursor-default"
                    >
                      Tiếp <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Starter Tips */}
                  <div className="p-3.5 rounded-xl bg-[#1c1f29] border border-[#2a2d38] space-y-2">
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Quy tắc nền tảng {LANG_META[lang].name}
                    </div>
                    <ul className="space-y-1.5 text-[11px] text-zinc-300 leading-relaxed list-disc pl-4">
                      {guide.starterTipsVi.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: INTERACTIVE WRITING PAD ==================== */}
        {tab === "writing" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Compact Letter Picker Strip */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-bold text-zinc-300">
                Chọn chữ cái để tập viết ({visibleEntries.length} mục):
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-7 lg:grid-cols-6 gap-1.5 max-h-[460px] overflow-y-auto pr-1">
                {visibleEntries.map((item) => {
                  const isAct = item.id === activeEntry.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        speakText(item.speakLetter, lang, 0.85);
                      }}
                      className={`p-2 rounded-xl border text-center cursor-pointer ${
                        isAct
                          ? "bg-[#3b66f5] border-[#6b90ff] text-white font-extrabold shadow"
                          : "bg-[#14161c] border-[#2a2d38] text-zinc-200 hover:border-[#4b6cb7]"
                      }`}
                    >
                      <div className="text-sm font-bold leading-tight">{item.symbol}</div>
                    </button>
                  );
                })}
              </div>

              {/* For Chinese: Show Animated Hanzi Stroke Guide for the sample character! */}
              {lang === "zh" && (
                <div className="p-4 rounded-xl bg-[#14161c] border border-[#2a2d38] space-y-2">
                  <div className="text-xs font-bold text-amber-300">
                    Thứ tự nét viết chữ Hán mẫu: {activeEntry.sampleWord} ({activeEntry.samplePhonetic})
                  </div>
                  <HanziStrokeGuide word={activeEntry.sampleWord} />
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <AlphabetWritingPad
                lang={lang}
                entry={activeEntry}
                onPrev={() => stepEntry(-1)}
                onNext={() => stepEntry(1)}
                hasPrev={activeVisibleIdx > 0}
                hasNext={activeVisibleIdx >= 0 && activeVisibleIdx < visibleEntries.length - 1}
              />
            </div>
          </div>
        )}

        {/* ==================== TAB 3: SYLLABLE & COMBINATION LAB ==================== */}
        {tab === "combiner" && <AlphabetCombinerLab lang={lang} />}

        {/* ==================== TAB 4: 2-MODE REFLEX QUIZ ==================== */}
        {tab === "quiz" && quizTarget && (
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#14161c] border border-[#2a2d38]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startQuizRound("listen", visibleEntries)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    quizKind === "listen"
                      ? "bg-[#3b66f5] text-white"
                      : "bg-[#1c1f29] text-zinc-300 border border-[#2e313e]"
                  }`}
                >
                  🎧 Nghe âm → Chọn chữ
                </button>
                <button
                  type="button"
                  onClick={() => startQuizRound("read", visibleEntries)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    quizKind === "read"
                      ? "bg-[#3b66f5] text-white"
                      : "bg-[#1c1f29] text-zinc-300 border border-[#2e313e]"
                  }`}
                >
                  👀 Nhìn chữ → Chọn cách đọc
                </button>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold">
                <span className="text-emerald-400">
                  Đúng: {quizCorrect}/{quizTotal}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300">
                  Chuỗi đúng: {quizStreak}
                </span>
              </div>
            </div>

            {/* Prompt Box */}
            <div className="p-6 rounded-2xl bg-[#14161c] border border-[#3d5b8c] text-center space-y-4">
              {quizKind === "listen" ? (
                <>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#8ab4f8]">
                    Nghe âm thanh và chọn đúng ký tự tương ứng
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => speakText(quizTarget.speakLetter, lang, 0.8)}
                      className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-bold cursor-pointer shadow"
                    >
                      <Volume2 className="w-5 h-5" /> Nghe phát âm
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(quizTarget.sampleWord, lang, 0.82)}
                      className="px-4 py-3 rounded-xl bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
                    >
                      Gợi ý từ mẫu ({quizTarget.sampleMeaningVi})
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#8ab4f8]">
                    Ký tự dưới đây đọc / phát âm như thế nào?
                  </div>
                  <div className="text-6xl font-extrabold text-white py-2">{quizTarget.symbol}</div>
                  <div className="text-xs text-zinc-400">Nhóm: {quizTarget.group}</div>
                </>
              )}
            </div>

            {/* 4 Options */}
            <div className="grid grid-cols-2 gap-3">
              {quizOptions.map((opt) => {
                const isCorrect = opt.id === quizTarget.id;
                const isPicked = opt.id === quizPickedId;
                let cls = "bg-[#14161c] border-[#2e313e] hover:border-[#5b8def] text-white";
                if (quizPickedId) {
                  if (isCorrect) cls = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                  else if (isPicked) cls = "bg-rose-500/20 border-rose-500 text-rose-200";
                  else cls = "bg-[#14161c]/60 border-[#2a2d38] text-zinc-500";
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={!!quizPickedId}
                    onClick={() => handleQuizPick(opt)}
                    className={`p-4 rounded-xl border text-center cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {quizKind === "listen" ? (
                      <>
                        <div className="text-3xl font-extrabold">{opt.symbol}</div>
                        <div className="text-xs opacity-80 mt-1">{opt.name}</div>
                      </>
                    ) : (
                      <>
                        <div className="text-base font-extrabold font-mono">{opt.phonetic}</div>
                        <div className="text-xs opacity-80 mt-1">
                          {opt.name} · VD: {opt.sampleWord}
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation & Next */}
            {quizPickedId && (
              <div className="p-4 rounded-xl bg-[#14161c] border border-[#2a2d38] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs">
                  {quizPickedId === quizTarget.id ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-0.5">
                    <div className="font-bold text-white">
                      Đáp án đúng: {quizTarget.symbol} — {quizTarget.name} ({quizTarget.phonetic})
                    </div>
                    <div className="text-zinc-400">
                      {quizTarget.pronunciationTipVi} (VD: {quizTarget.sampleWord} — {quizTarget.sampleMeaningVi})
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startQuizRound(quizKind, visibleEntries)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  <Shuffle className="w-3.5 h-3.5" /> Câu tiếp theo
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
