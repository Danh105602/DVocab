"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mic,
  MicOff,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
} from "lucide-react";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import FlagIcon from "../FlagIcon";
import {
  EXAM_PATHWAYS,
  OFFICIAL_EXAM_RESOURCES,
  SPEAKING_CUE_CARDS,
  convertOfficialScore,
  type ExamPathwayDef,
  type SpeakingCueCard,
} from "./examBlueprints";
import type { ExamSummaryDto, LanguageCode } from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode;
  onStartExamId: (examId: string) => void;
  onJumpToEssay: (lang: LanguageCode) => void;
  onSelectLanguage?: (lang: LanguageCode) => void;
}

export default function ExamPathwayStudio({
  activeLanguage,
  onStartExamId,
  onJumpToEssay,
  onSelectLanguage,
}: Props) {
  const scopedPathways = useMemo(
    () => EXAM_PATHWAYS.filter((p) => p.languageCode === activeLanguage),
    [activeLanguage]
  );

  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(() => {
    const match = EXAM_PATHWAYS.find((p) => p.languageCode === activeLanguage);
    return match ? match.id : EXAM_PATHWAYS[0].id;
  });

  useEffect(() => {
    const match = EXAM_PATHWAYS.find((p) => p.languageCode === activeLanguage);
    if (match) {
      setSelectedPathwayId((prev) =>
        EXAM_PATHWAYS.some((p) => p.id === prev && p.languageCode === activeLanguage)
          ? prev
          : match.id
      );
    }
  }, [activeLanguage]);

  const [allExams, setAllExams] = useState<ExamSummaryDto[]>([]);
  const [loading, setLoading] = useState(true);

  // Speaking 4th-skill simulator state
  const [activeCue, setActiveCue] = useState<SpeakingCueCard | null>(null);
  const [cuePhase, setCuePhase] = useState<"idle" | "prep" | "speaking" | "done">("idle");
  const [cueSeconds, setCueSeconds] = useState(0);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [showSample, setShowSample] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recRef = useRef<any>(null);

  useEffect(() => {
    setLoading(true);
    api
      .getExams()
      .then(setAllExams)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const currentPathway: ExamPathwayDef = useMemo(
    () => EXAM_PATHWAYS.find((p) => p.id === selectedPathwayId) || EXAM_PATHWAYS[0],
    [selectedPathwayId]
  );

  // Map best exam & best score per (lang, levelTag)
  const examsByLangLevel = useMemo(() => {
    const map: Record<string, ExamSummaryDto[]> = {};
    for (const ex of allExams) {
      const k = `${ex.languageCode.toLowerCase()}|${ex.levelTag}`;
      (map[k] ||= []).push(ex);
    }
    return map;
  }, [allExams]);

  const stageProgress = useMemo(() => {
    return currentPathway.stages.map((st) => {
      const list = examsByLangLevel[`${currentPathway.languageCode}|${st.levelTag}`] || [];
      let bestScore = -1;
      let passed = false;
      for (const ex of list) {
        if (ex.bestScorePercent != null && ex.bestScorePercent > bestScore) {
          bestScore = ex.bestScorePercent;
          if (ex.bestScorePercent >= ex.passScorePercent) passed = true;
        }
      }
      const primaryExam =
        list.find((x) => x.examType.includes("Bộ 1")) || list[0] || null;
      const converted =
        bestScore >= 0
          ? convertOfficialScore(currentPathway.languageCode, st.levelTag, bestScore)
          : null;
      return {
        stage: st,
        examCount: list.length,
        primaryExam,
        allStageExams: list,
        bestScore,
        passed,
        converted,
      };
    });
  }, [currentPathway, examsByLangLevel]);

  const passedStagesCount = stageProgress.filter((s) => s.passed).length;
  const pathwayPct = Math.round(
    (passedStagesCount / Math.max(1, stageProgress.length)) * 100
  );
  const nextStage =
    stageProgress.find((s) => !s.passed && s.primaryExam) ||
    stageProgress[stageProgress.length - 1];

  const relevantSpeakingCards = useMemo(() => {
    const byLang = SPEAKING_CUE_CARDS.filter(
      (c) => c.languageCode === currentPathway.languageCode
    );
    return byLang.length > 0 ? byLang : SPEAKING_CUE_CARDS.slice(0, 2);
  }, [currentPathway.languageCode]);

  // Countdown for speaking prep / speaking phases
  useEffect(() => {
    if (cuePhase !== "prep" && cuePhase !== "speaking") return;
    if (cueSeconds <= 0) {
      if (cuePhase === "prep" && activeCue) {
        setCuePhase("speaking");
        setCueSeconds(activeCue.speakSeconds);
      } else {
        stopVoiceRecording();
        setCuePhase("done");
      }
      return;
    }
    const t = setInterval(() => setCueSeconds((s) => (s <= 1 ? 0 : s - 1)), 1000);
    return () => clearInterval(t);
  }, [cuePhase, cueSeconds, activeCue]);

  function startCueCard(card: SpeakingCueCard) {
    stopVoiceRecording();
    setActiveCue(card);
    setTranscript("");
    setShowSample(false);
    setCuePhase("prep");
    setCueSeconds(card.prepSeconds);
  }

  function startVoiceRecording() {
    if (!activeCue || typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setCuePhase("speaking");
      setCueSeconds(activeCue.speakSeconds);
      return;
    }
    try {
      const rec = new SR();
      rec.lang = activeCue.languageCode === "zh" ? "zh-CN" : "en-US";
      rec.continuous = true;
      rec.interimResults = true;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rec.onresult = (ev: any) => {
        let full = "";
        for (let i = 0; i < ev.results.length; i++) {
          full += ev.results[i][0].transcript + " ";
        }
        setTranscript(full.trim());
      };
      rec.onerror = () => setRecording(false);
      rec.onend = () => setRecording(false);
      recRef.current = rec;
      rec.start();
      setRecording(true);
      setCuePhase("speaking");
      setCueSeconds(activeCue.speakSeconds);
    } catch {
      setRecording(false);
    }
  }

  function stopVoiceRecording() {
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    setRecording(false);
  }

  const speakingWordCount = useMemo(() => {
    const t = transcript.trim();
    if (!t) return 0;
    if (activeCue?.languageCode === "zh") return t.replace(/\s+/g, "").length;
    return t.split(/\s+/).filter(Boolean).length;
  }, [transcript, activeCue]);

  const speakingBandEst = useMemo(() => {
    if (speakingWordCount === 0) return null;
    if (speakingWordCount >= 95) return "Band 7.5 – 8.5 (Rất trôi chảy & đủ ý)";
    if (speakingWordCount >= 55) return "Band 6.5 – 7.0 (Mạch lạc, rõ lập luận)";
    if (speakingWordCount >= 25) return "Band 5.5 – 6.0 (Đạt ý chính, nên mở rộng ví dụ)";
    return "Band 4.5 – 5.0 (Câu trả lời còn ngắn)";
  }, [speakingWordCount]);

  return (
    <div className="space-y-6">
      {/* 1. PATHWAY SELECTOR GRID */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-sm font-bold text-white">
            Chọn lộ trình thi thử chứng chỉ quốc tế (Test nguyên chặng từ cơ bản → cao cấp)
          </h2>
        </div>

        <div className={`grid grid-cols-1 ${scopedPathways.length > 1 ? "md:grid-cols-2" : ""} gap-3`}>
          {scopedPathways.map((pw) => {
            const active = pw.id === currentPathway.id;
            const passedCnt = pw.stages.filter((st) => {
              const list = examsByLangLevel[`${pw.languageCode}|${st.levelTag}`] || [];
              return list.some(
                (x) => x.bestScorePercent != null && x.bestScorePercent >= x.passScorePercent
              );
            }).length;
            return (
              <button
                key={pw.id}
                type="button"
                onClick={() => {
                  setSelectedPathwayId(pw.id);
                  onSelectLanguage?.(pw.languageCode);
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2.5 ${
                  active
                    ? "bg-[#243451] border-[#5b8def] shadow-lg"
                    : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FlagIcon code={pw.languageCode} className="w-6 h-4 rounded-[3px]" />
                    <span className="px-2 py-0.5 rounded-md bg-[#15161a] text-[#8ab4f8] text-[10px] font-bold">
                      {pw.badge}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-300">
                    {passedCnt}/{pw.stages.length} chặng
                  </span>
                </div>
                <div>
                  <div className="font-extrabold text-white text-sm">{pw.name}</div>
                  <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2">{pw.summary}</p>
                </div>
                <div className="h-1.5 rounded-full bg-[#15161a] overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${pw.accent} transition-all`}
                    style={{
                      width: `${Math.max(4, Math.round((passedCnt / pw.stages.length) * 100))}%`,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. ACTIVE PATHWAY PROGRESS BANNER & STAGE TIMELINE */}
      <div className="rounded-2xl border border-[#3a558c] bg-[#1e1f24] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2c2e36] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <FlagIcon code={currentPathway.languageCode} className="w-7 h-5 rounded-[3px]" />
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
                🧭 Lộ trình Thi thử Chuẩn Quốc tế
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                {currentPathway.badge}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              {currentPathway.name}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
              {currentPathway.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-4 py-2.5 rounded-xl bg-[#15161a] border border-[#2c2e36] text-right">
              <div className="text-[11px] text-zinc-400">Tiến độ lộ trình</div>
              <div className="text-lg font-extrabold text-emerald-300">
                {passedStagesCount}/{stageProgress.length} ({pathwayPct}%)
              </div>
            </div>
            {nextStage?.primaryExam && (
              <button
                type="button"
                onClick={() => onStartExamId(nextStage.primaryExam!.id)}
                className="px-5 py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" /> Thi chặng tiếp theo ({nextStage.stage.levelTag})
              </button>
            )}
          </div>
        </div>

        {/* Multi-Stage Stepper Cards */}
        {loading ? (
          <div className="text-xs text-zinc-400 py-4">Đang tải dữ liệu lộ trình thi...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {stageProgress.map((item, idx) => {
              const isNext = nextStage?.stage.id === item.stage.id && !item.passed;
              return (
                <div
                  key={item.stage.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 transition-all ${
                    item.passed
                      ? "bg-emerald-500/10 border-emerald-500/40"
                      : isNext
                      ? "bg-[#243451]/70 border-[#5b8def]"
                      : "bg-[#16171b] border-[#2c2e36]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#243451] text-[#8ab4f8] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="font-bold text-white text-sm">{item.stage.title}</span>
                        {item.passed && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Đã đạt
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 pl-8">{item.stage.subtitle}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-[#1e1f24] border border-[#2c2e36] text-[10px] font-bold text-amber-300 shrink-0">
                      🎯 {item.stage.targetScoreText}
                    </span>
                  </div>

                  {/* Converted Official Score Display */}
                  {item.converted && (
                    <div className="ml-8 px-3 py-2 rounded-lg bg-[#15161a] border border-[#2a2c34] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-extrabold text-[#8ab4f8]">
                        🏆 Quy đổi: {item.converted.label}
                      </span>
                      <span className="text-[11px] text-emerald-300 font-semibold">
                        {item.bestScore}% · {item.converted.badge}
                      </span>
                    </div>
                  )}

                  {/* Action Buttons for all papers in this stage */}
                  <div className="pl-8 flex flex-wrap items-center gap-2">
                    {item.allStageExams.slice(0, 3).map((ex, pIdx) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => onStartExamId(ex.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          pIdx === 0
                            ? "bg-[#3b66f5] hover:bg-[#4d76ff] text-white"
                            : "bg-[#272a34] hover:bg-[#343846] text-zinc-200"
                        }`}
                      >
                        <Play className="w-3 h-3" />
                        {pIdx === 0 ? `Vào thi ${item.stage.levelTag}` : `Bộ ${pIdx + 1}`}
                        {ex.bestScorePercent != null ? ` (${ex.bestScorePercent}%)` : ""}
                      </button>
                    ))}
                    {item.examCount === 0 && (
                      <span className="text-[11px] text-zinc-500">Đang cập nhật đề...</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Quick 4-Skill Extension Bar: Writing AI Rubric & Speaking Room */}
        {currentPathway.includesSpeakingWriting && (
          <div className="pt-2 border-t border-[#2c2e36] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>
                Hoàn thiện đủ <strong>4 kỹ năng</strong>: kết hợp bài thi Nghe–Đọc ở trên với phòng{" "}
                <strong>Writing Task 1/2</strong> và <strong>Speaking Part 1–3</strong> ngay bên dưới!
              </span>
            </div>
            <button
              type="button"
              onClick={() => onJumpToEssay(currentPathway.languageCode)}
              className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <PenTool className="w-3.5 h-3.5" /> Mở Phòng Thi Viết luận (Writing Task 1 &amp; 2)
            </button>
          </div>
        )}
      </div>

      {/* 3. INTERACTIVE SPEAKING PART 1-2-3 MOCK SIMULATOR */}
      <div className="rounded-2xl border border-[#2c2e36] bg-[#1e1f24] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
              <Mic className="w-4 h-4 text-rose-400" /> Phòng Thi Nói Mô phỏng (IELTS Speaking Part 1–3 · TOEIC Speaking · HSKK)
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Chọn đề Cue Card chuẩn quốc tế, bấm giờ chuẩn bị → bật Micro nói trực tiếp để hệ thống ghi nhận bản gỡ băng &amp; ước lượng Band điểm.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {relevantSpeakingCards.map((card) => {
            const isSelected = activeCue?.id === card.id;
            return (
              <div
                key={card.id}
                className={`p-4 rounded-xl border space-y-2.5 ${
                  isSelected
                    ? "bg-[#243451]/60 border-[#5b8def]"
                    : "bg-[#16171b] border-[#2a2c34]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 text-[10px] font-bold">
                    {card.examSystem}
                  </span>
                  <span className="text-[11px] text-amber-300 font-semibold">{card.partLabel}</span>
                </div>
                <p className="text-sm font-bold text-white">{card.prompt}</p>
                <ul className="space-y-1 text-xs text-zinc-300 list-disc pl-4">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => startCueCard(card)}
                  className="px-3.5 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Bắt đầu thi nói đề này
                </button>
              </div>
            );
          })}
        </div>

        {activeCue && (
          <div className="p-5 rounded-xl bg-[#15161a] border border-[#3a558c] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold text-[#8ab4f8] uppercase">
                  {activeCue.examSystem} ·{" "}
                  {cuePhase === "prep"
                    ? "Giai đoạn chuẩn bị ý tưởng"
                    : cuePhase === "speaking"
                    ? "Đang ghi âm phần trình bày"
                    : "Hoàn thành bài nói"}
                </div>
                <div className="text-sm font-bold text-white mt-0.5">{activeCue.prompt}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] font-mono text-sm font-extrabold text-amber-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {String(Math.floor(cueSeconds / 60)).padStart(2, "0")}:
                  {String(cueSeconds % 60).padStart(2, "0")}
                </span>
                {!recording ? (
                  <button
                    type="button"
                    onClick={startVoiceRecording}
                    className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Mic className="w-3.5 h-3.5" /> Bật Micro &amp; Nói ngay
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      stopVoiceRecording();
                      setCuePhase("done");
                    }}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <MicOff className="w-3.5 h-3.5" /> Dừng &amp; Chấm điểm
                  </button>
                )}
              </div>
            </div>

            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              rows={3}
              placeholder="Lời nói của bạn sẽ tự động hiện ở đây khi bật Micro (hoặc bạn có thể tự gõ dàn ý/bài nói để kiểm tra độ dài)..."
              className="w-full rounded-xl bg-[#1e1f24] border border-[#2c2e36] p-3 text-xs sm:text-sm text-zinc-100 outline-none focus:border-[#5b8def]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-[#1e1f24] border border-[#2c2e36] text-zinc-200 font-semibold">
                  Độ dài: <strong>{speakingWordCount}</strong> {activeCue.languageCode === "zh" ? "chữ Hán" : "từ"}
                </span>
                {speakingBandEst && (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold flex items-center gap-1">
                    <Target className="w-3.5 h-3.5" /> {speakingBandEst}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSample((v) => !v)}
                  className="px-3 py-1.5 rounded-lg bg-[#272a34] hover:bg-[#323644] text-xs font-bold text-zinc-200 cursor-pointer"
                >
                  {showSample ? "Ẩn bài mẫu Band 8.0" : "Xem & Nghe bài mẫu Band 8.0"}
                </button>
                <button
                  type="button"
                  onClick={() => startCueCard(activeCue)}
                  className="p-1.5 rounded-lg bg-[#272a34] hover:bg-[#323644] text-zinc-300 cursor-pointer"
                  title="Làm lại"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {showSample && (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-300">
                    🏆 Bài mẫu tham khảo điểm cao
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(activeCue.sampleHighBand, activeCue.languageCode, 0.95)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Nghe phát âm mẫu
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-zinc-100 leading-relaxed">
                  {activeCue.sampleHighBand}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. OFFICIAL INTERNATIONAL EXAM PORTALS HUB */}
      <div className="rounded-2xl border border-[#2c2e36] bg-[#1e1f24] p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-extrabold text-white">
            Cổng Đề mẫu &amp; Quy chuẩn Khảo thí Quốc tế Chính thức
          </h3>
        </div>
        <p className="text-xs text-zinc-400">
          Các nguồn khảo thí gốc để đối chiếu cấu trúc đề thi thật, đề cương và bảng quy đổi điểm mới nhất:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {OFFICIAL_EXAM_RESOURCES.map((res) => (
            <a
              key={res.org}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-xl bg-[#16171b] border border-[#2a2c34] hover:border-[#5b8def] transition-all flex flex-col justify-between gap-2 group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white text-xs group-hover:text-[#8ab4f8]">
                  {res.org}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#8ab4f8] shrink-0" />
              </div>
              <span className="inline-block w-fit px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-[10px] font-bold">
                {res.badge}
              </span>
              <p className="text-[11px] text-zinc-400 leading-relaxed">{res.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
