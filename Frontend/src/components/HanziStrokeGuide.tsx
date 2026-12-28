"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Play, PenTool, RotateCcw, CheckCircle2 } from "lucide-react";
import { getActiveResolvedTheme, type ResolvedTheme } from "@/lib/theme";

interface Props {
  word: string;
  strokeOrder?: string;
  writingRule?: string;
  autoAnimate?: boolean;
}

interface SingleCharBoxProps {
  char: string;
  autoAnimate: boolean;
}

function SingleHanziBox({ char, autoAnimate }: SingleCharBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const writerRef = useRef<any>(null);
  const [mode, setMode] = useState<"idle" | "quiz" | "done">("idle");
  const [mistakes, setMistakes] = useState(0);
  const [fallback, setFallback] = useState(false);
  const [theme, setTheme] = useState<ResolvedTheme>("dark");

  useEffect(() => {
    setTheme(getActiveResolvedTheme());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<{ resolved: ResolvedTheme }>).detail;
      if (detail?.resolved) setTheme(detail.resolved);
    };
    window.addEventListener("dvocab-theme-change", onChange);
    return () => window.removeEventListener("dvocab-theme-change", onChange);
  }, []);

  useEffect(() => {
    let active = true;
    setFallback(false);
    setMode("idle");
    setMistakes(0);

    async function init() {
      if (!containerRef.current) return;
      containerRef.current.innerHTML = "";
      try {
        const HanziWriter = (await import("hanzi-writer")).default;
        if (!active || !containerRef.current) return;

        const isLight = theme === "light";
        const writer = HanziWriter.create(containerRef.current, char, {
          width: 136,
          height: 136,
          padding: 8,
          showOutline: true,
          showCharacter: true,
          strokeAnimationSpeed: 1.15,
          delayBetweenStrokes: 260,
          strokeColor: isLight ? "#0f172a" : "#f8fafc",
          radicalColor: isLight ? "#e11d48" : "#fb7185",
          outlineColor: isLight ? "#cbd5e1" : "#334155",
          drawingColor: isLight ? "#0284c7" : "#38bdf8",
          highlightColor: "#f59e0b",
          onLoadCharDataError: () => {
            if (active) setFallback(true);
          },
        });
        writerRef.current = writer;
        if (autoAnimate) {
          writer.animateCharacter();
        }
      } catch {
        if (active) setFallback(true);
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [char, autoAnimate, theme]);

  function handleAnimate() {
    setMode("idle");
    writerRef.current?.showCharacter();
    writerRef.current?.animateCharacter();
  }

  function handleQuiz() {
    if (!writerRef.current) return;
    setMode("quiz");
    setMistakes(0);
    writerRef.current.quiz({
      onMistake: () => setMistakes((m) => m + 1),
      onComplete: () => setMode("done"),
    });
  }

  return (
    <div className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-950/90 border border-red-500/30">
      <div className="relative w-[136px] h-[136px] rounded-xl bg-slate-900 border border-slate-700 overflow-hidden flex items-center justify-center">
        {/* Tianzige (田字格) dashed guide lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 136 136">
          <line x1="68" y1="0" x2="68" y2="136" stroke="rgba(248,113,113,0.22)" strokeDasharray="4 4" />
          <line x1="0" y1="68" x2="136" y2="68" stroke="rgba(248,113,113,0.22)" strokeDasharray="4 4" />
          <line x1="0" y1="0" x2="136" y2="136" stroke="rgba(248,113,113,0.10)" strokeDasharray="4 4" />
          <line x1="136" y1="0" x2="0" y2="136" stroke="rgba(248,113,113,0.10)" strokeDasharray="4 4" />
        </svg>

        {fallback ? (
          <span className="text-6xl font-bold text-slate-200 select-none">{char}</span>
        ) : (
          <div ref={containerRef} className="relative z-10" />
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleAnimate}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600/80 hover:bg-red-500 text-white text-[11px] font-bold cursor-pointer"
          title="Xem hoạt ảnh viết từng nét"
        >
          <Play className="w-3 h-3" /> Xem nét
        </button>
        {!fallback && (
          <button
            type="button"
            onClick={handleQuiz}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
              mode === "quiz"
                ? "bg-sky-600 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-200"
            }`}
            title="Vẽ trực tiếp theo đúng thứ tự nét"
          >
            {mode === "done" ? <RotateCcw className="w-3 h-3" /> : <PenTool className="w-3 h-3" />}
            Tập viết
          </button>
        )}
      </div>

      {mode === "quiz" && (
        <span className="text-[10px] text-sky-300">Vẽ từng nét vào ô! (Sai: {mistakes})</span>
      )}
      {mode === "done" && (
        <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
          <CheckCircle2 className="w-3 h-3" /> Viết chuẩn nét!
        </span>
      )}
    </div>
  );
}

export default function HanziStrokeGuide({ word, strokeOrder, writingRule, autoAnimate = false }: Props) {
  const hanziChars = useMemo(
    () => Array.from(word).filter((ch) => /[\u4E00-\u9FFF]/.test(ch)),
    [word]
  );

  if (hanziChars.length === 0) return null;

  return (
    <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-bold text-red-300">
          ✍️ Cách viết chữ Hán chuẩn Bút thuận ({hanziChars.length} chữ · Bộ thủ tô màu hồng)
        </div>
        <span className="text-[11px] text-slate-400">
          Nhấn &quot;Xem nét&quot; để xem hoạt ảnh hoặc &quot;Tập viết&quot; để tự vẽ kiểm tra nét
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {hanziChars.map((ch, i) => (
          <SingleHanziBox key={`${ch}-${i}`} char={ch} autoAnimate={autoAnimate} />
        ))}
      </div>

      {strokeOrder && (
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs space-y-1">
          <div>
            <span className="text-amber-300 font-semibold">Thứ tự nét (Bút thuận): </span>
            <span className="text-slate-200">{strokeOrder}</span>
          </div>
          {writingRule && (
            <div>
              <span className="text-emerald-300 font-semibold">Quy tắc viết: </span>
              <span className="text-slate-300">{writingRule}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
