"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Languages,
  ArrowLeftRight,
  Volume2,
  CheckCircle2,
  Sparkles,
  Award,
  AlertTriangle,
  ChevronRight,
  Shuffle,
  Newspaper,
  Layers,
  Lightbulb,
  RotateCcw,
  BookOpen,
  Search,
  RefreshCw,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { recordActiveStudySeconds } from "@/lib/studyTimer";
import { useDVocab } from "@/context/DVocabContext";
import { TRANSLATION_ARTICLES } from "@/data/translationCatalog";
import {
  LANG_META,
  type GradeTranslationResponse,
  type LanguageCode,
  type TranslationArticleDto,
  type TranslationRandomPackDto,
  type TranslationSentenceDto,
  type TranslationTierDto,
} from "@/lib/types";

const LANGUAGES: LanguageCode[] = ["en", "zh", "ko", "de"];
const PACK_SIZES = [5, 10, 15, 20] as const;
const SEEN_STORAGE_KEY = "dvocab_translation_seen_v1";

type StudyTab = "random_tier" | "articles";

function loadSeenMap(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveSeenMap(map: Record<string, string[]>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export default function TranslationStudio() {
  const { refreshProgress, selectedLanguage } = useDVocab();

  const [lang, setLang] = useState<LanguageCode>(selectedLanguage || "en");
  const [tab, setTab] = useState<StudyTab>("random_tier");
  const [direction, setDirection] = useState<"vi_to_target" | "target_to_vi">("vi_to_target");

  // Random-by-Tier mode state (300+ -> 10,600 sentences per tier!)
  const [tiers, setTiers] = useState<TranslationTierDto[]>([]);
  const [loadingTiers, setLoadingTiers] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [packSize, setPackSize] = useState<number>(10);
  const [randomPack, setRandomPack] = useState<TranslationRandomPackDto | null>(null);
  const [loadingPack, setLoadingPack] = useState(false);
  const [seenMap, setSeenMap] = useState<Record<string, string[]>>({});

  // Bilingual Articles mode state (Curated + 30 real ReadingPassages per language!)
  const [apiArticles, setApiArticles] = useState<TranslationArticleDto[]>([]);
  const [loadingArticles, setLoadingArticles] = useState(false);
  const [articleLevelFilter, setArticleLevelFilter] = useState<string>("all");
  const [articleSearch, setArticleSearch] = useState("");
  const [selectedArticleId, setSelectedArticleId] = useState<string>("");

  // Shared active sentence & grading state
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [draft, setDraft] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [grading, setGrading] = useState(false);
  const [results, setResults] = useState<Record<string, GradeTranslationResponse>>({});

  const packSeqRef = useRef(0);

  useEffect(() => {
    setSeenMap(loadSeenMap());
  }, []);

  useEffect(() => {
    if (selectedLanguage && selectedLanguage !== lang) {
      setLang(selectedLanguage);
    }
  }, [selectedLanguage, lang]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") recordActiveStudySeconds(5);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  // Convert local curated articles to unified TranslationArticleDto
  const curatedArticlesForLang: TranslationArticleDto[] = useMemo(() => {
    return TRANSLATION_ARTICLES.filter((a) => a.languageCode === lang).map((a) => ({
      id: a.id,
      languageCode: a.languageCode,
      levelTag: a.levelTag,
      category: a.category,
      title: a.title,
      summaryVi: a.summaryVi,
      sentences: a.sentences.map((s) => ({
        id: s.id,
        levelTag: a.levelTag,
        topic: a.category,
        vi: s.vi,
        target: s.target,
        phonetic: s.phonetic,
        focusWord: "",
        focusMeaningVi: "",
        partOfSpeech: "Biên soạn",
        grammarHint: s.grammarHint,
        sourceType: "curated" as const,
      })),
    }));
  }, [lang]);

  // Combined articles: Curated + Backend 30 ReadingPassages per language (~36 articles/lang!)
  const allArticlesForLang: TranslationArticleDto[] = useMemo(() => {
    return [...curatedArticlesForLang, ...apiArticles];
  }, [curatedArticlesForLang, apiArticles]);

  const articleLevelTags = useMemo(() => {
    const set = new Set<string>();
    for (const a of allArticlesForLang) set.add(a.levelTag);
    return Array.from(set);
  }, [allArticlesForLang]);

  const filteredArticles = useMemo(() => {
    const q = articleSearch.trim().toLowerCase();
    return allArticlesForLang.filter((a) => {
      if (articleLevelFilter !== "all" && a.levelTag !== articleLevelFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.levelTag.toLowerCase().includes(q) ||
        a.summaryVi.toLowerCase().includes(q)
      );
    });
  }, [allArticlesForLang, articleLevelFilter, articleSearch]);

  const activeArticle: TranslationArticleDto | null = useMemo(() => {
    if (filteredArticles.length === 0) return allArticlesForLang[0] || null;
    return filteredArticles.find((a) => a.id === selectedArticleId) || filteredArticles[0];
  }, [filteredArticles, allArticlesForLang, selectedArticleId]);

  // Pull a freshly randomized pack from the backend 300+ -> 10,600 sentence pool!
  const fetchRandomPack = useCallback(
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
        const pack = await api.getRandomTranslationPack({
          language: targetLang,
          level: targetLevel,
          count: size,
          topic,
          excludeIds,
        });
        if (seq !== packSeqRef.current) return;
        setRandomPack(pack);
        setSentenceIdx(0);
        setDraft("");
        setShowHint(false);

        // Remember delivered IDs so the NEXT random draw brings brand-new unseen sentences!
        const nextIds = Array.from(
          new Set([...excludeIds, ...pack.sentences.map((s) => s.id)])
        );
        // If user has cycled through nearly the whole tier pool, keep only this pack so cycle restarts cleanly
        const trimmedIds =
          nextIds.length >= Math.max(pack.totalPoolCount - size, size)
            ? pack.sentences.map((s) => s.id)
            : nextIds;
        const updatedMap = { ...currentSeen, [key]: trimmedIds };
        setSeenMap(updatedMap);
        saveSeenMap(updatedMap);
      } catch {
        // fallback cleanly handled by UI
      } finally {
        if (seq === packSeqRef.current) setLoadingPack(false);
      }
    },
    []
  );

  // Load Tiers + Articles whenever active language changes
  useEffect(() => {
    let cancelled = false;
    setLoadingTiers(true);
    setLoadingArticles(true);
    setSelectedTopic("all");
    setArticleLevelFilter("all");
    setArticleSearch("");
    setSentenceIdx(0);
    setDraft("");

    api
      .getTranslationTiers(lang)
      .then((list) => {
        if (cancelled) return;
        setTiers(list);
        const firstLevel = list[0]?.levelTag || "";
        setSelectedTier(firstLevel);
        if (firstLevel) {
          void fetchRandomPack(lang, firstLevel, packSize, "all", loadSeenMap());
        }
      })
      .catch(() => {
        if (!cancelled) setTiers([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingTiers(false);
      });

    api
      .getTranslationArticles({ language: lang, random: true, limit: 40 })
      .then((arts) => {
        if (cancelled) return;
        setApiArticles(arts);
        // Auto-select a random article on each language load so every study visit is fresh!
        const combined = [...TRANSLATION_ARTICLES.filter((a) => a.languageCode === lang), ...arts];
        if (combined.length > 0) {
          const pick = combined[Math.floor(Math.random() * combined.length)];
          setSelectedArticleId(pick.id);
        }
      })
      .catch(() => {
        if (!cancelled) setApiArticles([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingArticles(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const activeTierObj = useMemo(
    () => tiers.find((t) => t.levelTag === selectedTier) || tiers[0] || null,
    [tiers, selectedTier]
  );

  const totalPoolForLang = useMemo(
    () => tiers.reduce((sum, t) => sum + t.totalSentences, 0),
    [tiers]
  );

  const activeSentences: TranslationSentenceDto[] = useMemo(() => {
    if (tab === "random_tier") {
      return randomPack?.sentences || [];
    }
    return activeArticle?.sentences || [];
  }, [tab, randomPack, activeArticle]);

  const activeSentence: TranslationSentenceDto | null =
    activeSentences[sentenceIdx] || activeSentences[0] || null;

  const currentResult = activeSentence
    ? results[`${activeSentence.id}:${direction}`] || null
    : null;

  const completedCount = activeSentences.filter(
    (s) => (results[`${s.id}:${direction}`]?.score ?? 0) >= 70
  ).length;

  const seenCountInTier = selectedTier ? (seenMap[`${lang}:${selectedTier}`] || []).length : 0;

  function handleSelectTier(levelTag: string) {
    setSelectedTier(levelTag);
    setSelectedTopic("all");
    void fetchRandomPack(lang, levelTag, packSize, "all", seenMap);
  }

  function handleSelectTopic(topic: string) {
    setSelectedTopic(topic);
    if (selectedTier) {
      void fetchRandomPack(lang, selectedTier, packSize, topic, seenMap);
    }
  }

  function handleChangePackSize(size: number) {
    setPackSize(size);
    if (selectedTier) {
      void fetchRandomPack(lang, selectedTier, size, selectedTopic, seenMap);
    }
  }

  function handleRollNewRandomPack() {
    if (!selectedTier) return;
    void fetchRandomPack(lang, selectedTier, packSize, selectedTopic, seenMap);
  }

  function handleResetSeenForTier() {
    if (!selectedTier) return;
    const key = `${lang}:${selectedTier}`;
    const next = { ...seenMap, [key]: [] };
    setSeenMap(next);
    saveSeenMap(next);
    void fetchRandomPack(lang, selectedTier, packSize, selectedTopic, next);
  }

  function handlePickRandomArticle() {
    if (filteredArticles.length === 0) return;
    const others = filteredArticles.filter((a) => a.id !== activeArticle?.id);
    const pool = others.length > 0 ? others : filteredArticles;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setSelectedArticleId(picked.id);
    setSentenceIdx(0);
    setDraft("");
    setShowHint(false);
  }

  function selectSentence(idx: number) {
    setSentenceIdx(idx);
    setDraft("");
    setShowHint(false);
  }

  async function handleGrade() {
    if (!draft.trim() || !activeSentence) return;
    setGrading(true);
    try {
      const sourceText = direction === "vi_to_target" ? activeSentence.vi : activeSentence.target;
      const referenceText = direction === "vi_to_target" ? activeSentence.target : activeSentence.vi;

      // Look up any curated alternatives if this sentence came from the curated catalog
      const curatedMatch = TRANSLATION_ARTICLES.flatMap((a) => a.sentences).find(
        (s) => s.id === activeSentence.id
      );

      const res = await api.gradeTranslation({
        languageCode: lang,
        direction,
        sourceText,
        referenceText,
        userTranslation: draft.trim(),
        alternativeReferences:
          direction === "vi_to_target" ? curatedMatch?.alternatives : undefined,
        grammarHint: activeSentence.grammarHint,
      });
      setResults((prev) => ({ ...prev, [`${activeSentence.id}:${direction}`]: res }));
      refreshProgress();
    } finally {
      setGrading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <FlagIcon code={lang} className="w-7 h-5 rounded-[3px] shrink-0" />
            <h1 className="text-2xl font-bold text-[#7aa2f7]">
              Đọc &amp; Luyện dịch Ngẫu nhiên · {LANG_META[lang].name}
            </h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Kho{" "}
            <strong className="text-zinc-200">
              {totalPoolForLang > 0 ? `${totalPoolForLang.toLocaleString("vi-VN")} câu song ngữ` : "hàng nghìn câu song ngữ"}
            </strong>{" "}
            (mỗi hạng tối thiểu 300+ câu) &amp;{" "}
            <strong className="text-zinc-200">{allArticlesForLang.length} bài đọc song ngữ</strong> — tự động trộn đề ngẫu nhiên không lặp lại mỗi lần học.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setDirection((d) => (d === "vi_to_target" ? "target_to_vi" : "vi_to_target"));
            setDraft("");
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#243451] hover:bg-[#3b66f5] border border-[#3d5b8c] text-xs font-bold text-white cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          {direction === "vi_to_target"
            ? `Chiều dịch: Việt → ${LANG_META[lang].name}`
            : `Chiều dịch: ${LANG_META[lang].name} → Việt`}
        </button>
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

      {/* 2 Study Modes: Random Tier Bank (300+/tier) vs Full Bilingual Articles (36+/lang) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setTab("random_tier");
            setSentenceIdx(0);
            setDraft("");
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            tab === "random_tier"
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
                Luyện dịch Ngẫu nhiên theo Hạng
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">
                {tiers.length} hạng · mỗi hạng 300 – 10.600 câu · tự random mỗi lần học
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
            setTab("articles");
            setSentenceIdx(0);
            setDraft("");
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            tab === "articles"
              ? "bg-[#243451] border-[#5b8def] shadow-md"
              : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                Bài đọc Song ngữ Chuyên sâu
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">
                {allArticlesForLang.length} bài đọc hoàn chỉnh theo chủ đề &amp; cấp độ · có nút rút bài ngẫu nhiên
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-[#3b66f5]/20 text-[#8ab4f8] text-[10px] font-bold shrink-0">
            {allArticlesForLang.length} bài
          </span>
        </button>
      </div>

      {/* ==================== TAB 1: RANDOM BY TIER (300+ SENTENCES / TIER) ==================== */}
      {tab === "random_tier" && (
        <div className="space-y-4">
          {/* Tier Selector Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                <h2 className="text-sm font-bold text-white">
                  Chọn hạng luyện dịch ({LANG_META[lang].name} · {tiers.length} hạng lớn, mỗi hạng ≥ 300 câu)
                </h2>
              </div>
            </div>

            {loadingTiers ? (
              <div className="p-6 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-xs text-zinc-400 text-center">
                Đang nạp kho câu luyện dịch {LANG_META[lang].name}...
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
                          ? `Đã rút ${Math.min(seenCnt, t.totalSentences)}/${t.totalSentences}`
                          : t.readingArticlesCount > 0
                          ? `${t.readingArticlesCount} bài đọc + kho từ`
                          : "Kho câu đa chủ đề"}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Randomization Control Strip */}
          <div className="p-4 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Pack Size Selector */}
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

              {/* Topic Filter (optional within tier) */}
              {activeTierObj && activeTierObj.topics.length > 1 && (
                <select
                  value={selectedTopic}
                  onChange={(e) => handleSelectTopic(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#14161c] border border-[#2b2e3a] text-xs font-semibold text-zinc-200 outline-none focus:border-[#5b8def] cursor-pointer"
                >
                  <option value="all">Tất cả chủ đề ({activeTierObj.totalSentences.toLocaleString("vi-VN")} câu)</option>
                  {activeTierObj.topics.map((tp) => (
                    <option key={tp} value={tp}>
                      Chủ đề: {tp}
                    </option>
                  ))}
                </select>
              )}

              {randomPack && (
                <span className="text-[11px] text-zinc-400">
                  Kho lọc: <strong className="text-zinc-200">{randomPack.totalPoolCount.toLocaleString("vi-VN")} câu</strong> · Mã đề #{randomPack.seed}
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
              {loadingPack ? "Đang trộn đề..." : `Rút ${packSize} câu ngẫu nhiên mới`}
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: FULL BILINGUAL ARTICLES (36+ PER LANG) ==================== */}
      {tab === "articles" && (
        <div className="space-y-4">
          {/* Article Filter + Random Button */}
          <div className="p-4 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={articleSearch}
                  onChange={(e) => setArticleSearch(e.target.value)}
                  placeholder={`Tìm trong ${allArticlesForLang.length} bài đọc song ngữ ${LANG_META[lang].name}...`}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#14161c] border border-[#2b2e3a] focus:border-[#5b8def] outline-none text-xs text-white"
                />
              </div>

              <button
                type="button"
                onClick={handlePickRandomArticle}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                <Shuffle className="w-3.5 h-3.5" /> Rút bài đọc ngẫu nhiên
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setArticleLevelFilter("all")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                  articleLevelFilter === "all"
                    ? "bg-[#243451] text-[#93b8fa] border-[#3d5b8c]"
                    : "bg-[#14161c] text-zinc-300 border-[#2b2e3a] hover:border-zinc-500"
                }`}
              >
                Tất cả ({allArticlesForLang.length})
              </button>
              {articleLevelTags.map((lv) => {
                const cnt = allArticlesForLang.filter((a) => a.levelTag === lv).length;
                return (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setArticleLevelFilter(lv)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      articleLevelFilter === lv
                        ? "bg-[#243451] text-[#93b8fa] border-[#3d5b8c]"
                        : "bg-[#14161c] text-zinc-300 border-[#2b2e3a] hover:border-zinc-500"
                    }`}
                  >
                    {lv} ({cnt})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Article Selector Grid */}
          {loadingArticles && allArticlesForLang.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-xs text-zinc-400 text-center">
              Đang tải thư viện bài đọc song ngữ...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto pr-1">
              {filteredArticles.map((a) => {
                const isAct = a.id === activeArticle?.id;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      setSelectedArticleId(a.id);
                      setSentenceIdx(0);
                      setDraft("");
                      setShowHint(false);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isAct
                        ? "bg-[#243451] border-[#5b8def]"
                        : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-[#3b66f5]/20 text-[#8ab4f8] font-bold">
                        {a.levelTag}
                      </span>
                      <span className="text-zinc-400">
                        {a.category} · {a.sentences.length} câu
                      </span>
                    </div>
                    <div className="font-bold text-white text-sm mt-1.5 line-clamp-1">
                      {a.title}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-1 line-clamp-1">
                      {a.summaryVi}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== SPLIT INTERACTIVE TRANSLATION WORKSPACE ==================== */}
      {loadingPack && tab === "random_tier" ? (
        <div className="p-10 rounded-2xl bg-[#1a1c22] border border-[#2f3340] text-center space-y-2">
          <RefreshCw className="w-6 h-6 text-[#8ab4f8] animate-spin mx-auto" />
          <div className="text-sm font-semibold text-zinc-200">
            Đang rút ngẫu nhiên {packSize} câu luyện dịch hạng {selectedTier}...
          </div>
        </div>
      ) : activeSentences.length === 0 || !activeSentence ? (
        <div className="p-10 rounded-2xl bg-[#1a1c22] border border-[#2f3340] text-center text-sm text-zinc-400">
          Chưa tải được danh sách câu. Hãy bấm nút &quot;Rút câu ngẫu nhiên mới&quot; để thử lại.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Sentence List in Current Session */}
          <div className="lg:col-span-5 rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-white truncate flex items-center gap-1.5">
                  {tab === "random_tier" ? (
                    <>
                      <Layers className="w-4 h-4 text-[#8ab4f8] shrink-0" />
                      <span>Bài ngẫu nhiên {selectedTier}</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="truncate">{activeArticle?.title}</span>
                    </>
                  )}
                </h2>
              </div>
              <span className="text-xs text-emerald-400 font-semibold shrink-0">
                Đạt {completedCount}/{activeSentences.length} câu
              </span>
            </div>

            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {activeSentences.map((s, idx) => {
                const r = results[`${s.id}:${direction}`];
                const active = idx === sentenceIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectSentence(idx)}
                    className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#243451]/70 border-[#5b8def]"
                        : "bg-[#14161c] border-[#272a34] hover:border-zinc-500"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-bold text-zinc-400">Câu {idx + 1}</span>
                        {s.topic && (
                          <span className="px-1.5 py-0.5 rounded bg-[#1e222e] text-zinc-400 text-[10px] truncate max-w-[130px]">
                            {s.topic}
                          </span>
                        )}
                      </div>
                      {r && (
                        <span
                          className={`px-1.5 py-0.5 rounded font-bold shrink-0 ${
                            r.score >= 85
                              ? "bg-emerald-500/20 text-emerald-300"
                              : r.score >= 65
                              ? "bg-amber-500/20 text-amber-300"
                              : "bg-rose-500/20 text-rose-300"
                          }`}
                        >
                          {r.score}/100
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-100 leading-relaxed line-clamp-2">
                      {direction === "vi_to_target" ? s.vi : s.target}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Translation Grader Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-5 sm:p-6 space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-blue-500/15 text-[#8ab4f8] text-xs font-bold">
                    Câu {sentenceIdx + 1} / {activeSentences.length}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#222530] text-zinc-300 text-[11px] font-semibold">
                    {activeSentence.levelTag}
                  </span>
                  {activeSentence.topic && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[11px] font-semibold">
                      {activeSentence.topic}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#222530] hover:bg-[#2d3140] text-xs font-semibold text-amber-300 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    {showHint ? "Ẩn gợi ý" : "Gợi ý từ khóa"}
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(activeSentence.target, lang)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#222530] hover:bg-[#2d3140] text-xs font-semibold text-zinc-200 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#8ab4f8]" /> Nghe câu bản xứ
                  </button>
                </div>
              </div>

              {/* Source Prompt Box */}
              <div className="p-4 rounded-xl bg-[#14161c] border border-[#292c37]">
                <div className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-1">
                  Câu gốc cần dịch ({direction === "vi_to_target" ? "Tiếng Việt" : LANG_META[lang].name})
                </div>
                <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
                  {direction === "vi_to_target" ? activeSentence.vi : activeSentence.target}
                </p>
                {direction === "target_to_vi" && activeSentence.phonetic && (
                  <p className="text-xs font-mono text-[#8ab4f8] mt-1.5">{activeSentence.phonetic}</p>
                )}
              </div>

              {/* Optional Toggleable Hint Box */}
              {showHint && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-100 space-y-1">
                  {activeSentence.focusWord && activeSentence.sourceType === "vocab_bank" && (
                    <div className="font-bold text-amber-300">
                      Từ khóa gợi ý: {activeSentence.focusWord}
                      {activeSentence.phonetic ? ` (${activeSentence.phonetic})` : ""}
                      {activeSentence.focusMeaningVi ? ` — ${activeSentence.focusMeaningVi}` : ""}
                    </div>
                  )}
                  <div className="text-zinc-200 leading-relaxed">{activeSentence.grammarHint}</div>
                </div>
              )}
            </div>

            {/* Translation Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">
                Bản dịch của bạn ({direction === "vi_to_target" ? LANG_META[lang].name : "Tiếng Việt"}):
              </label>
              <textarea
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.ctrlKey || !e.shiftKey)) {
                    e.preventDefault();
                    void handleGrade();
                  }
                }}
                placeholder="Nhập bản dịch của bạn rồi bấm Chấm điểm (hoặc nhấn Enter)..."
                className="w-full p-3.5 rounded-xl bg-[#121318] border border-[#323645] focus:border-[#5b8def] outline-none text-sm text-white"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={grading || !draft.trim()}
                    onClick={() => void handleGrade()}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    {grading ? "Đang chấm điểm..." : "Chấm điểm & Góp ý"}
                  </button>
                  {draft && (
                    <button
                      type="button"
                      onClick={() => setDraft("")}
                      className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-[#222530] hover:bg-[#2c303e] text-xs font-semibold text-zinc-300 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Xóa
                    </button>
                  )}
                </div>

                {sentenceIdx < activeSentences.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => selectSentence(sentenceIdx + 1)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#222530] hover:bg-[#2c303e] text-xs font-semibold text-zinc-200 cursor-pointer"
                  >
                    Câu tiếp theo <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={
                      tab === "random_tier" ? handleRollNewRandomPack : handlePickRandomArticle
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    {tab === "random_tier"
                      ? `Rút ${packSize} câu ngẫu nhiên mới`
                      : "Chuyển bài đọc ngẫu nhiên khác"}
                  </button>
                )}
              </div>
            </div>

            {/* Graded Feedback Box */}
            {currentResult && (
              <div className="p-4 sm:p-5 rounded-xl bg-[#151822] border border-[#363d52] space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {currentResult.score >= 72 ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                    )}
                    <span className="font-bold text-white text-sm">{currentResult.verdict}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#243451] text-[#8ab4f8] text-xs font-extrabold">
                      {currentResult.score} / 100 điểm
                    </span>
                    {currentResult.xpAwarded > 0 && (
                      <span className="px-2 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">
                        +{currentResult.xpAwarded} XP
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-zinc-200 leading-relaxed">{currentResult.feedbackVi}</p>

                {/* Natural Native Reference */}
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[11px] font-bold text-emerald-300 uppercase">
                      Bản dịch tự nhiên tham khảo
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(activeSentence.target, lang)}
                      className="text-[11px] font-semibold text-emerald-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> Nghe
                    </button>
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {currentResult.naturalVersion}
                  </div>
                  {direction === "vi_to_target" && activeSentence.phonetic && (
                    <div className="text-xs font-mono text-emerald-200/80">
                      {activeSentence.phonetic}
                    </div>
                  )}
                </div>

                {/* Grammar / Usage Tip */}
                <div className="p-3 rounded-lg bg-[#1c202d] border border-[#2d3347] text-xs text-zinc-300 flex items-start gap-2">
                  <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{currentResult.grammarTipVi}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
