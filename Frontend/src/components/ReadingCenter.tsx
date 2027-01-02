"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Volume2,
  Square,
  CheckCircle2,
  Sparkles,
  Languages,
  Eye,
  EyeOff,
  Clock,
  RotateCcw,
  ArrowRight,
  Bookmark,
  FileText,
  Type,
  Search,
  Shuffle,
  RefreshCw,
  Library,
} from "lucide-react";
import { api } from "@/lib/api";
import { speakText, stopSpeaking } from "@/lib/speech";
import { recordMistake } from "@/lib/mistakes";
import FlagIcon from "@/components/FlagIcon";
import {
  type LanguageCode,
  type ReadingGlossaryEntryDto,
  type ReadingPassageDto,
  type ReadingRandomPackDto,
  type ReadingTierDto,
} from "@/lib/types";

const READING_SEEN_KEY = "dvocab_reading_seen_v1";
const RANDOM_BATCH_SIZES = [3, 6, 9] as const;
type ReadingTab = "random_bank" | "curated";

function loadReadingSeenMap(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(READING_SEEN_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveReadingSeenMap(map: Record<string, string[]>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(READING_SEEN_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

interface Props {
  activeLanguage: LanguageCode | "all";
  onStreakUpdated: () => void;
}

const LANGUAGES: {
  code: LanguageCode;
  name: string;
  system: string;
  levels: { tag: string; label: string }[];
}[] = [
  {
    code: "en",
    name: "Tiếng Anh",
    system: "Cambridge CEFR · A1 → C2",
    levels: [
      { tag: "A1", label: "Sơ nhập" },
      { tag: "A2", label: "Sơ cấp" },
      { tag: "B1", label: "Trung cấp" },
      { tag: "B2", label: "IELTS 6.5" },
      { tag: "C1", label: "IELTS 8.0" },
      { tag: "C2", label: "Bậc thầy" },
    ],
  },
  {
    code: "zh",
    name: "Tiếng Trung",
    system: "Chuẩn HSK 1 → 6",
    levels: [
      { tag: "HSK 1", label: "Nhập môn" },
      { tag: "HSK 2", label: "Sơ cấp" },
      { tag: "HSK 3", label: "Trung cấp I" },
      { tag: "HSK 4", label: "Trung cấp II" },
      { tag: "HSK 5", label: "Cao cấp I" },
      { tag: "HSK 6", label: "Bậc thầy" },
    ],
  },
  {
    code: "ko",
    name: "Tiếng Hàn",
    system: "Chuẩn TOPIK 1 → 6",
    levels: [
      { tag: "TOPIK 1", label: "Sơ cấp I" },
      { tag: "TOPIK 2", label: "Sơ cấp II" },
      { tag: "TOPIK 3", label: "Trung cấp I" },
      { tag: "TOPIK 4", label: "Trung cấp II" },
      { tag: "TOPIK 5", label: "Cao cấp I" },
      { tag: "TOPIK 6", label: "Bậc thầy" },
    ],
  },
  {
    code: "de",
    name: "Tiếng Đức",
    system: "Goethe A1 → C2",
    levels: [
      { tag: "A1", label: "Start Deutsch" },
      { tag: "A2", label: "Sơ cấp" },
      { tag: "B1", label: "Trung cấp" },
      { tag: "B2", label: "Công sở" },
      { tag: "C1", label: "TestDaF" },
      { tag: "C2", label: "Bản xứ GDS" },
    ],
  },
];

const OPTION_LETTERS = ["A", "B", "C", "D"];

export default function ReadingCenter({ activeLanguage, onStreakUpdated }: Props) {
  const [allPassages, setAllPassages] = useState<ReadingPassageDto[]>([]);
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(
    activeLanguage === "all" ? "en" : activeLanguage
  );
  const [readingTab, setReadingTab] = useState<ReadingTab>("random_bank");

  // Dynamic 300+/tier Random Bank state
  const [tiers, setTiers] = useState<ReadingTierDto[]>([]);
  const [loadingTiers, setLoadingTiers] = useState(true);
  const [selectedRandomTier, setSelectedRandomTier] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [batchSize, setBatchSize] = useState<number>(6);
  const [randomPack, setRandomPack] = useState<ReadingRandomPackDto | null>(null);
  const [loadingPack, setLoadingPack] = useState(false);
  const [seenMap, setSeenMap] = useState<Record<string, string[]>>({});
  const packSeqRef = useRef(0);

  // Curated 30/lang mode state
  const [selectedLevel, setSelectedLevel] = useState<string>(
    activeLanguage === "zh" ? "HSK 1" : activeLanguage === "ko" ? "TOPIK 1" : "A1"
  );
  const [selectedPassageId, setSelectedPassageId] = useState<string | null>(null);
  const [topicQuery, setTopicQuery] = useState("");
  const [selectedGlossary, setSelectedGlossary] = useState<ReadingGlossaryEntryDto | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showPhonetic, setShowPhonetic] = useState(true);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completedIds, setCompletedIds] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{
    correctCount: number;
    totalQuestions: number;
    scorePercent: number;
    xpAwarded: number;
  } | null>(null);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsedSec, setElapsedSec] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSeenMap(loadReadingSeenMap());
  }, []);

  useEffect(() => {
    if (activeLanguage !== "all") {
      setSelectedLang(activeLanguage);
      const langMeta = LANGUAGES.find((l) => l.code === activeLanguage);
      if (langMeta) setSelectedLevel(langMeta.levels[0].tag);
    }
  }, [activeLanguage]);

  useEffect(() => {
    setLoading(true);
    api
      .getReadingPassages("all")
      .then((data) => {
        setAllPassages(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const fetchRandomReadingPack = useCallback(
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
      try {
        const key = `${targetLang}:${targetLevel}`;
        const excludeIds = currentSeen[key] || [];
        const pack = await api.getRandomReadingPack({
          language: targetLang,
          level: targetLevel,
          count: size,
          topic,
          excludeIds,
        });
        if (seq !== packSeqRef.current) return;
        setRandomPack(pack);
        setSelectedPassageId(pack.passages[0]?.id ?? null);

        const nextIds = Array.from(
          new Set([...excludeIds, ...pack.passages.map((p) => p.id)])
        );
        const trimmedIds =
          nextIds.length >= Math.max(pack.totalPoolCount - size, size)
            ? pack.passages.map((p) => p.id)
            : nextIds;
        const updatedMap = { ...currentSeen, [key]: trimmedIds };
        setSeenMap(updatedMap);
        saveReadingSeenMap(updatedMap);
      } catch {
        // fallback cleanly
      } finally {
        if (seq === packSeqRef.current) setLoadingPack(false);
      }
    },
    []
  );

  // Load 300+/tier bank whenever selected language changes
  useEffect(() => {
    let cancelled = false;
    setLoadingTiers(true);
    setSelectedTopic("all");
    api
      .getReadingTiers(selectedLang)
      .then((list) => {
        if (cancelled) return;
        setTiers(list);
        const firstLevel = list[0]?.levelTag || "";
        setSelectedRandomTier(firstLevel);
        if (firstLevel) {
          void fetchRandomReadingPack(selectedLang, firstLevel, batchSize, "all", loadReadingSeenMap());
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
  }, [selectedLang]);

  const langConfig = useMemo(
    () => LANGUAGES.find((l) => l.code === selectedLang) || LANGUAGES[0],
    [selectedLang]
  );

  const activeTierObj = useMemo(
    () => tiers.find((t) => t.levelTag === selectedRandomTier) || tiers[0] || null,
    [tiers, selectedRandomTier]
  );

  const totalRandomPoolPassages = useMemo(
    () => tiers.reduce((s, t) => s + t.totalReadingPoolCount, 0),
    [tiers]
  );
  const totalRandomPoolQuestions = useMemo(
    () => tiers.reduce((s, t) => s + t.totalQuestionsPoolCount, 0),
    [tiers]
  );

  const langPassages = useMemo(
    () => allPassages.filter((p) => p.languageCode === selectedLang),
    [allPassages, selectedLang]
  );

  const curatedLevelPassages = useMemo(() => {
    const q = topicQuery.trim().toLowerCase();
    if (q) {
      return langPassages.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q) ||
          p.levelTag.toLowerCase().includes(q)
      );
    }
    return langPassages.filter((p) => p.levelTag === selectedLevel);
  }, [langPassages, selectedLevel, topicQuery]);

  const levelPassages = useMemo(() => {
    if (readingTab === "random_bank") {
      return randomPack?.passages || [];
    }
    return curatedLevelPassages;
  }, [readingTab, randomPack, curatedLevelPassages]);

  const selected = useMemo(() => {
    if (selectedPassageId) {
      const exact = levelPassages.find((p) => p.id === selectedPassageId);
      if (exact) return exact;
    }
    return levelPassages[0] || (readingTab === "curated" ? langPassages[0] : null) || null;
  }, [levelPassages, langPassages, selectedPassageId, readingTab]);

  // Reset quiz & timer whenever the active passage changes
  useEffect(() => {
    setAnswers({});
    setResult(null);
    setSelectedGlossary(null);
    setShowTranslation(false);
    setStartTime(Date.now());
    setElapsedSec(0);
    stopAudio();
  }, [selected?.id]);

  // Live reading elapsed timer
  useEffect(() => {
    if (!selected || result) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [selected, result, startTime]);

  function stopAudio() {
    stopSpeaking();
    setIsSpeaking(false);
  }

  function handleReadAloud() {
    if (!selected) return;
    if (isSpeaking) {
      stopAudio();
      return;
    }
    setIsSpeaking(true);
    speakText(selected.contentText, selected.languageCode, speechRate);
    // Reset button cleanly if browser speech finishes
    window.setTimeout(() => {
      if (typeof window !== "undefined" && !window.speechSynthesis?.speaking) {
        setIsSpeaking(false);
      }
    }, 3000);
  }

  function switchLanguage(code: LanguageCode) {
    stopAudio();
    setSelectedLang(code);
    setTopicQuery("");
    setSelectedPassageId(null);
    const meta = LANGUAGES.find((l) => l.code === code);
    if (meta) setSelectedLevel(meta.levels[0].tag);
  }

  function switchLevel(tag: string) {
    stopAudio();
    setTopicQuery("");
    setSelectedLevel(tag);
    setSelectedPassageId(null);
  }

  function handleSelectRandomTier(levelTag: string) {
    stopAudio();
    setSelectedRandomTier(levelTag);
    setSelectedTopic("all");
    void fetchRandomReadingPack(selectedLang, levelTag, batchSize, "all", seenMap);
  }

  function handleSelectTopic(topic: string) {
    stopAudio();
    setSelectedTopic(topic);
    if (selectedRandomTier) {
      void fetchRandomReadingPack(selectedLang, selectedRandomTier, batchSize, topic, seenMap);
    }
  }

  function handleChangeBatchSize(sz: number) {
    stopAudio();
    setBatchSize(sz);
    if (selectedRandomTier) {
      void fetchRandomReadingPack(selectedLang, selectedRandomTier, sz, selectedTopic, seenMap);
    }
  }

  function handleRollNewRandomBatch() {
    stopAudio();
    if (!selectedRandomTier) return;
    void fetchRandomReadingPack(selectedLang, selectedRandomTier, batchSize, selectedTopic, seenMap);
  }

  function handleResetSeenForTier() {
    if (!selectedRandomTier) return;
    const key = `${selectedLang}:${selectedRandomTier}`;
    const next = { ...seenMap, [key]: [] };
    setSeenMap(next);
    saveReadingSeenMap(next);
    void fetchRandomReadingPack(selectedLang, selectedRandomTier, batchSize, selectedTopic, next);
  }

  function handlePickRandomCurated() {
    if (curatedLevelPassages.length === 0) return;
    const others = curatedLevelPassages.filter((p) => p.id !== selected?.id);
    const pool = others.length > 0 ? others : curatedLevelPassages;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedPassageId(pick.id);
  }

  function goToNextLesson() {
    if (!selected) return;
    const curIdx = levelPassages.findIndex((p) => p.id === selected.id);
    if (curIdx >= 0 && curIdx < levelPassages.length - 1) {
      setSelectedPassageId(levelPassages[curIdx + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (readingTab === "random_bank") {
      handleRollNewRandomBatch();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const lvIdx = langConfig.levels.findIndex((lv) => lv.tag === selectedLevel);
    if (lvIdx >= 0 && lvIdx < langConfig.levels.length - 1) {
      setTopicQuery("");
      setSelectedLevel(langConfig.levels[lvIdx + 1].tag);
      setSelectedPassageId(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleSubmit() {
    if (!selected) return;
    const duration = Math.max(5, Math.round((Date.now() - startTime) / 1000));
    const res = await api.submitReading(selected.id, answers, duration);
    setResult(res);
    // Auto-record any wrong reading answers to Mistake Notebook
    for (const q of selected.questions) {
      const pickedIdx = answers[q.id];
      if (pickedIdx !== q.correctIndex) {
        recordMistake({
          languageCode: selected.languageCode,
          source: "reading",
          prompt: `[Đọc hiểu ${selected.levelTag}] ${q.question}`,
          yourAnswer: pickedIdx != null ? q.options[pickedIdx] : "(Chưa chọn)",
          correctAnswer: q.options[q.correctIndex],
          explanationVi: q.explanationVi,
        });
      }
    }
    setCompletedIds((prev) => ({
      ...prev,
      [selected.id]: Math.max(prev[selected.id] || 0, res.scorePercent),
    }));
    onStreakUpdated();
  }

  function renderParagraphWithGlossary(paragraph: string, passage: ReadingPassageDto, pIdx: number) {
    const sizeClass =
      fontSize === "sm"
        ? "text-[15px] leading-7"
        : fontSize === "lg"
        ? "text-[20px] leading-10"
        : "text-[17px] leading-9";

    if (!passage.glossary.length) {
      return (
        <p key={pIdx} className={`${sizeClass} text-zinc-100`}>
          {paragraph}
        </p>
      );
    }

    const escaped = passage.glossary
      .map((g) => g.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .sort((a, b) => b.length - a.length);
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = paragraph.split(regex);

    return (
      <p key={pIdx} className={`${sizeClass} text-zinc-100`}>
        {parts.map((part, idx) => {
          const match = passage.glossary.find(
            (g) => g.word.toLowerCase() === part.toLowerCase()
          );
          if (match) {
            const isActive = selectedGlossary?.word === match.word;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedGlossary(match);
                  speakText(match.word, passage.languageCode, 0.9);
                }}
                className={`inline px-1.5 py-0.5 mx-0.5 rounded-md border-b-2 font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#3b66f5] text-white border-[#8ab4f8]"
                    : "bg-[#243451] text-[#8ab4f8] border-[#4b6cb7] hover:bg-[#3b66f5] hover:text-white"
                }`}
              >
                {part}
              </button>
            );
          }
          return <span key={idx}>{part}</span>;
        })}
      </p>
    );
  }

  function formatTimer(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  const hasNextLesson = useMemo(() => {
    if (!selected) return false;
    if (readingTab === "random_bank") return true;
    const curIdx = levelPassages.findIndex((p) => p.id === selected.id);
    if (curIdx >= 0 && curIdx < levelPassages.length - 1) return true;
    const lvIdx = langConfig.levels.findIndex((lv) => lv.tag === selectedLevel);
    return lvIdx >= 0 && lvIdx < langConfig.levels.length - 1;
  }, [selected, levelPassages, langConfig.levels, selectedLevel, readingTab]);

  const seenCountInTier = selectedRandomTier
    ? (seenMap[`${selectedLang}:${selectedRandomTier}`] || []).length
    : 0;

  if (loading) {
    return (
      <div className="p-10 text-center text-zinc-400 rounded-2xl bg-[#1e1f24] border border-[#2c2e36]">
        Đang tải thư viện 72 bài đọc hiểu thực tế...
      </div>
    );
  }

  const contentParagraphs = selected
    ? selected.contentText.split(/\n\n+/).filter(Boolean)
    : [];
  const translationParagraphs = selected
    ? selected.translationVi.split(/\n\n+/).filter(Boolean)
    : [];

  return (
    <div className="space-y-6">
      {/* ==================== PAGE HEADER ==================== */}
      <div>
        <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
          <BookOpen className="w-6 h-6" />
          Đọc hiểu Ngẫu nhiên theo Hạng · {langConfig.name}
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Kho{" "}
          <strong className="text-zinc-200">
            {totalRandomPoolPassages > 0
              ? `${totalRandomPoolPassages.toLocaleString("vi-VN")} bài đọc (${totalRandomPoolQuestions.toLocaleString("vi-VN")} câu hỏi)`
              : "hàng nghìn bài đọc"}
          </strong>{" "}
          (mỗi hạng ≥ 300 bài đọc · ≥ 1.200 câu hỏi) &amp;{" "}
          <strong className="text-zinc-200">{langPassages.length} bài biên soạn chuyên sâu</strong> — tự động trộn đề ngẫu nhiên không lặp lại mỗi lần học.
        </p>
      </div>

      {/* ==================== MODE SWITCHER: RANDOM BANK (300+/TIER) vs CURATED ==================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setReadingTab("random_bank");
            setSelectedPassageId(randomPack?.passages[0]?.id ?? null);
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            readingTab === "random_bank"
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
                Đọc hiểu Ngẫu nhiên theo Hạng
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">
                {tiers.length} hạng · mỗi hạng 310 – 650+ bài (1.240+ câu hỏi) · tự random mỗi lượt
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
            setReadingTab("curated");
            setSelectedPassageId(null);
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            readingTab === "curated"
              ? "bg-[#243451] border-[#5b8def] shadow-md"
              : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Library className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                Bài đọc Biên soạn Chuyên sâu
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">
                {langPassages.length} bài thực tế (Email, Tin nhắn, Báo chí, Tiểu luận) đủ 6 cấp bậc
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-[#3b66f5]/20 text-[#8ab4f8] text-[10px] font-bold shrink-0">
            {langPassages.length} bài
          </span>
        </button>
      </div>

      {/* ==================== STEP 1: LANGUAGE SELECTOR (hidden when workspace language is focused) ==================== */}
      {activeLanguage === "all" && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
            <h2 className="text-sm font-bold text-white">Bước 1 · Chọn ngôn ngữ đọc hiểu</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {LANGUAGES.map((lang) => {
              const active = lang.code === selectedLang;
              const count = allPassages.filter((p) => p.languageCode === lang.code).length;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => switchLanguage(lang.code)}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                    active
                      ? "bg-[#243451] border-[#4b6cb7]"
                      : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                  }`}
                >
                  <FlagIcon code={lang.code} className="w-8 h-5 rounded-[3px] shrink-0" />
                  <div className="min-w-0">
                    <div className={`text-sm font-bold truncate ${active ? "text-[#8ab4f8]" : "text-white"}`}>
                      {lang.name}
                    </div>
                    <div className="text-[11px] text-zinc-400 truncate">
                      {count} bài · {lang.system}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* ==================== TAB 1: RANDOM READING BANK (300+ PASSAGES / TIER) ==================== */}
      {readingTab === "random_bank" && (
        <div className="space-y-4">
          <section className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-4 rounded-full bg-amber-400" />
              <h2 className="text-sm font-bold text-white">
                Chọn hạng đọc hiểu ({langConfig.name} · {tiers.length} hạng lớn, mỗi hạng ≥ 300 bài)
              </h2>
            </div>

            {loadingTiers ? (
              <div className="p-6 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-xs text-zinc-400 text-center">
                Đang nạp kho đọc hiểu {langConfig.name}...
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
                {tiers.map((t) => {
                  const active = t.levelTag === selectedRandomTier;
                  const seenCnt = (seenMap[`${selectedLang}:${t.levelTag}`] || []).length;
                  return (
                    <button
                      key={t.levelTag}
                      type="button"
                      onClick={() => handleSelectRandomTier(t.levelTag)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                        active
                          ? "bg-[#243451] border-[#5b8def] shadow"
                          : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-xs font-extrabold truncate ${active ? "text-[#93b8fa]" : "text-white"}`}>
                          {t.levelTag}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-300 shrink-0">
                          {t.totalReadingPoolCount.toLocaleString("vi-VN")} bài
                        </span>
                      </div>
                      <div className="text-[10px] text-zinc-400 truncate">
                        {seenCnt > 0
                          ? `Đã rút ${Math.min(seenCnt, t.totalReadingPoolCount)}/${t.totalReadingPoolCount} · ${t.totalQuestionsPoolCount.toLocaleString("vi-VN")} câu`
                          : `${t.totalQuestionsPoolCount.toLocaleString("vi-VN")} câu hỏi đọc hiểu`}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Random Controls Bar */}
          <div className="p-4 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1 bg-[#14161c] border border-[#2b2e3a] p-1 rounded-xl text-xs">
                <span className="px-2 text-[11px] text-zinc-400 font-semibold">Số bài:</span>
                {RANDOM_BATCH_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => handleChangeBatchSize(sz)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      batchSize === sz
                        ? "bg-[#3b66f5] text-white"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              {activeTierObj && activeTierObj.topics.length > 1 && (
                <select
                  value={selectedTopic}
                  onChange={(e) => handleSelectTopic(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#14161c] border border-[#2b2e3a] text-xs font-semibold text-zinc-200 outline-none focus:border-[#5b8def] cursor-pointer"
                >
                  <option value="all">
                    Tất cả chủ đề ({activeTierObj.totalReadingPoolCount.toLocaleString("vi-VN")} bài)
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
                  Kho lọc:{" "}
                  <strong className="text-zinc-200">
                    {randomPack.totalPoolCount.toLocaleString("vi-VN")} bài ({randomPack.totalQuestionsPoolCount.toLocaleString("vi-VN")} câu)
                  </strong>{" "}
                  · Mã đợt #{randomPack.seed}
                  {seenCountInTier > 0 && (
                    <>
                      {" · "}
                      <button
                        type="button"
                        onClick={handleResetSeenForTier}
                        className="text-[#8ab4f8] hover:underline cursor-pointer"
                      >
                        Đặt lại ({seenCountInTier} bài đã rút)
                      </button>
                    </>
                  )}
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={loadingPack || !selectedRandomTier}
              onClick={handleRollNewRandomBatch}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-50 text-white text-xs font-bold shadow cursor-pointer"
            >
              <Shuffle className={`w-3.5 h-3.5 ${loadingPack ? "animate-spin" : ""}`} />
              {loadingPack ? "Đang rút đề..." : `Rút ${batchSize} bài đọc ngẫu nhiên mới`}
            </button>
          </div>

          {/* Randomly Drawn Passage Cards */}
          {loadingPack ? (
            <div className="p-8 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] text-center space-y-2">
              <RefreshCw className="w-5 h-5 text-[#8ab4f8] animate-spin mx-auto" />
              <div className="text-xs text-zinc-400">
                Đang rút ngẫu nhiên {batchSize} bài đọc hiểu hạng {selectedRandomTier}...
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {levelPassages.map((p, idx) => {
                const isSel = selected?.id === p.id;
                const score = completedIds[p.id];
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPassageId(p.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isSel
                        ? "bg-[#243451] border-[#5b8def]"
                        : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                            isSel
                              ? "bg-[#3b66f5] text-white"
                              : "bg-[#272931] text-[#8ab4f8]"
                          }`}
                        >
                          Bài {idx + 1} · {p.levelTag}
                        </span>
                        {score != null ? (
                          <span className="text-[11px] font-bold text-emerald-400">
                            ✓ {score}%
                          </span>
                        ) : (
                          <span className="text-[11px] text-zinc-400">
                            ~{p.estimatedMinutes} phút · +{p.xpReward} XP
                          </span>
                        )}
                      </div>
                      <div className={`text-sm font-bold leading-snug line-clamp-2 ${isSel ? "text-white" : "text-zinc-100"}`}>
                        {p.title}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-[#2c2e36]/60">
                      <span className="truncate">{p.topic}</span>
                      <span className="shrink-0 ml-2">{p.questions.length} câu</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: CURATED 6-LEVEL TIER SELECTOR ==================== */}
      {readingTab === "curated" && (
        <>
          <section className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-4 rounded-full bg-amber-400" />
              <h2 className="text-sm font-bold text-white">
                {activeLanguage === "all" ? "Bước 2 · " : ""}Chọn cấp bậc ({langConfig.name} · {langPassages.length} bài biên soạn)
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {langConfig.levels.map((lv) => {
                const list = langPassages.filter((p) => p.levelTag === lv.tag);
                const active = !topicQuery.trim() && selectedLevel === lv.tag;
                const doneCount = list.filter((p) => completedIds[p.id] != null).length;

                return (
                  <button
                    key={lv.tag}
                    type="button"
                    onClick={() => switchLevel(lv.tag)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                      active
                        ? "bg-[#243451] border-[#4b6cb7]"
                        : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className={`text-sm font-extrabold ${active ? "text-[#8ab4f8]" : "text-white"}`}>
                        {lv.tag}
                      </span>
                      {doneCount > 0 ? (
                        <span className="text-[10px] font-bold text-emerald-400">
                          ✓ {doneCount}/{list.length}
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-zinc-400">
                          {list.length} bài
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-semibold text-zinc-300 truncate">
                      {lv.label}
                    </div>
                    <div className="text-[10px] text-zinc-400 truncate">
                      {list[0]?.topic || "Đọc hiểu thực tế"}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                <h2 className="text-sm font-bold text-white">
                  {topicQuery.trim()
                    ? `Kết quả tìm kiếm (${levelPassages.length} bài · ${langConfig.name})`
                    : `Chọn bài đọc ${langConfig.name} ${selectedLevel} (${levelPassages.length} bài thực tế)`}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={topicQuery}
                    onChange={(e) => {
                      setTopicQuery(e.target.value);
                      setSelectedPassageId(null);
                    }}
                    placeholder={`Tìm trong ${langPassages.length} bài ${langConfig.name}...`}
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#1c1d22] border border-[#2e3038] focus:border-[#5b8def] text-xs text-zinc-100 outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handlePickRandomCurated}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  <Shuffle className="w-3.5 h-3.5" /> Chọn ngẫu nhiên
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {levelPassages.map((p, idx) => {
                const isSel = selected?.id === p.id;
                const score = completedIds[p.id];
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPassageId(p.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isSel
                        ? "bg-[#243451] border-[#4b6cb7]"
                        : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                            isSel
                              ? "bg-[#3b66f5] text-white"
                              : "bg-[#272931] text-[#8ab4f8]"
                          }`}
                        >
                          Bài {idx + 1} · {p.levelTag}
                        </span>
                        {score != null ? (
                          <span className="text-[11px] font-bold text-emerald-400">
                            ✓ {score}%
                          </span>
                        ) : (
                          <span className="text-[11px] text-zinc-400">
                            ~{p.estimatedMinutes} phút · +{p.xpReward} XP
                          </span>
                        )}
                      </div>
                      <div className={`text-sm font-bold leading-snug line-clamp-2 ${isSel ? "text-white" : "text-zinc-100"}`}>
                        {p.title}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-[#2c2e36]/60">
                      <span className="truncate">{p.topic}</span>
                      <span className="shrink-0 ml-2">{p.questions.length} câu</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* ==================== STEP 3: INTERACTIVE READING STUDIO ==================== */}
      {selected ? (
        <div className="space-y-5">
          {/* Article Card */}
          <div className="rounded-2xl border border-[#2c2e36] bg-[#1e1f24] p-5 sm:p-7 space-y-5">
            {/* Article Metadata & Reader Controls */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2c2e36] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                    <FlagIcon code={selected.languageCode} className="w-4 h-3 rounded-[2px]" />
                    {langConfig.name} · {selected.levelTag}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#272931] text-amber-300 text-xs font-semibold">
                    <FileText className="w-3 h-3" /> {selected.topic}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                    <Clock className="w-3.5 h-3.5" /> {formatTimer(elapsedSec)} / ~{selected.estimatedMinutes} phút · +{selected.xpReward} XP
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {selected.title}
                </h2>
              </div>

              {/* Reader Utility Bar (Audio + Speed + Font + Phonetic + Translation) */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Audio Play / Stop + Speed */}
                <div className="flex items-center rounded-xl bg-[#15161a] border border-[#2c2e36] p-0.5">
                  <button
                    type="button"
                    onClick={handleReadAloud}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      isSpeaking
                        ? "bg-rose-600 text-white"
                        : "bg-[#3b66f5] hover:bg-[#4c75ff] text-white"
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" /> Dừng đọc
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" /> Nghe bài
                      </>
                    )}
                  </button>
                  {[0.75, 0.95, 1.2].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSpeechRate(r)}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                        speechRate === r ? "text-[#8ab4f8]" : "text-zinc-400 hover:text-zinc-200"
                      }`}
                      title={`Tốc độ đọc ${r}x`}
                    >
                      {r === 0.95 ? "1x" : `${r}x`}
                    </button>
                  ))}
                </div>

                {/* Font Size */}
                <div className="flex items-center rounded-xl bg-[#15161a] border border-[#2c2e36] p-0.5">
                  {(["sm", "md", "lg"] as const).map((sz, i) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setFontSize(sz)}
                      title="Đổi cỡ chữ bài đọc"
                      className={`px-2 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        fontSize === sz
                          ? "bg-[#243451] text-[#8ab4f8]"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
                    </button>
                  ))}
                </div>

                {selected.phoneticText && (
                  <button
                    type="button"
                    onClick={() => setShowPhonetic((v) => !v)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                      showPhonetic
                        ? "bg-[#243451] border-[#4b6cb7] text-[#8ab4f8]"
                        : "bg-[#272931] border-[#323542] text-zinc-300"
                    }`}
                  >
                    <Languages className="w-3.5 h-3.5" />
                    {showPhonetic ? "Ẩn phiên âm" : "Phiên âm"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowTranslation((v) => !v)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    showTranslation
                      ? "bg-emerald-600/20 border-emerald-500/50 text-emerald-300"
                      : "bg-[#272931] border-[#323542] text-zinc-300"
                  }`}
                >
                  {showTranslation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showTranslation ? "Ẩn dịch song ngữ" : "Dịch song ngữ"}
                </button>
              </div>
            </div>

            {/* Interactive Reading Content (Single or Bilingual Side-by-Side) */}
            <div
              className={`grid gap-4 ${
                showTranslation ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1"
              }`}
            >
              <div className="p-5 sm:p-6 rounded-2xl bg-[#16171b] border border-[#2a2c34] space-y-4">
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1.5 font-semibold text-[#8ab4f8]">
                    <Type className="w-3.5 h-3.5" /> Văn bản gốc — chạm từ tô màu để tra nghĩa &amp; nghe
                  </span>
                  <span>{contentParagraphs.length} đoạn</span>
                </div>
                <div className="space-y-4">
                  {contentParagraphs.map((para, pIdx) =>
                    renderParagraphWithGlossary(para, selected, pIdx)
                  )}
                </div>
              </div>

              {showTranslation && (
                <div className="p-5 sm:p-6 rounded-2xl bg-[#16171b] border border-emerald-500/35 space-y-4">
                  <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                    Bản dịch song ngữ Tiếng Việt
                  </div>
                  <div className="space-y-4 text-sm sm:text-[15px] leading-8 text-zinc-200">
                    {translationParagraphs.map((tp, idx) => (
                      <p key={idx}>{tp}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Phonetic Reading Guide (for Chinese Pinyin / Korean Romanization) */}
            {showPhonetic && selected.phoneticText && (
              <div className="p-4 rounded-xl bg-[#15161a] border border-[#2a2c34] space-y-1.5">
                <div className="text-[11px] font-bold text-[#8ab4f8] uppercase tracking-wider">
                  Phiên âm đọc theo ({selected.languageCode === "zh" ? "Pinyin" : "Romanization"})
                </div>
                <p className="text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed whitespace-pre-line">
                  {selected.phoneticText}
                </p>
              </div>
            )}

            {/* Instant Word Lookup Popover */}
            {selectedGlossary && (
              <div className="p-4 rounded-xl bg-[#243451] border border-[#4b6cb7] flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-extrabold text-white">{selectedGlossary.word}</span>
                    {selectedGlossary.phonetic && (
                      <span className="font-mono text-xs text-[#8ab4f8]">{selectedGlossary.phonetic}</span>
                    )}
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#16171b] text-zinc-300 font-semibold">
                      {selectedGlossary.partOfSpeech}
                    </span>
                  </div>
                  <p className="text-sm text-emerald-300 font-semibold">{selectedGlossary.meaningVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(selectedGlossary.word, selected.languageCode, 0.85)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Nghe phát âm
                </button>
              </div>
            )}

            {/* Key Glossary Chips Bar */}
            {selected.glossary.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                  Từ vựng trọng tâm trong bài ({selected.glossary.length} từ — bấm để nghe &amp; xem nghĩa):
                </div>
                <div className="flex flex-wrap gap-2">
                  {selected.glossary.map((g) => {
                    const active = selectedGlossary?.word === g.word;
                    return (
                      <button
                        key={g.word}
                        type="button"
                        onClick={() => {
                          setSelectedGlossary(g);
                          speakText(g.word, selected.languageCode, 0.9);
                        }}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                          active
                            ? "bg-[#3b66f5] border-[#4c75ff] text-white"
                            : "bg-[#16171b] border-[#2c2e36] text-zinc-200 hover:border-[#4b6cb7]"
                        }`}
                      >
                        <span>{g.word}</span>
                        <span className={`text-[11px] font-normal ${active ? "text-blue-100" : "text-zinc-400"}`}>
                          · {g.meaningVi}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ==================== COMPREHENSION QUIZ ==================== */}
          <div className="rounded-2xl border border-[#2c2e36] bg-[#1e1f24] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Câu hỏi Kiểm tra Đọc hiểu ({selected.questions.length} câu · {selected.levelTag})
              </h3>
              <span className="text-xs text-zinc-400">
                Đã trả lời: {Object.keys(answers).length}/{selected.questions.length}
              </span>
            </div>

            <div className="space-y-4">
              {selected.questions.map((q, qIdx) => {
                const chosen = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="space-y-3 p-4 rounded-xl bg-[#16171b] border border-[#2a2c34]"
                  >
                    <p className="font-semibold text-white text-sm sm:text-[15px]">
                      <span className="text-[#8ab4f8] mr-1.5">Câu {qIdx + 1}:</span>
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = chosen === oIdx;
                        let style =
                          "bg-[#1e1f24] border-[#2f323c] text-zinc-200 hover:border-[#4b6cb7]";
                        if (result) {
                          if (oIdx === q.correctIndex)
                            style = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                          else if (isPicked && oIdx !== q.correctIndex)
                            style = "bg-rose-500/20 border-rose-500 text-rose-200";
                        } else if (isPicked) {
                          style = "bg-[#243451] border-[#4b6cb7] text-[#8ab4f8]";
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={!!result}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all cursor-pointer flex items-start gap-2.5 ${style}`}
                          >
                            <span className="w-5 h-5 rounded-md bg-[#272931] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {OPTION_LETTERS[oIdx] || oIdx + 1}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {result && (
                      <div className="p-3 rounded-lg bg-[#1e1f24] border border-amber-500/30 text-xs text-amber-300 leading-relaxed">
                        💡 <strong>Giải thích:</strong> {q.explanationVi}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!result ? (
              <button
                type="button"
                disabled={Object.keys(answers).length < selected.questions.length}
                onClick={handleSubmit}
                className="w-full py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-45 text-white font-bold text-sm transition-all cursor-pointer"
              >
                Nộp bài Đọc hiểu &amp; Nhận +{selected.xpReward} XP
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold text-emerald-300">
                      Đúng {result.correctCount}/{result.totalQuestions} câu ({result.scorePercent}%)
                    </p>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      Bạn vừa nhận +{result.xpAwarded} XP (thời gian đọc {formatTimer(elapsedSec)}) và giữ vững chuỗi Streak!
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setResult(null);
                      setStartTime(Date.now());
                      setElapsedSec(0);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#272a34] hover:bg-[#323644] text-zinc-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Đọc lại
                  </button>
                  {hasNextLesson && (
                    <button
                      type="button"
                      onClick={goToNextLesson}
                      className="px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      Bài đọc tiếp theo <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center text-zinc-400 rounded-2xl bg-[#1e1f24] border border-[#2c2e36]">
          Chưa có bài đọc cho cấp bậc này.
        </div>
      )}
    </div>
  );
}
