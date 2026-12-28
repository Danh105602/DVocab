"use client";

import { useEffect, useState } from "react";
import { Award, Clock, Volume2, CheckCircle2, XCircle, Play, RotateCcw } from "lucide-react";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { LANG_META, type ExamDetailDto, type ExamResultDto, type ExamSummaryDto, type LanguageCode } from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode | "all";
  onStreakUpdated: () => void;
}

export default function ExamCenter({ activeLanguage, onStreakUpdated }: Props) {
  const [exams, setExams] = useState<ExamSummaryDto[]>([]);
  const [activeExam, setActiveExam] = useState<ExamDetailDto | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState<ExamResultDto | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.getExams(activeLanguage).then(setExams);
  }, [activeLanguage]);

  useEffect(() => {
    if (!activeExam || result || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeExam, result, secondsLeft]);

  async function startExam(examId: string) {
    const detail = await api.getExamDetail(examId);
    setActiveExam(detail);
    setAnswers({});
    setResult(null);
    setSecondsLeft(detail.summary.durationMinutes * 60);
    setStartedAt(Date.now());
  }

  async function handleSubmit() {
    if (!activeExam) return;
    setSubmitting(true);
    try {
      const elapsed = Math.max(5, Math.round((Date.now() - startedAt) / 1000));
      const res = await api.submitExam(activeExam.summary.id, answers, elapsed);
      setResult(res);
      onStreakUpdated();
      api.getExams(activeLanguage).then(setExams);
    } finally {
      setSubmitting(false);
    }
  }

  const fmtTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  if (activeExam) {
    const lang = LANG_META[activeExam.summary.languageCode];
    return (
      <div className="space-y-5 max-w-4xl mx-auto">
        {/* Exam Header Bar */}
        <div className="sticky top-2 z-10 rounded-2xl border border-slate-700 bg-slate-900/95 backdrop-blur p-4 flex flex-wrap items-center justify-between gap-3 shadow-xl">
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${lang.badge}`}>
                {lang.emoji} {activeExam.summary.examType} · {activeExam.summary.levelTag}
              </span>
              <h2 className="font-bold text-white">{activeExam.summary.title}</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Đã trả lời {Object.keys(answers).length} / {activeExam.questions.length} câu · Điểm đạt: {activeExam.summary.passScorePercent}%
            </p>
          </div>
          <div className="flex items-center gap-3">
            {!result && (
              <div className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono font-bold text-sm border ${secondsLeft < 60 ? "bg-rose-500/20 border-rose-500 text-rose-300" : "bg-slate-800 border-slate-700 text-amber-300"}`}>
                <Clock className="w-4 h-4" />
                {fmtTime(secondsLeft)}
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setActiveExam(null);
                setResult(null);
              }}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
            >
              Thoát phòng thi
            </button>
          </div>
        </div>

        {/* Result Banner */}
        {result && (
          <div className={`rounded-2xl border p-6 ${result.passed ? "bg-emerald-500/15 border-emerald-500/50" : "bg-amber-500/15 border-amber-500/50"}`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className={`text-2xl font-extrabold ${result.passed ? "text-emerald-300" : "text-amber-300"}`}>
                  {result.passed ? "🎉 CHÚC MỪNG! BẠN ĐÃ ĐẠT KỲ THI!" : "💪 CHƯA ĐẠT — CỐ GẮNG LẦN SAU NHÉ!"}
                </h3>
                <p className="text-slate-200 mt-1">
                  Điểm số: <strong>{result.scorePercent}%</strong> ({result.earnedPoints}/{result.totalPoints} điểm) · Thưởng <strong>+{result.xpAwarded} XP</strong> & <strong>+{result.gemsAwarded} Gems</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam(activeExam.summary.id)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Thi lại
              </button>
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="space-y-4">
          {activeExam.questions.map((q, idx) => {
            const feedback = result?.details.find((d) => d.questionId === q.id);
            const picked = answers[q.id];
            return (
              <div key={q.id} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Phần {q.section} · Câu {idx + 1} ({q.points}đ)
                  </span>
                  {feedback && (
                    <span className={`flex items-center gap-1 text-xs font-bold ${feedback.isCorrect ? "text-emerald-400" : "text-rose-400"}`}>
                      {feedback.isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {feedback.earnedPoints}/{feedback.maxPoints}đ
                    </span>
                  )}
                </div>

                {q.audioText && (
                  <div className="p-3 rounded-xl bg-indigo-950/50 border border-indigo-500/30 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => speakText(q.audioText!, activeExam.summary.languageCode, 0.92)}
                      className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe câu hỏi âm thanh
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(q.audioText!, activeExam.summary.languageCode, 0.72)}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Nghe chậm 0.75x
                    </button>
                  </div>
                )}

                {q.passageExcerpt && (
                  <blockquote className="p-3.5 rounded-xl bg-slate-950/70 border-l-4 border-indigo-500 text-slate-200 italic text-sm">
                    “{q.passageExcerpt}”
                  </blockquote>
                )}

                <p className="font-semibold text-white text-base">{q.prompt}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isPicked = picked === opt;
                    let cls = "bg-slate-950/70 border-slate-700/80 text-slate-200 hover:border-indigo-500";
                    if (feedback) {
                      if (opt === feedback.correctAnswer)
                        cls = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                      else if (isPicked && !feedback.isCorrect)
                        cls = "bg-rose-500/20 border-rose-500 text-rose-200";
                    } else if (isPicked) {
                      cls = "bg-indigo-600/30 border-indigo-400 text-white";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={!!result}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {feedback && (
                  <p className="text-xs text-amber-300/90 pt-1">💡 {feedback.explanationVi}</p>
                )}
              </div>
            );
          })}
        </div>

        {!result && (
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-base shadow-lg cursor-pointer"
          >
            {submitting ? "Đang chấm điểm..." : "Nộp bài thi & Xem kết quả chi tiết"}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-400" />
            Phòng Thi Chuẩn Hóa (IELTS · TOPIK · HSK · Goethe)
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Thi thử có đồng hồ đếm ngược, tích hợp câu hỏi Nghe – Từ vựng – Đọc hiểu – Ngữ pháp và cộng XP/Gems giữ chuỗi.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {exams.map((exam) => {
          const lang = LANG_META[exam.languageCode];
          return (
            <div
              key={exam.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between hover:border-indigo-500/50 transition-all shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${lang.badge}`}>
                    {lang.emoji} {exam.examType} · {exam.levelTag}
                  </span>
                  {exam.bestScorePercent != null && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Cao nhất: {exam.bestScorePercent}%
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{exam.title}</h3>
                <p className="text-sm text-slate-400 mt-1.5">{exam.description}</p>
                <div className="flex flex-wrap gap-3 text-xs text-slate-300 mt-4">
                  <span>⏱ {exam.durationMinutes} phút</span>
                  <span>📝 {exam.questionCount} câu hỏi</span>
                  <span>🎯 Đạt ≥ {exam.passScorePercent}%</span>
                  <span className="text-amber-300 font-semibold">⚡ +{exam.xpReward} XP</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => startExam(exam.id)}
                className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" /> Bắt đầu làm bài thi
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
