"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  Subtitles,
  Headphones,
  Mic,
  ClipboardCheck,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Film,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { recordActiveStudySeconds } from "@/lib/studyTimer";
import { useDVocab } from "@/context/DVocabContext";
import { VIDEO_LESSONS, type VideoLesson } from "@/data/videoLessonsCatalog";
import { LANG_META, type LanguageCode } from "@/lib/types";

type VideoMode = "subtitles" | "dictation" | "shadowing" | "quiz";
const LANGUAGES: LanguageCode[] = ["en", "zh", "ko", "de"];

function normalizeText(s: string, lang: LanguageCode): string {
  const clean = s
    .toLowerCase()
    .replace(/[.,!?;:。！？，、"'""''()（）-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return lang === "zh" ? clean.replace(/\s+/g, "") : clean;
}

function computeSimilarity(spoken: string, target: string, lang: LanguageCode): number {
  const a = normalizeText(spoken, lang);
  const b = normalizeText(target, lang);
  if (!a || !b) return 0;
  if (a === b) return 100;
  const toksA = lang === "zh" ? a.split("") : a.split(" ");
  const toksB = lang === "zh" ? b.split("") : b.split(" ");
  const setA = new Set(toksA);
  const hit = toksB.filter((t) => setA.has(t)).length;
  return Math.min(100, Math.round((hit / Math.max(1, toksB.length)) * 100));
}

export default function VideoLearningStudio() {
  const { refreshProgress, selectedLanguage } = useDVocab();

  const [lang, setLang] = useState<LanguageCode>(selectedLanguage || "en");
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    () => VIDEO_LESSONS.find((v) => v.languageCode === (selectedLanguage || "en"))?.id || VIDEO_LESSONS[0].id
  );

  useEffect(() => {
    if (selectedLanguage && selectedLanguage !== lang) {
      setLang(selectedLanguage);
    }
  }, [selectedLanguage, lang]);
  const [mode, setMode] = useState<VideoMode>("subtitles");
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [rate, setRate] = useState<number>(1.0);
  const [showVi, setShowVi] = useState(true);
  const [showPhonetic, setShowPhonetic] = useState(true);

  // Dictation state
  const [dictInput, setDictInput] = useState("");
  const [dictChecked, setDictChecked] = useState<number | null>(null);
  const [dictReveal, setDictReveal] = useState(false);

  // Shadowing state
  const [isRecording, setIsRecording] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const [shadowScore, setShadowScore] = useState<number | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const autoPlayTimerRef = useRef<number | null>(null);

  const lessonsForLang = useMemo(
    () => VIDEO_LESSONS.filter((v) => v.languageCode === lang),
    [lang]
  );

  const lesson: VideoLesson = useMemo(
    () => lessonsForLang.find((v) => v.id === selectedLessonId) || lessonsForLang[0],
    [lessonsForLang, selectedLessonId]
  );

  const currentLine = lesson.lines[activeLineIdx] || lesson.lines[0];

  useEffect(() => {
    const first = VIDEO_LESSONS.find((v) => v.languageCode === lang);
    if (first) setSelectedLessonId(first.id);
    setActiveLineIdx(0);
    setIsAutoPlaying(false);
    setDictInput("");
    setDictChecked(null);
    setDictReveal(false);
    setSpokenText("");
    setShadowScore(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [lang]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") recordActiveStudySeconds(5);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  // Auto-play sequential dialogue playback
  useEffect(() => {
    if (!isAutoPlaying) {
      if (autoPlayTimerRef.current) window.clearTimeout(autoPlayTimerRef.current);
      return;
    }
    const line = lesson.lines[activeLineIdx];
    if (!line) {
      setIsAutoPlaying(false);
      return;
    }
    speakText(line.text, lesson.languageCode, rate);
    const estMs = Math.max(2800, Math.round((line.text.length * 75) / rate) + 1200);
    autoPlayTimerRef.current = window.setTimeout(() => {
      if (activeLineIdx < lesson.lines.length - 1) {
        setActiveLineIdx((i) => i + 1);
      } else {
        setIsAutoPlaying(false);
      }
    }, estMs);

    return () => {
      if (autoPlayTimerRef.current) window.clearTimeout(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, activeLineIdx, lesson, rate]);

  function selectLine(idx: number) {
    setActiveLineIdx(idx);
    setDictInput("");
    setDictChecked(null);
    setDictReveal(false);
    setSpokenText("");
    setShadowScore(null);
    const line = lesson.lines[idx];
    if (line) speakText(line.text, lesson.languageCode, rate);
  }

  function handleCheckDictation() {
    if (!currentLine) return;
    const score = computeSimilarity(dictInput, currentLine.text, lesson.languageCode);
    setDictChecked(score);
  }

  function handleStartShadowingMic() {
    setMicError(null);
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setMicError("Trình duyệt chưa hỗ trợ nhận diện giọng nói Web Speech. Hãy thử Chrome hoặc Edge!");
      return;
    }
    const rec = new SR();
    rec.lang = LANG_META[lesson.languageCode].bcp47;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setIsRecording(true);
    setSpokenText("");
    setShadowScore(null);

    rec.onresult = (ev) => {
      const transcript = ev.results?.[0]?.[0]?.transcript || "";
      setSpokenText(transcript);
      const sc = computeSimilarity(transcript, currentLine.text, lesson.languageCode);
      setShadowScore(sc);
      setIsRecording(false);
    };
    rec.onerror = () => {
      setMicError("Không thu được giọng nói. Hãy cấp quyền Micro và nói gần máy hơn.");
      setIsRecording(false);
    };
    rec.onend = () => setIsRecording(false);
    rec.start();
  }

  function handleSubmitQuiz() {
    setQuizSubmitted(true);
    const correct = lesson.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
    const pct = Math.round((correct / Math.max(1, lesson.quiz.length)) * 100);
    api
      .completeSession({
        languageCode: lesson.languageCode,
        mode: "Listening",
        scorePercent: pct,
        durationSeconds: 120,
        itemsCount: lesson.lines.length,
      })
      .then(() => refreshProgress())
      .catch(() => {});
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Film className="w-6 h-6 text-[#7aa2f7]" />
          <h1 className="text-2xl font-bold text-[#7aa2f7]">
            Học qua Video &amp; Hội thoại 4 chế độ
          </h1>
        </div>
        <p className="text-sm text-zinc-400 mt-1">
          Một bài hội thoại, bốn chế độ luyện tập chuyên sâu: <strong>Subtitles</strong> (Phụ đề song ngữ) · <strong>Dictation</strong> (Chép chính tả) · <strong>Shadowing</strong> (Nhại giọng chấm điểm) · <strong>Quiz</strong> (Kiểm tra hiểu).
        </p>
      </div>

      {/* Active Language Indicator (or fallback 4-language filter when unscoped) */}
      {selectedLanguage ? (
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#243451] text-[#93b8fa] border border-[#3d5b8c] text-xs font-semibold">
          <FlagIcon code={lang} className="w-4 h-3 rounded-[2px]" />
          <span>{LANG_META[lang].name} · {lessonsForLang.length} bài hội thoại Video</span>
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

      {/* Video Lesson Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {lessonsForLang.map((v) => {
          const active = v.id === lesson.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => {
                setSelectedLessonId(v.id);
                setActiveLineIdx(0);
                setIsAutoPlaying(false);
                setQuizAnswers({});
                setQuizSubmitted(false);
              }}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? "bg-[#243451]/70 border-[#4c75c5]"
                  : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#3b66f5]/20 text-[#8ab4f8] font-bold">
                    {v.levelTag}
                  </span>
                  <span className="text-zinc-400">{v.category}</span>
                </div>
                <span className="text-zinc-400 font-mono">{v.durationLabel}</span>
              </div>
              <h3 className="font-bold text-white text-[15px] mt-2">{v.title}</h3>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{v.summaryVi}</p>
            </button>
          );
        })}
      </div>

      {/* Interactive Cinema Stage + 4 Mode Tabs */}
      <div className="rounded-2xl bg-[#1a1c22] border border-[#2f3340] overflow-hidden shadow-xl">
        {/* Visual Synchronized Cinema Player */}
        <div
          className="video-cinema-stage relative p-6 sm:p-8 border-b border-[#2a2d38]"
          style={{
            background: `radial-gradient(circle at 20% 20%, ${lesson.accentColor}26, #14161c 70%)`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <FlagIcon code={lesson.languageCode} className="w-6 h-4 rounded-[2px]" />
              <span className="text-xs font-bold text-[#8ab4f8]">{lesson.levelTag}</span>
              <span className="text-sm font-bold text-white">{lesson.title}</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              {[0.75, 1.0, 1.25].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRate(r)}
                  className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                    rate === r ? "bg-[#3b66f5] text-white" : "bg-[#222530] text-zinc-400 hover:text-white"
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>
          </div>

          {/* Active Subtitle Stage */}
          <div className="rounded-xl bg-black/45 border border-white/10 p-5 sm:p-7 text-center space-y-2.5 min-h-[145px] flex flex-col items-center justify-center">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-bold text-amber-300">
              {currentLine.speaker} · {currentLine.timeLabel}
            </span>

            {mode === "dictation" && !dictReveal ? (
              <p className="text-base text-zinc-400 italic">
                🎧 Đang ẩn phụ đề chế độ Chép chính tả — bấm &quot;Nghe câu này&quot; và gõ lại bên dưới!
              </p>
            ) : (
              <>
                <p className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {currentLine.text}
                </p>
                {showPhonetic && (
                  <p className="text-xs sm:text-sm font-mono text-[#8ab4f8]">{currentLine.phonetic}</p>
                )}
              </>
            )}

            {showVi && (mode !== "dictation" || dictReveal) && (
              <p className="text-sm text-zinc-300">{currentLine.translationVi}</p>
            )}
          </div>

          {/* Playback Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((p) => !p)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isAutoPlaying ? "Tạm dừng" : "Phát toàn bộ hội thoại"}
              </button>

              <button
                type="button"
                onClick={() => speakText(currentLine.text, lesson.languageCode, rate)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-100 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#8ab4f8]" /> Nghe lại câu {activeLineIdx + 1}
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setShowPhonetic((s) => !s)}
                className="px-2.5 py-1.5 rounded-lg bg-[#222530] border border-[#323645] text-zinc-300 hover:text-white cursor-pointer"
              >
                {showPhonetic ? "Ẩn phiên âm" : "Hiện phiên âm"}
              </button>
              <button
                type="button"
                onClick={() => setShowVi((s) => !s)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#222530] border border-[#323645] text-zinc-300 hover:text-white cursor-pointer"
              >
                {showVi ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showVi ? "Ẩn dịch Việt" : "Hiện dịch Việt"}
              </button>
            </div>
          </div>
        </div>

        {/* 4 Mode Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#2a2d38] bg-[#20222a]">
          {[
            { id: "subtitles" as const, label: "1. Subtitles", sub: "Phụ đề song ngữ", icon: Subtitles },
            { id: "dictation" as const, label: "2. Dictation", sub: "Nghe chép chính tả", icon: Headphones },
            { id: "shadowing" as const, label: "3. Shadowing", sub: "Nhại giọng chấm điểm", icon: Mic },
            { id: "quiz" as const, label: "4. Quiz", sub: "Kiểm tra đọc hiểu", icon: ClipboardCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setIsAutoPlaying(false);
                }}
                className={`flex items-center justify-center gap-2.5 py-3.5 px-3 text-left border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[#5b8def] bg-[#243451]/40 text-[#93b8fa]"
                    : "border-transparent text-zinc-400 hover:text-white hover:bg-[#252833]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <div>
                  <div className="text-xs font-bold leading-tight">{tab.label}</div>
                  <div className="text-[10px] opacity-75">{tab.sub}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* MODE BODY */}
        <div className="p-5 sm:p-6">
          {/* 1. SUBTITLES MODE */}
          {mode === "subtitles" && (
            <div className="space-y-2.5">
              {lesson.lines.map((line, idx) => {
                const active = idx === activeLineIdx;
                return (
                  <div
                    key={line.id}
                    onClick={() => selectLine(idx)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      active
                        ? "bg-[#243451]/55 border-[#4c75c5]"
                        : "bg-[#15171d] border-[#272a34] hover:border-zinc-500"
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-mono text-zinc-500">{line.timeLabel}</span>
                        <span className="font-bold text-amber-300">{line.speaker}</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold">
                          Từ khóa: {line.keyWord}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-white">{line.text}</div>
                      {showPhonetic && (
                        <div className="text-xs font-mono text-[#8ab4f8]">{line.phonetic}</div>
                      )}
                      {showVi && <div className="text-xs text-zinc-400">{line.translationVi}</div>}
                    </div>
                    <Volume2 className="w-4 h-4 text-[#8ab4f8] shrink-0 mt-1" />
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. DICTATION MODE */}
          {mode === "dictation" && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                <span>
                  Câu <strong className="text-white">{activeLineIdx + 1}</strong> / {lesson.lines.length} · Người nói:{" "}
                  <strong className="text-amber-300">{currentLine.speaker}</strong>
                </span>
                <div className="flex items-center gap-1.5">
                  {lesson.lines.map((l, i) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => selectLine(i)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${
                        i === activeLineIdx
                          ? "bg-[#3b66f5] text-white"
                          : "bg-[#222530] text-zinc-400 hover:text-white"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                value={dictInput}
                onChange={(e) => {
                  setDictInput(e.target.value);
                  setDictChecked(null);
                }}
                placeholder="Nghe câu thoại phía trên và chép lại chính xác những gì bạn nghe được..."
                className="w-full p-4 rounded-xl bg-[#121318] border border-[#323645] focus:border-[#5b8def] outline-none text-sm text-white"
              />

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheckDictation}
                  className="px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                >
                  Chấm chép chính tả
                </button>
                <button
                  type="button"
                  onClick={() => setDictReveal((r) => !r)}
                  className="px-3.5 py-2 rounded-xl bg-[#222530] hover:bg-[#2c303e] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
                >
                  {dictReveal ? "Ẩn đáp án" : "Xem đáp án mẫu"}
                </button>
                <button
                  type="button"
                  onClick={() => selectLine((activeLineIdx + 1) % lesson.lines.length)}
                  className="px-3.5 py-2 rounded-xl bg-[#222530] hover:bg-[#2c303e] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
                >
                  Câu tiếp theo →
                </button>
              </div>

              {dictChecked !== null && (
                <div
                  className={`p-4 rounded-xl border text-sm space-y-1.5 ${
                    dictChecked >= 85
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200"
                      : "bg-amber-500/15 border-amber-500/40 text-amber-200"
                  }`}
                >
                  <div className="font-bold">Độ chính xác: {dictChecked}%</div>
                  <div className="text-xs text-zinc-200">
                    <strong>Đáp án chuẩn:</strong> {currentLine.text}
                  </div>
                  <div className="text-xs text-zinc-400">{currentLine.translationVi}</div>
                </div>
              )}
            </div>
          )}

          {/* 3. SHADOWING MODE */}
          {mode === "shadowing" && (
            <div className="space-y-5 max-w-2xl mx-auto text-center">
              <div className="flex items-center justify-center gap-1.5">
                {lesson.lines.map((l, i) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => selectLine(i)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      i === activeLineIdx
                        ? "bg-[#3b66f5] text-white"
                        : "bg-[#222530] text-zinc-400 hover:text-white"
                    }`}
                  >
                    Đoạn {i + 1}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => speakText(currentLine.text, lesson.languageCode, rate)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-sm font-semibold text-white cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[#8ab4f8]" /> 1. Nghe giọng mẫu
                </button>
                <button
                  type="button"
                  onClick={handleStartShadowingMic}
                  disabled={isRecording}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white cursor-pointer ${
                    isRecording
                      ? "bg-rose-600 animate-pulse"
                      : "bg-emerald-600 hover:bg-emerald-500"
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  {isRecording ? "Đang nghe bạn nói..." : "2. Nhại lại bằng Micro"}
                </button>
              </div>

              {micError && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200">
                  {micError}
                </div>
              )}

              {shadowScore !== null && (
                <div className="p-5 rounded-xl bg-[#15171d] border border-[#2f3340] space-y-2">
                  <div className="text-3xl font-extrabold text-emerald-400">{shadowScore}%</div>
                  <div className="text-xs text-zinc-400">
                    Máy nghe được: <strong className="text-white">&quot;{spokenText}&quot;</strong>
                  </div>
                  <p className="text-xs text-zinc-300">
                    {shadowScore >= 85
                      ? "🎉 Tuyệt vời! Ngữ điệu và phát âm rất sát giọng bản xứ."
                      : "💡 Mẹo: Chuyển tốc độ xuống 0.75x, nghe kỹ trọng âm rồi nhại lại một lần nữa!"}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 4. QUIZ MODE */}
          {mode === "quiz" && (
            <div className="space-y-4 max-w-2xl mx-auto">
              {lesson.quiz.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-[#15171d] border border-[#2a2d38] space-y-3"
                  >
                    <div className="font-bold text-sm text-white">
                      Câu {qIdx + 1}: {q.questionVi}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isRight = quizSubmitted && oIdx === q.correctIndex;
                        const isWrong = quizSubmitted && isSelected && oIdx !== q.correctIndex;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`px-3.5 py-2.5 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                              isRight
                                ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                                : isWrong
                                ? "bg-rose-500/20 border-rose-400 text-rose-200"
                                : isSelected
                                ? "bg-[#243451] border-[#4c75c5] text-[#93b8fa]"
                                : "bg-[#1c1f27] border-[#2e313e] text-zinc-200 hover:border-zinc-500"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-xs text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> {q.explanationVi}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex items-center gap-3">
                {!quizSubmitted ? (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" /> Nộp bài &amp; Nhận XP
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Làm lại Quiz
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results?: { [i: number]: { [j: number]: { transcript?: string } } } }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}
