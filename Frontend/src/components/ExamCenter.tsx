"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Award,
  Clock,
  Volume2,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Shuffle,
  Flag,
  Headphones,
  BookOpen,
  PenTool,
  Layers,
  History,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import FlagIcon from "./FlagIcon";
import {
  LANG_META,
  type ExamAttemptSummaryDto,
  type ExamDetailDto,
  type ExamQuestionDto,
  type ExamResultDto,
  type ExamSummaryDto,
  type LanguageCode,
} from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode | "all";
  onStreakUpdated: () => void;
}

const LANG_TRACKS: {
  code: LanguageCode;
  name: string;
  system: string;
  levels: { tag: string; cert: string; desc: string }[];
}[] = [
  {
    code: "en",
    name: "Tiếng Anh",
    system: "Cambridge CEFR & IELTS",
    levels: [
      { tag: "A1", cert: "Cambridge A1", desc: "Nền tảng cơ bản" },
      { tag: "A2", cert: "Cambridge A2 KET", desc: "Giao tiếp đời sống" },
      { tag: "B1", cert: "Cambridge B1 PET", desc: "Trung cấp độc lập" },
      { tag: "B2", cert: "IELTS 6.5 / FCE", desc: "Trung cao cấp" },
      { tag: "C1", cert: "IELTS 8.0 / CAE", desc: "Học thuật cao cấp" },
      { tag: "C2", cert: "Cambridge C2 CPE", desc: "Thành thạo bản xứ" },
    ],
  },
  {
    code: "zh",
    name: "Tiếng Trung",
    system: "Chứng chỉ HSK 1 → 6",
    levels: [
      { tag: "HSK 1", cert: "HSK Cấp 1", desc: "150 từ · Sơ cấp I" },
      { tag: "HSK 2", cert: "HSK Cấp 2", desc: "300 từ · Sơ cấp II" },
      { tag: "HSK 3", cert: "HSK Cấp 3", desc: "600 từ · Trung cấp I" },
      { tag: "HSK 4", cert: "HSK Cấp 4", desc: "1.200 từ · Trung cấp II" },
      { tag: "HSK 5", cert: "HSK Cấp 5", desc: "2.500 từ · Cao cấp I" },
      { tag: "HSK 6", cert: "HSK Cấp 6", desc: "5.000 từ · Cao cấp II" },
    ],
  },
  {
    code: "ko",
    name: "Tiếng Hàn",
    system: "Chứng chỉ TOPIK I & II",
    levels: [
      { tag: "TOPIK 1", cert: "TOPIK I · Cấp 1", desc: "Sơ cấp nền tảng" },
      { tag: "TOPIK 2", cert: "TOPIK I · Cấp 2", desc: "Sơ cấp hoàn chỉnh" },
      { tag: "TOPIK 3", cert: "TOPIK II · Cấp 3", desc: "Trung cấp I" },
      { tag: "TOPIK 4", cert: "TOPIK II · Cấp 4", desc: "Trung cấp II & Công sở" },
      { tag: "TOPIK 5", cert: "TOPIK II · Cấp 5", desc: "Cao cấp I" },
      { tag: "TOPIK 6", cert: "TOPIK II · Cấp 6", desc: "Cao cấp II tinh thông" },
    ],
  },
  {
    code: "de",
    name: "Tiếng Đức",
    system: "Goethe-Zertifikat A1 → C2",
    levels: [
      { tag: "A1", cert: "Start Deutsch 1", desc: "Goethe A1 cơ bản" },
      { tag: "A2", cert: "Goethe A2", desc: "Giao tiếp sinh hoạt" },
      { tag: "B1", cert: "Goethe B1", desc: "Định cư / Du học nghề" },
      { tag: "B2", cert: "Goethe B2", desc: "Công việc & Đại học" },
      { tag: "C1", cert: "Goethe C1 / TestDaF", desc: "Học thuật chuyên sâu" },
      { tag: "C2", cert: "Goethe C2 GDS", desc: "Trình độ bản xứ" },
    ],
  },
];

const SECTION_META: Record<
  ExamQuestionDto["section"],
  { label: string; icon: React.ComponentType<{ className?: string }>; cls: string }
> = {
  Listening: { label: "Nghe hiểu", icon: Headphones, cls: "text-sky-300 bg-sky-500/15 border-sky-500/30" },
  Vocabulary: { label: "Từ vựng", icon: Layers, cls: "text-indigo-300 bg-indigo-500/15 border-indigo-500/30" },
  Reading: { label: "Đọc hiểu", icon: BookOpen, cls: "text-emerald-300 bg-emerald-500/15 border-emerald-500/30" },
  Writing: { label: "Viết / Ngữ pháp", icon: PenTool, cls: "text-amber-300 bg-amber-500/15 border-amber-500/30" },
};

export default function ExamCenter({ activeLanguage, onStreakUpdated }: Props) {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(
    activeLanguage === "all" ? "en" : activeLanguage
  );
  const currentTrack = useMemo(
    () => LANG_TRACKS.find((t) => t.code === selectedLang) || LANG_TRACKS[0],
    [selectedLang]
  );
  const [selectedLevel, setSelectedLevel] = useState<string>(currentTrack.levels[0].tag);
  const [genCount, setGenCount] = useState<number>(12);

  const [allLangExams, setAllLangExams] = useState<ExamSummaryDto[]>([]);
  const [attempts, setAttempts] = useState<ExamAttemptSummaryDto[]>([]);
  const [generating, setGenerating] = useState(false);

  // Active Exam Room State
  const [activeExam, setActiveExam] = useState<ExamDetailDto | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const [sectionFilter, setSectionFilter] = useState<ExamQuestionDto["section"] | "all">("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState<ExamResultDto | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setSelectedLevel(currentTrack.levels[0].tag);
  }, [currentTrack]);

  useEffect(() => {
    api.getExams(selectedLang).then(setAllLangExams).catch(() => {});
    api.getExamAttempts().then(setAttempts).catch(() => {});
  }, [selectedLang]);

  // Countdown timer with automatic submission at 0
  useEffect(() => {
    if (!activeExam || result) return;
    if (secondsLeft <= 0) {
      if (startedAt > 0 && !submitting) {
        handleSubmit();
      }
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExam, result, secondsLeft]);

  const levelExams = useMemo(
    () => allLangExams.filter((e) => e.levelTag === selectedLevel),
    [allLangExams, selectedLevel]
  );

  // Best score per level tag for the selected language
  const bestByLevel = useMemo(() => {
    const map: Record<string, { score: number; passed: boolean }> = {};
    for (const ex of allLangExams) {
      if (ex.bestScorePercent == null) continue;
      const prev = map[ex.levelTag];
      if (!prev || ex.bestScorePercent > prev.score) {
        map[ex.levelTag] = {
          score: ex.bestScorePercent,
          passed: ex.bestScorePercent >= ex.passScorePercent,
        };
      }
    }
    return map;
  }, [allLangExams]);

  async function startExam(examId: string) {
    const detail = await api.getExamDetail(examId);
    enterExamRoom(detail);
  }

  async function handleGenerateExam() {
    setGenerating(true);
    try {
      const detail = await api.generateExam(selectedLang, selectedLevel, genCount);
      enterExamRoom(detail);
      api.getExams(selectedLang).then(setAllLangExams).catch(() => {});
    } finally {
      setGenerating(false);
    }
  }

  function enterExamRoom(detail: ExamDetailDto) {
    setActiveExam(detail);
    setAnswers({});
    setFlagged(new Set());
    setSectionFilter("all");
    setActiveIndex(0);
    setResult(null);
    setSecondsLeft(detail.summary.durationMinutes * 60);
    setStartedAt(Date.now());
  }

  async function handleSubmit() {
    if (!activeExam || submitting) return;
    setSubmitting(true);
    try {
      const elapsed = Math.max(5, Math.round((Date.now() - startedAt) / 1000));
      const res = await api.submitExam(activeExam.summary.id, answers, elapsed);
      setResult(res);
      setSectionFilter("all");
      onStreakUpdated();
      api.getExams(selectedLang).then(setAllLangExams).catch(() => {});
      api.getExamAttempts().then(setAttempts).catch(() => {});
    } finally {
      setSubmitting(false);
    }
  }

  function toggleFlag(qId: string) {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  }

  const fmtTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  /* ==================== ACTIVE EXAM ROOM ==================== */
  if (activeExam) {
    const questions = activeExam.questions;
    const filteredQuestions =
      sectionFilter === "all"
        ? questions
        : questions.filter((q) => q.section === sectionFilter);

    // 4-skill breakdown once submitted
    const skillStats = result
      ? (["Listening", "Vocabulary", "Reading", "Writing"] as const)
          .map((sec) => {
            const qs = questions.filter((q) => q.section === sec);
            if (qs.length === 0) return null;
            const correct = qs.filter(
              (q) => result.details.find((d) => d.questionId === q.id)?.isCorrect
            ).length;
            return {
              section: sec,
              correct,
              total: qs.length,
              pct: Math.round((correct / qs.length) * 100),
            };
          })
          .filter(Boolean)
      : [];

    const answeredCount = Object.keys(answers).length;
    const currentQ = questions[activeIndex] || questions[0];

    return (
      <div className="space-y-5">
        {/* Top Exam Header */}
        <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveExam(null);
                setResult(null);
              }}
              className="p-2 rounded-lg bg-[#272931] hover:bg-[#333642] text-zinc-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <FlagIcon code={activeExam.summary.languageCode} className="w-7 h-5 rounded" />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                  {activeExam.summary.levelTag}
                </span>
                <h2 className="font-bold text-white text-base">{activeExam.summary.title}</h2>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Đã làm {answeredCount}/{questions.length} câu · Điểm đạt chứng nhận: ≥ {activeExam.summary.passScorePercent}%
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {!result && (
              <div
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono font-bold text-sm border ${
                  secondsLeft < 60
                    ? "bg-rose-500/20 border-rose-500 text-rose-300 animate-pulse"
                    : "bg-[#15161a] border-[#2f323c] text-amber-300"
                }`}
              >
                <Clock className="w-4 h-4" />
                {fmtTime(secondsLeft)}
              </div>
            )}
            {!result && (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                {submitting ? "Đang chấm..." : "Nộp bài thi"}
              </button>
            )}
          </div>
        </div>

        {/* Result & 4-Skill Score Breakdown */}
        {result && (
          <div className="space-y-4">
            <div
              className={`rounded-xl border p-6 ${
                result.passed
                  ? "bg-emerald-500/10 border-emerald-500/40"
                  : "bg-amber-500/10 border-amber-500/40"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Kết quả kỳ thi {activeExam.summary.examType} · Hạng {activeExam.summary.levelTag}
                  </div>
                  <h3
                    className={`text-2xl font-extrabold ${
                      result.passed ? "text-emerald-300" : "text-amber-300"
                    }`}
                  >
                    {result.passed
                      ? `🏆 CHÚC MỪNG! BẠN ĐẠT CHUẨN ${activeExam.summary.levelTag}!`
                      : `📚 CHƯA ĐẠT (${result.scorePercent}%) — ÔN THÊM VÀ THI LẠI NHÉ!`}
                  </h3>
                  <p className="text-sm text-zinc-200 mt-1">
                    Tổng điểm: <strong>{result.scorePercent}%</strong> ({result.earnedPoints}/{result.totalPoints} điểm) · Thưởng{" "}
                    <strong className="text-amber-300">+{result.xpAwarded} XP</strong> &amp;{" "}
                    <strong className="text-cyan-300">+{result.gemsAwarded} Gems</strong>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => startExam(activeExam.summary.id)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#272931] hover:bg-[#343742] text-white text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Thi lại đề này
                  </button>
                  <button
                    type="button"
                    disabled={generating}
                    onClick={handleGenerateExam}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold cursor-pointer"
                  >
                    <Shuffle className="w-4 h-4" /> Tạo đề mới cùng hạng {activeExam.summary.levelTag}
                  </button>
                </div>
              </div>

              {/* 4-Skill Score Bars */}
              {skillStats.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/10">
                  {skillStats.map((st) => {
                    if (!st) return null;
                    const meta = SECTION_META[st.section];
                    const Icon = meta.icon;
                    return (
                      <div key={st.section} className="p-3 rounded-xl bg-[#15161a]/80 border border-[#2a2c34]">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="flex items-center gap-1.5 font-semibold text-zinc-200">
                            <Icon className="w-3.5 h-3.5 text-[#8ab4f8]" /> {meta.label}
                          </span>
                          <span className="font-bold text-white">
                            {st.correct}/{st.total} ({st.pct}%)
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#2a2c35] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              st.pct >= 70 ? "bg-emerald-500" : st.pct >= 50 ? "bg-amber-400" : "bg-rose-500"
                            }`}
                            style={{ width: `${Math.max(5, st.pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Full Answer Review List */}
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const fb = result.details.find((d) => d.questionId === q.id);
                const meta = SECTION_META[q.section];
                return (
                  <div key={q.id} className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${meta.cls}`}>
                        Câu {idx + 1} · {meta.label}
                      </span>
                      {fb && (
                        <span
                          className={`flex items-center gap-1 text-xs font-bold ${
                            fb.isCorrect ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {fb.isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                          {fb.isCorrect ? "Đúng" : "Sai"} ({fb.earnedPoints}/{fb.maxPoints}đ)
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-white text-sm">{q.prompt}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-[#15161a] border border-[#2a2c34]">
                        <span className="text-zinc-400">Bạn chọn: </span>
                        <strong className={fb?.isCorrect ? "text-emerald-300" : "text-rose-300"}>
                          {fb?.userAnswer || "(Chưa chọn)"}
                        </strong>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#15161a] border border-emerald-500/30">
                        <span className="text-zinc-400">Đáp án chuẩn: </span>
                        <strong className="text-emerald-300">{fb?.correctAnswer}</strong>
                      </div>
                    </div>
                    {fb?.explanationVi && (
                      <p className="text-xs text-amber-300/90">💡 {fb.explanationVi}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Interactive Exam View (Before Submit) */}
        {!result && currentQ && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Question Area */}
            <div className="lg:col-span-8 space-y-4">
              {/* Section Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSectionFilter("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    sectionFilter === "all"
                      ? "bg-[#243451] border-[#3d5b8c] text-[#8ab4f8]"
                      : "bg-[#1e1f24] border-[#2c2e36] text-zinc-400"
                  }`}
                >
                  Tất cả ({questions.length})
                </button>
                {(["Listening", "Vocabulary", "Reading", "Writing"] as const).map((sec) => {
                  const cnt = questions.filter((q) => q.section === sec).length;
                  if (cnt === 0) return null;
                  const meta = SECTION_META[sec];
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => {
                        setSectionFilter(sec);
                        const firstIdx = questions.findIndex((q) => q.section === sec);
                        if (firstIdx >= 0) setActiveIndex(firstIdx);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        sectionFilter === sec
                          ? "bg-[#243451] border-[#3d5b8c] text-[#8ab4f8]"
                          : "bg-[#1e1f24] border-[#2c2e36] text-zinc-400"
                      }`}
                    >
                      {meta.label} ({cnt})
                    </button>
                  );
                })}
              </div>

              {/* Active Question Card */}
              <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${SECTION_META[currentQ.section].cls}`}
                  >
                    Câu {activeIndex + 1} / {questions.length} · {SECTION_META[currentQ.section].label} ({currentQ.points}đ)
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFlag(currentQ.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      flagged.has(currentQ.id)
                        ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                        : "bg-[#15161a] border-[#2c2e36] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <Flag className="w-3.5 h-3.5" />
                    {flagged.has(currentQ.id) ? "Đã cắm cờ xem lại" : "Xem lại sau"}
                  </button>
                </div>

                {currentQ.audioText && (
                  <div className="p-4 rounded-xl bg-[#161a26] border border-[#2f4570] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => speakText(currentQ.audioText!, activeExam.summary.languageCode, 0.95)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Phát âm thanh câu hỏi
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(currentQ.audioText!, activeExam.summary.languageCode, 0.72)}
                      className="px-3 py-2 rounded-lg bg-[#252833] hover:bg-[#313545] text-zinc-200 text-xs font-semibold cursor-pointer"
                    >
                      Nghe chậm 0.75x
                    </button>
                  </div>
                )}

                {currentQ.passageExcerpt && (
                  <blockquote className="p-4 rounded-xl bg-[#15161a] border-l-4 border-[#5b8def] text-zinc-100 text-base leading-relaxed">
                    {currentQ.passageExcerpt}
                  </blockquote>
                )}

                <h3 className="text-lg font-bold text-white leading-snug">{currentQ.prompt}</h3>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {currentQ.options.map((opt, oIdx) => {
                    const picked = answers[currentQ.id] === opt;
                    const letter = String.fromCharCode(65 + oIdx);
                    return (
                      <button
                        key={`${opt}-${oIdx}`}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: opt }))}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium flex items-center gap-3 transition-all cursor-pointer ${
                          picked
                            ? "bg-[#243451] border-[#5b8def] text-white"
                            : "bg-[#15161a] border-[#2a2c34] hover:border-zinc-500 text-zinc-200"
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                            picked ? "bg-[#3b66f5] text-white" : "bg-[#24262e] text-zinc-400"
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Prev / Next Navigation */}
                <div className="flex items-center justify-between pt-3 border-t border-[#2a2c34]">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 rounded-lg bg-[#252730] hover:bg-[#313440] disabled:opacity-40 text-zinc-200 text-xs font-semibold cursor-pointer"
                  >
                    ← Câu trước
                  </button>
                  {activeIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveIndex((i) => Math.min(questions.length - 1, i + 1))}
                      className="px-5 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold cursor-pointer"
                    >
                      Câu tiếp theo →
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleSubmit}
                      className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                    >
                      ✅ Hoàn tất &amp; Nộp bài
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sticky Question Navigator */}
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-4 space-y-4 sticky top-20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-300">Bảng câu hỏi ({answeredCount}/{questions.length})</span>
                  <span className="text-[11px] text-zinc-400">🚩 {flagged.size} xem lại</span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {questions.map((q, idx) => {
                    const isAns = Boolean(answers[q.id]);
                    const isFlag = flagged.has(q.id);
                    const isCur = idx === activeIndex;
                    const dimmed = sectionFilter !== "all" && q.section !== sectionFilter;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`h-9 rounded-lg text-xs font-bold border transition-all cursor-pointer relative ${
                          dimmed ? "opacity-35" : ""
                        } ${
                          isCur
                            ? "ring-2 ring-[#7aa2f7] border-[#7aa2f7] bg-[#243451] text-white"
                            : isAns
                            ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                            : "bg-[#15161a] border-[#2c2e36] text-zinc-400 hover:border-zinc-500"
                        }`}
                      >
                        {idx + 1}
                        {isFlag && (
                          <span className="w-2 h-2 rounded-full bg-amber-400 absolute -top-0.5 -right-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="text-[11px] text-zinc-400 flex flex-wrap gap-3 pt-1">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-500/40 inline-block" /> Đã làm</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-400 inline-block" /> Đánh dấu</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#2c2e36] inline-block" /> Chưa làm</span>
                </div>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSubmit}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold cursor-pointer"
                >
                  {submitting ? "Đang chấm bài..." : `Nộp bài thi (${answeredCount}/${questions.length})`}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ==================== EXAM CENTER LOBBY (CHOOSE LANGUAGE -> CHOOSE LEVEL -> START!) ==================== */
  const currentLevelInfo =
    currentTrack.levels.find((l) => l.tag === selectedLevel) || currentTrack.levels[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2">
          <Award className="w-6 h-6" />
          Phòng Thi Chứng Chỉ Chuẩn Hóa
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Chọn ngôn ngữ và mức hạng muốn thi (ví dụ: thi lấy bằng A1, HSK 1, TOPIK 1, Goethe B1...) để luyện đề chuẩn 4 kỹ năng: Nghe · Từ vựng · Đọc hiểu · Viết.
        </p>
      </div>

      {/* STEP 1: CHOOSE LANGUAGE */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-sm font-bold text-white">Bước 1 · Chọn ngôn ngữ dự thi</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LANG_TRACKS.map((track) => {
            const active = selectedLang === track.code;
            return (
              <button
                key={track.code}
                type="button"
                onClick={() => setSelectedLang(track.code)}
                className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                  active
                    ? "bg-[#243451] border-[#5b8def] shadow-md"
                    : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
                }`}
              >
                <FlagIcon code={track.code} className="w-8 h-5 rounded-[3px] shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-white text-sm">{track.name}</div>
                  <div className="text-[11px] text-zinc-400 truncate">{track.system}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 2: CHOOSE CERTIFICATION LEVEL */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-sm font-bold text-white">
            Bước 2 · Chọn hạng / cấp độ chứng chỉ ({currentTrack.name})
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {currentTrack.levels.map((lv) => {
            const active = selectedLevel === lv.tag;
            const best = bestByLevel[lv.tag];
            return (
              <button
                key={lv.tag}
                type="button"
                onClick={() => setSelectedLevel(lv.tag)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  active
                    ? "bg-[#243451] border-[#5b8def] text-white"
                    : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500 text-zinc-200"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-base font-extrabold text-[#8ab4f8]">{lv.tag}</span>
                  {best?.passed && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-white truncate">{lv.cert}</div>
                  <div className="text-[11px] text-zinc-400 truncate">{lv.desc}</div>
                </div>
                {best && (
                  <div className="text-[10px] font-bold text-emerald-300">
                    Cao nhất: {best.score}%
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 3: EXAMS FOR SELECTED LANGUAGE & LEVEL + UNLIMITED GENERATOR */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
            <h2 className="text-sm font-bold text-white">
              Bước 3 · Chọn đề thi {currentTrack.name} hạng {selectedLevel} ({currentLevelInfo.cert})
            </h2>
          </div>
        </div>

        {/* Official International Certification Exams FIRST */}
        <div className="grid grid-cols-1 gap-3.5">
          {levelExams
            .slice()
            .sort((a, b) => (a.examType.includes("Quốc tế") || a.examType.includes("NIIED") ? -1 : b.examType.includes("Quốc tế") ? 1 : 0))
            .map((exam) => {
              const isOfficialIntl = !exam.examType.includes("Practice");
              return (
                <div
                  key={exam.id}
                  className={`rounded-xl border p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                    isOfficialIntl
                      ? "border-[#4c72b8] bg-gradient-to-r from-[#1c263b] via-[#1e1f24] to-[#1e1f24]"
                      : "border-[#2c2e36] bg-[#1e1f24] hover:border-[#4b6cb7]"
                  }`}
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {isOfficialIntl && (
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-bold">
                          🏆 Đề Chuẩn Quốc Tế
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                        {exam.examType}
                      </span>
                      {exam.bestScorePercent != null && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            exam.bestScorePercent >= exam.passScorePercent
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          Cao nhất: {exam.bestScorePercent}%
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-white text-base">{exam.title}</h3>
                    <p className="text-xs text-zinc-400">{exam.description}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-zinc-300 pt-0.5">
                      <span>⏱ {exam.durationMinutes} phút</span>
                      <span>📝 {exam.questionCount} câu chuẩn 4 kỹ năng</span>
                      <span>🎯 Điểm đạt ≥ {exam.passScorePercent}%</span>
                      <span className="text-amber-300 font-semibold">⚡ +{exam.xpReward} XP</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => startExam(exam.id)}
                    className={`flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                      isOfficialIntl
                        ? "bg-[#3b66f5] hover:bg-[#4d76ff] shadow-md"
                        : "bg-[#272a34] hover:bg-[#3b66f5]"
                    }`}
                  >
                    <Play className="w-4 h-4" /> Vào phòng thi chuẩn
                  </button>
                </div>
              );
            })}
        </div>

        {/* Extra Unlimited Practice Exam Generator */}
        <div className="p-4 rounded-xl bg-[#1a1b20] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-zinc-200">
              🎲 Muốn ôn thêm? Tạo đề luyện tập ngẫu nhiên chuẩn {currentLevelInfo.cert}
            </h3>
            <p className="text-xs text-zinc-400">
              Rút thêm câu hỏi ngữ cảnh, điền từ, nghe hiểu &amp; ngữ pháp từ kho &gt;5.000 từ hạng {selectedLevel}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={genCount}
              onChange={(e) => setGenCount(Number(e.target.value))}
              className="px-3 py-2 rounded-lg bg-[#15161a] border border-[#343844] text-xs font-semibold text-zinc-100"
            >
              <option value={10}>10 câu (10p)</option>
              <option value={12}>12 câu (12p)</option>
              <option value={16}>16 câu (16p)</option>
            </select>
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerateExam}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#272a34] hover:bg-[#3b66f5] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              {generating ? "Đang tạo..." : `Sinh đề thêm ${selectedLevel}`}
            </button>
          </div>
        </div>
      </div>

      {/* RECENT EXAM HISTORY */}
      {attempts.length > 0 && (
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#7aa2f7]" />
            <h2 className="text-sm font-bold text-white">Lịch sử thi gần đây ({attempts.length})</h2>
          </div>
          <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] divide-y divide-[#282a32]">
            {attempts.slice(0, 6).map((a) => (
              <div
                key={a.attemptId}
                onClick={() => startExam(a.examId)}
                className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#23252c] cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FlagIcon code={a.languageCode} className="w-6 h-4 rounded-[2px]" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{a.examTitle}</div>
                    <div className="text-[11px] text-zinc-400">
                      {LANG_META[a.languageCode]?.name} · {new Date(a.completedAtUtc).toLocaleString("vi-VN")}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      a.passed
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}
                  >
                    {a.passed ? "Đạt" : "Chưa đạt"} · {a.scorePercent}%
                  </span>
                  <ChevronRight className="w-4 h-4 text-zinc-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
