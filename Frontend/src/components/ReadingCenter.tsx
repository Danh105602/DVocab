"use client";

import { useEffect, useState } from "react";
import { BookOpen, Volume2, CheckCircle2, Sparkles, Languages, Eye, EyeOff } from "lucide-react";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { LANG_META, type LanguageCode, type ReadingGlossaryEntryDto, type ReadingPassageDto } from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode | "all";
  onStreakUpdated: () => void;
}

export default function ReadingCenter({ activeLanguage, onStreakUpdated }: Props) {
  const [passages, setPassages] = useState<ReadingPassageDto[]>([]);
  const [selected, setSelected] = useState<ReadingPassageDto | null>(null);
  const [selectedGlossary, setSelectedGlossary] = useState<ReadingGlossaryEntryDto | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showPhonetic, setShowPhonetic] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{
    correctCount: number;
    totalQuestions: number;
    scorePercent: number;
    xpAwarded: number;
  } | null>(null);
  const [startTime, setStartTime] = useState(Date.now());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getReadingPassages(activeLanguage)
      .then((data) => {
        setPassages(data);
        setSelected(data[0] || null);
        setAnswers({});
        setResult(null);
        setSelectedGlossary(null);
        setStartTime(Date.now());
      })
      .finally(() => setLoading(false));
  }, [activeLanguage]);

  function selectPassage(p: ReadingPassageDto) {
    setSelected(p);
    setAnswers({});
    setResult(null);
    setSelectedGlossary(null);
    setShowTranslation(false);
    setStartTime(Date.now());
  }

  async function handleSubmit() {
    if (!selected) return;
    const duration = Math.max(5, Math.round((Date.now() - startTime) / 1000));
    const res = await api.submitReading(selected.id, answers, duration);
    setResult(res);
    onStreakUpdated();
  }

  function renderInteractiveText(passage: ReadingPassageDto) {
    const text = passage.contentText;
    if (!passage.glossary.length) return <p className="leading-8 text-lg text-slate-100">{text}</p>;

    // Highlight every glossary term so learners can click it for instant lookup
    const escaped = passage.glossary
      .map((g) => g.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .sort((a, b) => b.length - a.length);
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);

    return (
      <p className="leading-9 text-lg text-slate-100">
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
                  speakText(match.word, passage.languageCode, 0.95);
                }}
                className={`inline px-1.5 py-0.5 mx-0.5 rounded-lg border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-300"
                    : "bg-indigo-500/20 text-indigo-200 border-indigo-400/70 hover:bg-indigo-500/35"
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

  if (loading) {
    return <div className="p-8 text-center text-slate-400">Đang tải bài đọc hiểu...</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Passage Selector */}
      <div className="lg:col-span-4 space-y-3">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          Thư viện Đọc hiểu ({passages.length})
        </h2>
        {passages.map((p) => {
          const lang = LANG_META[p.languageCode];
          const isSel = selected?.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPassage(p)}
              className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                isSel
                  ? "bg-indigo-600/20 border-indigo-500 shadow-lg"
                  : "bg-slate-900/70 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${lang.badge}`}>
                  {lang.emoji} {lang.name}
                </span>
                <span className="text-xs text-slate-400">{p.levelTag} · ~{p.estimatedMinutes} phút</span>
              </div>
              <h3 className="font-bold text-slate-100">{p.title}</h3>
              <p className="text-xs text-slate-400 mt-1">Chủ đề: {p.topic} · +{p.xpReward} XP</p>
            </button>
          );
        })}
      </div>

      {/* Active Reading Area */}
      <div className="lg:col-span-8 space-y-5">
        {selected ? (
          <>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold border ${LANG_META[selected.languageCode].badge}`}>
                      {LANG_META[selected.languageCode].emoji} {LANG_META[selected.languageCode].name} · {selected.levelTag}
                    </span>
                    <span className="text-xs text-slate-400">Chạm vào từ gạch chân để tra nghĩa & nghe</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white">{selected.title}</h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(selected.contentText, selected.languageCode, 0.92)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> Nghe toàn bài
                  </button>
                  {selected.phoneticText && (
                    <button
                      type="button"
                      onClick={() => setShowPhonetic((v) => !v)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      <Languages className="w-4 h-4" /> {showPhonetic ? "Ẩn phiên âm" : "Hiện phiên âm"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowTranslation((v) => !v)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                  >
                    {showTranslation ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {showTranslation ? "Ẩn bản dịch" : "Xem bản dịch"}
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800">
                {renderInteractiveText(selected)}
              </div>

              {/* Instant Word Lookup Popover */}
              {selectedGlossary && (
                <div className="p-4 rounded-xl bg-indigo-950/60 border border-indigo-500/40 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-white">{selectedGlossary.word}</span>
                      <span className="font-mono text-xs text-indigo-300">{selectedGlossary.phonetic}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">{selectedGlossary.partOfSpeech}</span>
                    </div>
                    <p className="text-sm text-emerald-300 font-medium mt-0.5">{selectedGlossary.meaningVi}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(selectedGlossary.word, selected.languageCode, 0.85)}
                    className="p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {showPhonetic && selected.phoneticText && (
                <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 text-sm text-indigo-200/90 font-mono leading-relaxed">
                  {selected.phoneticText}
                </div>
              )}

              {showTranslation && (
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-700/40 text-sm text-emerald-100 leading-relaxed">
                  <strong className="text-emerald-300 block mb-1">Bản dịch tiếng Việt:</strong>
                  {selected.translationVi}
                </div>
              )}
            </div>

            {/* Comprehension Questions */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Câu hỏi Đọc hiểu
              </h3>

              {selected.questions.map((q, qIdx) => {
                const chosen = answers[q.id];
                return (
                  <div key={q.id} className="space-y-2.5 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                    <p className="font-semibold text-slate-100">
                      Câu {qIdx + 1}: {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = chosen === oIdx;
                        let style = "bg-slate-900 border-slate-700 text-slate-200 hover:border-indigo-500";
                        if (result) {
                          if (oIdx === q.correctIndex)
                            style = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                          else if (isPicked && oIdx !== q.correctIndex)
                            style = "bg-rose-500/20 border-rose-500 text-rose-200";
                        } else if (isPicked) {
                          style = "bg-indigo-600/30 border-indigo-400 text-white";
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={!!result}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {result && (
                      <p className="text-xs text-amber-300/90 mt-2">💡 Giải thích: {q.explanationVi}</p>
                    )}
                  </div>
                );
              })}

              {!result ? (
                <button
                  type="button"
                  disabled={Object.keys(answers).length < selected.questions.length}
                  onClick={handleSubmit}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white font-bold transition-all cursor-pointer"
                >
                  Nộp bài Đọc hiểu & Nhận XP
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-emerald-400" />
                    <div>
                      <p className="font-bold text-emerald-300">
                        Đúng {result.correctCount}/{result.totalQuestions} câu ({result.scorePercent}%)
                      </p>
                      <p className="text-xs text-slate-300">Bạn vừa nhận +{result.xpAwarded} XP và giữ vững chuỗi Streak!</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="p-8 text-center text-slate-400 rounded-2xl border border-slate-800">
            Chưa có bài đọc cho ngôn ngữ này.
          </div>
        )}
      </div>
    </div>
  );
}
