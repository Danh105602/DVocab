"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookMarked,
  Volume2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Search,
  ListChecks,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { GRAMMAR_CATALOG, type GrammarLesson } from "@/data/grammarCatalog";
import { speakText } from "@/lib/speech";
import { recordMistake } from "@/lib/mistakes";
import { api } from "@/lib/api";
import { useDVocab } from "@/context/DVocabContext";
import { LANG_META, type LanguageCode } from "@/lib/types";

interface Props {
  initialLanguage?: LanguageCode;
  initialLevel?: string;
  onStreakUpdated?: () => void;
}

const LANGS: { code: LanguageCode; name: string; cert: string }[] = [
  { code: "en", name: "Tiếng Anh", cert: "CEFR A1 → C2" },
  { code: "zh", name: "Tiếng Trung", cert: "HSK 1 → HSK 6+" },
  { code: "ko", name: "Tiếng Hàn", cert: "TOPIK 1 → 6" },
  { code: "de", name: "Tiếng Đức", cert: "Goethe A1 → C2" },
];

const COMPLETED_STORAGE_KEY = "dvocab_grammar_completed_v2";

export default function GrammarLibrary({
  initialLanguage = "en",
  initialLevel,
  onStreakUpdated,
}: Props) {
  const { selectedLanguage } = useDVocab();
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(initialLanguage);
  const [selectedLevel, setSelectedLevel] = useState<string>(initialLevel || "ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const lessonsForLang = useMemo(
    () => GRAMMAR_CATALOG.filter((l) => l.languageCode === selectedLang),
    [selectedLang]
  );

  const levelsForLang = useMemo(() => {
    const map = new Map<string, number>();
    for (const l of lessonsForLang) {
      map.set(l.levelTag, (map.get(l.levelTag) || 0) + 1);
    }
    return Array.from(map.entries());
  }, [lessonsForLang]);

  const categoriesForLang = useMemo(() => {
    const set = new Set<string>();
    for (const l of lessonsForLang) set.add(l.category);
    return Array.from(set);
  }, [lessonsForLang]);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lessonsForLang.filter((l) => {
      if (selectedLevel !== "ALL" && l.levelTag.toLowerCase() !== selectedLevel.toLowerCase()) {
        return false;
      }
      if (selectedCategory !== "ALL" && l.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        l.title.toLowerCase().includes(q) ||
        l.formula.toLowerCase().includes(q) ||
        l.summaryVi.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q) ||
        l.levelTag.toLowerCase().includes(q)
      );
    });
  }, [lessonsForLang, selectedLevel, selectedCategory, query]);

  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    const match = GRAMMAR_CATALOG.find(
      (l) =>
        l.languageCode === initialLanguage &&
        (!initialLevel || l.levelTag.toLowerCase() === initialLevel.toLowerCase())
    );
    return match?.id || GRAMMAR_CATALOG[0].id;
  });

  const activeLesson: GrammarLesson = useMemo(() => {
    const found = filteredLessons.find((l) => l.id === selectedLessonId);
    return found || filteredLessons[0] || lessonsForLang[0];
  }, [filteredLessons, lessonsForLang, selectedLessonId]);

  const activeIdx = useMemo(
    () => filteredLessons.findIndex((l) => l.id === activeLesson?.id),
    [filteredLessons, activeLesson]
  );

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [xpBanner, setXpBanner] = useState<string | null>(null);

  // Load persisted progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  function markCompleted(lessonId: string) {
    setCompletedIds((prev) => {
      if (prev.includes(lessonId)) return prev;
      const next = [...prev, lessonId];
      try {
        localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function switchLang(code: LanguageCode) {
    setSelectedLang(code);
    setSelectedLevel("ALL");
    setSelectedCategory("ALL");
    setQuery("");
    const first = GRAMMAR_CATALOG.find((l) => l.languageCode === code);
    if (first) setSelectedLessonId(first.id);
    setXpBanner(null);
  }

  async function handleSelectOption(qIdx: number, optIdx: number) {
    const key = `${activeLesson.id}-${qIdx}`;
    if (answers[key] !== undefined) return;

    const q = activeLesson.quiz[qIdx];
    const isCorrect = optIdx === q.correctIndex;
    setAnswers((prev) => ({ ...prev, [key]: optIdx }));

    if (!isCorrect) {
      recordMistake({
        languageCode: activeLesson.languageCode,
        source: "grammar",
        prompt: `[Ngữ pháp ${activeLesson.levelTag}] ${q.question}`,
        yourAnswer: q.options[optIdx],
        correctAnswer: q.options[q.correctIndex],
        explanationVi: q.explanationVi,
      });
    }

    const allAnswered = activeLesson.quiz.every(
      (_, i) => i === qIdx || answers[`${activeLesson.id}-${i}`] !== undefined
    );
    if (allAnswered && !completedIds.includes(activeLesson.id)) {
      markCompleted(activeLesson.id);
      try {
        await api.completeSession({
          languageCode: activeLesson.languageCode,
          mode: "Quiz",
          scorePercent: isCorrect ? 100 : 70,
          durationSeconds: 90,
          itemsCount: activeLesson.quiz.length,
        });
        setXpBanner(`🎉 Hoàn thành chủ điểm ngữ pháp ${activeLesson.levelTag}! Đã cộng XP & giữ chuỗi Streak.`);
        onStreakUpdated?.();
      } catch {
        // ignore
      }
    }
  }

  const completedInLang = lessonsForLang.filter((l) => completedIds.includes(l.id)).length;
  const progressPct = Math.round((completedInLang / Math.max(1, lessonsForLang.length)) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
            <BookMarked className="w-6 h-6 shrink-0" />
            Thư viện Ngữ pháp {selectedLanguage ? `${LANG_META[selectedLang].name} (${lessonsForLang.length} chuyên đề)` : `Toàn diện (${GRAMMAR_CATALOG.length} chuyên đề · 4 Ngôn ngữ)`}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Đầy đủ lộ trình từ nhập môn đến thành thạo (A1→C2 · HSK 1→6+ · TOPIK 1→6 · Goethe A1→C2) với công thức, bảng quy tắc, cảnh báo lỗi sai, ví dụ giọng đọc chuẩn và bài tập kiểm tra.
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-xl bg-[#1e1f24] border border-[#2c2e36] min-w-[240px] space-y-1.5">
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="text-zinc-400 font-semibold">Tiến độ ngôn ngữ này</span>
            <span className="font-bold text-[#8ab4f8] shrink-0">
              {completedInLang}/{lessonsForLang.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[#2a2c34] overflow-hidden">
            <div
              className="h-full bg-[#3b66f5] rounded-full transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 4 Language Tabs (only shown when no workspace language is locked) */}
      {!selectedLanguage && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {LANGS.map((l) => {
            const active = selectedLang === l.code;
            const total = GRAMMAR_CATALOG.filter((g) => g.languageCode === l.code).length;
            return (
              <button
                key={l.code}
                type="button"
                onClick={() => switchLang(l.code)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                  active
                    ? "bg-[#243451] border-[#4b7bec] text-white"
                    : "bg-[#1e1f24] border-[#2c2e36] text-zinc-300 hover:border-[#4b6cb7]"
                }`}
              >
                <FlagIcon code={l.code} className="w-7 h-5 rounded-[3px] shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-sm truncate">{l.name}</div>
                  <div className="text-[11px] text-zinc-400 truncate">
                    {l.cert} · {total} bài
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Filter Bar: Search + Level Tabs + Category Filter */}
      <div className="p-4 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm nhanh chuyên đề ngữ pháp (vd: bị động, điều kiện, 把, Dativ, kính ngữ, đảo ngữ...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-sm text-white outline-none"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-xs font-semibold text-zinc-200 outline-none cursor-pointer"
          >
            <option value="ALL">Tất cả nhóm chủ đề ({lessonsForLang.length})</option>
            {categoriesForLang.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Level Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedLevel("ALL")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
              selectedLevel === "ALL"
                ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                : "bg-[#14151a] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
            }`}
          >
            Tất cả cấp độ ({lessonsForLang.length})
          </button>
          {levelsForLang.map(([lvl, count]) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setSelectedLevel(lvl);
                const firstInLvl = lessonsForLang.find((l) => l.levelTag === lvl);
                if (firstInLvl) setSelectedLessonId(firstInLvl.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                selectedLevel.toLowerCase() === lvl.toLowerCase()
                  ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                  : "bg-[#14151a] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
              }`}
            >
              {lvl} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout: Lesson List + Lesson Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2 lg:max-h-[780px] lg:overflow-y-auto lg:pr-1">
          {filteredLessons.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center text-xs text-zinc-400">
              Không tìm thấy chuyên đề phù hợp với từ khóa &quot;{query}&quot;.
            </div>
          ) : (
            filteredLessons.map((lesson, idx) => {
              const active = lesson.id === activeLesson?.id;
              const done = completedIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(lesson.id);
                    setXpBanner(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? "bg-[#243451] border-[#4b7bec]"
                      : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-mono text-zinc-400">#{idx + 1}</span>
                      <span className="px-2 py-0.5 rounded bg-[#3b66f5]/25 text-[#93b8fa] text-[10px] font-bold">
                        {lesson.levelTag}
                      </span>
                      <span className="text-[10px] text-zinc-400 truncate">{lesson.category}</span>
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                    </div>
                    <div className="font-semibold text-white text-sm mt-1 line-clamp-2">
                      {lesson.title}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
                </button>
              );
            })
          )}
        </div>

        {/* Lesson Detail */}
        {activeLesson && (
          <div className="lg:col-span-8 space-y-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <FlagIcon code={activeLesson.languageCode} className="w-6 h-4 rounded-[2px]" />
                    <span className="px-2.5 py-0.5 rounded-md bg-[#3b66f5] text-white text-xs font-bold">
                      {activeLesson.levelTag}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-[#243451] text-[#93b8fa] text-xs font-semibold">
                      {activeLesson.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mt-2">{activeLesson.title}</h2>
                  <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">{activeLesson.summaryVi}</p>
                </div>

                {/* Prev / Next Navigation */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={activeIdx <= 0}
                    onClick={() => {
                      if (activeIdx > 0) {
                        setSelectedLessonId(filteredLessons[activeIdx - 1].id);
                        setXpBanner(null);
                      }
                    }}
                    className="p-2 rounded-lg bg-[#252833] hover:bg-[#323644] disabled:opacity-40 text-zinc-200 border border-[#323646] cursor-pointer disabled:cursor-default"
                    title="Chuyên đề trước"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={activeIdx < 0 || activeIdx >= filteredLessons.length - 1}
                    onClick={() => {
                      if (activeIdx >= 0 && activeIdx < filteredLessons.length - 1) {
                        setSelectedLessonId(filteredLessons[activeIdx + 1].id);
                        setXpBanner(null);
                      }
                    }}
                    className="p-2 rounded-lg bg-[#252833] hover:bg-[#323644] disabled:opacity-40 text-zinc-200 border border-[#323646] cursor-pointer disabled:cursor-default"
                    title="Chuyên đề tiếp theo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Formula Box */}
              <div className="p-4 rounded-xl bg-[#141518] border border-[#3d5b8c] space-y-1">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#8ab4f8]">
                  Công thức &amp; Cấu trúc chuẩn
                </div>
                <div className="font-mono text-sm sm:text-base font-bold text-white leading-relaxed">
                  {activeLesson.formula}
                </div>
              </div>

              {/* Sub-points Key Rules Breakdown */}
              {activeLesson.subPoints && activeLesson.subPoints.length > 0 && (
                <div className="p-4 rounded-xl bg-[#1a1c22] border border-[#2f3340] space-y-2.5">
                  <div className="text-xs font-bold text-[#8ab4f8] flex items-center gap-1.5 uppercase tracking-wider">
                    <ListChecks className="w-4 h-4" /> Quy tắc chi tiết &amp; Mẹo áp dụng nhanh
                  </div>
                  <div className="space-y-2">
                    {activeLesson.subPoints.map((sp, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-lg bg-[#14161c] border border-[#2a2d38] space-y-0.5"
                      >
                        <div className="text-xs font-bold text-white">{sp.rule}</div>
                        <div className="text-xs text-zinc-300">{sp.noteVi}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Common Mistake vs Correct */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Lỗi sai hay gặp cần tránh
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-200">
                    <span className="font-bold block mb-0.5">❌ Sai:</span>
                    {activeLesson.commonMistake.wrong}
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-200">
                    <span className="font-bold block mb-0.5">✅ Đúng:</span>
                    {activeLesson.commonMistake.right}
                  </div>
                </div>
                <div className="text-xs text-zinc-300">{activeLesson.commonMistake.noteVi}</div>
              </div>

              {/* Audio Examples */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  Ví dụ thực tế (Bấm loa để nghe phát âm chuẩn)
                </div>
                {activeLesson.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#1a1b20] border border-[#2c2e36] flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="text-sm font-semibold text-white">{ex.sentence}</div>
                      {ex.phonetic && (
                        <div className="text-xs font-mono text-[#8ab4f8]">{ex.phonetic}</div>
                      )}
                      <div className="text-xs text-zinc-400">{ex.meaningVi}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(ex.sentence, activeLesson.languageCode, 0.92)}
                      className="p-2 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white shrink-0 cursor-pointer"
                      title="Nghe câu ví dụ"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Interactive Quiz */}
              <div className="space-y-3 pt-2 border-t border-[#2c2e36]">
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Thực hành nhanh (Câu sai tự lưu vào Sổ tay lỗi sai)
                </div>

                {xpBanner && (
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-200 text-xs font-semibold">
                    {xpBanner}
                  </div>
                )}

                {activeLesson.quiz.map((q, qIdx) => {
                  const key = `${activeLesson.id}-${qIdx}`;
                  const chosen = answers[key];
                  const answered = chosen !== undefined;
                  return (
                    <div key={key} className="p-4 rounded-xl bg-[#1a1b20] border border-[#2c2e36] space-y-2.5">
                      <div className="text-sm font-semibold text-white">
                        Câu {qIdx + 1}: {q.question}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          let cls = "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b7bec] text-zinc-100";
                          if (answered) {
                            if (oIdx === q.correctIndex) cls = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                            else if (oIdx === chosen) cls = "bg-rose-500/20 border-rose-500 text-rose-200";
                            else cls = "bg-[#1e1f24]/60 border-[#2c2e36] text-zinc-500";
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={answered}
                              onClick={() => handleSelectOption(qIdx, oIdx)}
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-all cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${cls}`}
                            >
                              <span>{opt}</span>
                              {answered && oIdx === q.correctIndex && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                              {answered && oIdx === chosen && oIdx !== q.correctIndex && <XCircle className="w-4 h-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="text-xs text-zinc-300 bg-[#141518] p-2.5 rounded-lg border border-[#2c2e36]">
                          💡 {q.explanationVi}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
