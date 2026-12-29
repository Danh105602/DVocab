"use client";

import { useState } from "react";
import { PenTool, Sparkles, CheckCircle2, AlertCircle, Volume2 } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import type { EssayRubricResponse, LanguageCode } from "@/lib/types";

interface Props {
  initialLanguage?: LanguageCode;
  onStreakUpdated?: () => void;
}

interface WritingPromptDef {
  id: string;
  lang: LanguageCode;
  examSystem: string;
  levelTag: string;
  title: string;
  promptText: string;
  targetWords: number;
}

const PROMPTS: WritingPromptDef[] = [
  {
    id: "ielts-t2",
    lang: "en",
    examSystem: "IELTS Writing Task 2",
    levelTag: "B2–C1",
    title: "Technology & Foreign Language Learning",
    promptText:
      "Some people believe AI translation apps will make learning foreign languages unnecessary in the future. To what extent do you agree or disagree? Give reasons and relevant examples.",
    targetWords: 150,
  },
  {
    id: "hsk-56",
    lang: "zh",
    examSystem: "HSK 5–6 Viết đoạn văn",
    levelTag: "HSK 5",
    title: "坚持与习惯 (Sự kiên trì & Thói quen)",
    promptText:
      "请结合以下词语写一篇100字左右的短文：坚持、习惯、进步、挑战、成就感。(Hãy dùng các từ cho sẵn để viết đoạn văn khoảng 100 chữ Hán về sức mạnh của sự kiên trì.)",
    targetWords: 100,
  },
  {
    id: "topik-54",
    lang: "ko",
    examSystem: "TOPIK II Câu 53–54",
    levelTag: "TOPIK 4–5",
    title: "온라인 학습의 장단점 (Ưu nhược điểm học trực tuyến)",
    promptText:
      "최근 온라인을 통한 외국어 학습이 크게 증가하고 있습니다. 온라인 학습의 장점과 한계점을 쓰고 효과적인 활용 방안을 서술하십시오. (Viết theo văn phong -다 chuẩn TOPIK II.)",
    targetWords: 120,
  },
  {
    id: "goethe-b1",
    lang: "de",
    examSystem: "Goethe-Zertifikat B1–B2",
    levelTag: "Goethe B1",
    title: "Stellungnahme: Homeoffice im Alltag",
    promptText:
      "Immer mehr Menschen arbeiten regelmäßig im Homeoffice. Schreiben Sie Ihre Meinung: Welche Vorteile und Nachteile hat das Arbeiten von zu Hause? Nennen Sie konkrete Beispiele.",
    targetWords: 120,
  },
];

export default function EssayGraderStudio({ initialLanguage = "en", onStreakUpdated }: Props) {
  const [selected, setSelected] = useState<WritingPromptDef>(
    () => PROMPTS.find((p) => p.lang === initialLanguage) || PROMPTS[0]
  );
  const [essay, setEssay] = useState("");
  const [grading, setGrading] = useState(false);
  const [result, setResult] = useState<EssayRubricResponse | null>(null);

  const isCjk = selected.lang === "zh" || selected.lang === "ko";
  const count = isCjk
    ? essay.replace(/\s+/g, "").length
    : essay.trim()
    ? essay.trim().split(/\s+/).length
    : 0;

  async function handleGrade() {
    if (!essay.trim() || grading) return;
    setGrading(true);
    try {
      const res = await api.gradeEssayRubric({
        languageCode: selected.lang,
        examSystem: selected.examSystem,
        levelTag: selected.levelTag,
        promptTitle: selected.title,
        essayText: essay,
      });
      setResult(res);
      onStreakUpdated?.();
    } finally {
      setGrading(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {PROMPTS.map((p) => {
          const active = p.id === selected.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelected(p);
                setResult(null);
              }}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                active
                  ? "bg-[#243451] border-[#4b7bec] text-white"
                  : "bg-[#1e1f24] border-[#2c2e36] text-zinc-300 hover:border-[#4b6cb7]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <FlagIcon code={p.lang} className="w-5 h-3.5 rounded-[2px]" />
                <span className="px-2 py-0.5 rounded bg-[#141518] text-[#93b8fa] text-[10px] font-bold">
                  {p.levelTag}
                </span>
              </div>
              <div className="font-bold text-xs mt-2">{p.examSystem}</div>
              <div className="text-[11px] text-zinc-400 truncate mt-0.5">{p.title}</div>
            </button>
          );
        })}
      </div>

      {/* Prompt & Editor */}
      <div className="p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
        <div className="p-4 rounded-xl bg-[#141518] border border-[#3d5b8c] space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#8ab4f8] uppercase tracking-wider">
              Đề thi Viết chuẩn {selected.examSystem}
            </span>
            <span className="text-xs text-zinc-400">
              Mục tiêu: ≥ {selected.targetWords} {isCjk ? "ký tự" : "từ"}
            </span>
          </div>
          <div className="text-sm font-semibold text-white leading-relaxed">{selected.promptText}</div>
        </div>

        <textarea
          rows={7}
          value={essay}
          onChange={(e) => setEssay(e.target.value)}
          placeholder="Nhập bài viết của bạn tại đây để AI chấm chi tiết theo 4 tiêu chí quốc tế..."
          className="w-full p-4 rounded-xl bg-[#141518] border border-[#2e3038] text-sm text-white leading-relaxed outline-none focus:border-[#4b7bec]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-zinc-400">
            Độ dài hiện tại:{" "}
            <strong className={count >= selected.targetWords ? "text-emerald-400" : "text-amber-400"}>
              {count} {isCjk ? "ký tự" : "từ"}
            </strong>{" "}
            / {selected.targetWords} khuyến nghị
          </div>

          <button
            type="button"
            disabled={grading || count < 8}
            onClick={handleGrade}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
          >
            <PenTool className="w-4 h-4" />
            {grading ? "Đang chấm bài theo 4 tiêu chí..." : "Chấm bài theo Rubric Quốc tế"}
          </button>
        </div>
      </div>

      {/* Rubric Result */}
      {result && (
        <div className="p-5 rounded-2xl bg-[#1e1f24] border border-[#3d5b8c] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#2c2e36]">
            <div>
              <div className="text-xs text-[#8ab4f8] font-bold uppercase tracking-wider">
                Kết quả chấm điểm chuẩn ({result.provider})
              </div>
              <div className="text-2xl font-extrabold text-white mt-0.5">{result.estimatedBand}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
                +{result.xpAwarded} XP
              </span>
            </div>
          </div>

          {/* 4 Criteria Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.criteria.map((c, idx) => {
              const pct = Math.round((c.score / c.maxScore) * 100);
              return (
                <div key={idx} className="p-3.5 rounded-xl bg-[#1a1b20] border border-[#2c2e36] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-white">{c.name}</span>
                    <span className="font-extrabold text-[#8ab4f8]">
                      {c.score} / {c.maxScore}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#141518] overflow-hidden">
                    <div className="h-full rounded-full bg-[#3b66f5]" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-xs text-zinc-400 leading-snug">{c.feedbackVi}</p>
                </div>
              );
            })}
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Điểm mạnh
              </div>
              <ul className="space-y-1 text-emerald-100 list-disc pl-4">
                {result.strengthsVi.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1.5">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> Gợi ý nâng band
              </div>
              <ul className="space-y-1 text-amber-100 list-disc pl-4">
                {result.improvementsVi.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Native Upgraded Sample */}
          <div className="p-4 rounded-xl bg-[#141518] border border-[#2c2e36] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#8ab4f8] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Đoạn mẫu Band cao tham khảo
              </span>
              <button
                type="button"
                onClick={() => speakText(result.upgradedSample, selected.lang, 0.92)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-[11px] font-semibold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe bài mẫu
              </button>
            </div>
            <p className="text-sm text-zinc-200 leading-relaxed">{result.upgradedSample}</p>
          </div>
        </div>
      )}
    </div>
  );
}
