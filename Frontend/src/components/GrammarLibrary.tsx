"use client";

import { useMemo, useState } from "react";
import {
  BookMarked,
  Volume2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { GRAMMAR_CATALOG, type GrammarLesson } from "@/data/grammarCatalog";
import { speakText } from "@/lib/speech";
import { recordMistake } from "@/lib/mistakes";
import { api } from "@/lib/api";
import type { LanguageCode } from "@/lib/types";

interface Props {
  initialLanguage?: LanguageCode;
  initialLevel?: string;
  onStreakUpdated?: () => void;
}

const LANGS: { code: LanguageCode; name: string; cert: string }[] = [
  { code: "en", name: "Tiếng Anh", cert: "CEFR A1 → C2" },
  { code: "zh", name: "Tiếng Trung", cert: "HSK 1 → HSK 6" },
  { code: "ko", name: "Tiếng Hàn", cert: "TOPIK 1 → 6" },
  { code: "de", name: "Tiếng Đức", cert: "Goethe A1 → C2" },
];

export default function GrammarLibrary({
  initialLanguage = "en",
  initialLevel,
  onStreakUpdated,
}: Props) {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(initialLanguage);
  const lessonsForLang = useMemo(
    () => GRAMMAR_CATALOG.filter((l) => l.languageCode === selectedLang),
    [selectedLang]
  );

  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    const match = GRAMMAR_CATALOG.find(
      (l) =>
        l.languageCode === initialLanguage &&
        (!initialLevel || l.levelTag.toLowerCase() === initialLevel.toLowerCase())
    );
    return match?.id || GRAMMAR_CATALOG[0].id;
  });

  const activeLesson: GrammarLesson = useMemo(() => {
    const found = lessonsForLang.find((l) => l.id === selectedLessonId);
    return found || lessonsForLang[0];
  }, [lessonsForLang, selectedLessonId]);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [xpBanner, setXpBanner] = useState<string | null>(null);

  function switchLang(code: LanguageCode) {
    setSelectedLang(code);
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

    // Check if all quiz questions in this lesson are answered
    const allAnswered = activeLesson.quiz.every(
      (_, i) => i === qIdx || answers[`${activeLesson.id}-${i}`] !== undefined
    );
    if (allAnswered && !completedIds.includes(activeLesson.id)) {
      setCompletedIds((prev) => [...prev, activeLesson.id]);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
          <BookMarked className="w-6 h-6 shrink-0" />
          Thư viện Ngữ pháp Chuẩn Quốc tế (24 cấp độ)
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Công thức cô đọng, cảnh báo lỗi sai người Việt hay gặp, ví dụ có giọng đọc chuẩn và bài tập kiểm tra ngay tại chỗ.
        </p>
      </div>

      {/* 4 Language Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {LANGS.map((l) => {
          const active = selectedLang === l.code;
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
                <div className="text-[11px] text-zinc-400 truncate">{l.cert}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Layout: 6 Level List + Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2">
          {lessonsForLang.map((lesson) => {
            const active = lesson.id === activeLesson.id;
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
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#3b66f5]/25 text-[#93b8fa] text-[11px] font-bold">
                      {lesson.levelTag}
                    </span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                  <div className="font-semibold text-white text-sm mt-1 truncate">{lesson.title}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Lesson Detail */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <FlagIcon code={activeLesson.languageCode} className="w-6 h-4 rounded-[2px]" />
                <span className="px-2.5 py-0.5 rounded-md bg-[#3b66f5] text-white text-xs font-bold">
                  {activeLesson.levelTag}
                </span>
                <span className="text-xs text-zinc-400">Ngữ pháp trọng tâm</span>
              </div>
              <h2 className="text-xl font-bold text-white mt-2">{activeLesson.title}</h2>
              <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">{activeLesson.summaryVi}</p>
            </div>

            {/* Formula Box */}
            <div className="p-4 rounded-xl bg-[#141518] border border-[#3d5b8c] space-y-1">
              <div className="text-[11px] uppercase tracking-wider font-bold text-[#8ab4f8]">
                Công thức chuẩn
              </div>
              <div className="font-mono text-sm sm:text-base font-bold text-white">
                {activeLesson.formula}
              </div>
            </div>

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
                Ví dụ thực tế (Bấm để nghe phát âm chuẩn)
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
      </div>
    </div>
  );
}
