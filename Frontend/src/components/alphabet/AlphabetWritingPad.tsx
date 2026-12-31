"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser, Eye, EyeOff, Volume2, ChevronLeft, ChevronRight, PenTool } from "lucide-react";
import { speakText } from "@/lib/speech";
import type { AlphabetEntry } from "@/data/alphabet";
import type { LanguageCode } from "@/lib/types";

interface AlphabetWritingPadProps {
  lang: LanguageCode;
  entry: AlphabetEntry;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export default function AlphabetWritingPad({
  lang,
  entry,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: AlphabetWritingPadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [showGuide, setShowGuide] = useState(true);
  const [strokeWidth, setStrokeWidth] = useState<number>(8);
  const [hasDrawn, setHasDrawn] = useState(false);

  // Display character for tracing (strip extra annotations like "받침 [ㄱ]" -> "ㄱ", "ā (1)" -> "ā")
  const traceText = (() => {
    const raw = entry.symbol.trim();
    if (raw.startsWith("받침")) {
      const m = raw.match(/\[([^\]]+)\]/);
      return m ? m[1] : raw;
    }
    if (raw.includes("(")) {
      return raw.split("(")[0].trim();
    }
    return raw;
  })();

  const isSquareGrid = lang === "ko" || lang === "zh";

  function clearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  }

  useEffect(() => {
    clearCanvas();
  }, [entry.id, lang]);

  function getPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#3b66f5";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, strokeWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      setHasDrawn(true);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx || !lastPointRef.current) return;

    const pt = getPoint(e);
    ctx.strokeStyle = "#3b66f5";
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    drawingRef.current = false;
    lastPointRef.current = null;
    try {
      canvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }

  return (
    <div className="p-5 rounded-2xl bg-[#14161c] border border-[#2a2d38] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <PenTool className="w-4 h-4 text-[#8ab4f8]" />
            <span>
              Bảng tập viết: <strong className="text-[#8ab4f8]">{entry.symbol}</strong> ({entry.name})
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Dùng chuột hoặc ngón tay tô theo nét chữ mẫu mờ trên ô ly để nhớ mặt chữ ngay lập tức.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => speakText(entry.speakLetter, lang, 0.8)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" /> Nghe chữ
          </button>
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
          >
            {showGuide ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showGuide ? "Ẩn mẫu" : "Hiện mẫu"}
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" /> Xóa bảng
          </button>
        </div>
      </div>

      {/* Interactive Tracing Canvas */}
      <div className="relative mx-auto w-full max-w-[440px] aspect-[4/3] rounded-2xl bg-[#1c1f29] border-2 border-dashed border-[#3a4054] overflow-hidden select-none touch-none">
        {/* Background Guideline Grid */}
        {isSquareGrid ? (
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
            aria-hidden="true"
          >
            <line x1="200" y1="0" x2="200" y2="300" stroke="#64748b" strokeDasharray="6 6" strokeWidth="1.5" />
            <line x1="0" y1="150" x2="400" y2="150" stroke="#64748b" strokeDasharray="6 6" strokeWidth="1.5" />
            <line x1="50" y1="0" x2="350" y2="300" stroke="#64748b" strokeDasharray="4 8" strokeWidth="1" />
            <line x1="350" y1="0" x2="50" y2="300" stroke="#64748b" strokeDasharray="4 8" strokeWidth="1" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
            aria-hidden="true"
          >
            <line x1="0" y1="65" x2="400" y2="65" stroke="#64748b" strokeWidth="1.2" />
            <line x1="0" y1="130" x2="400" y2="130" stroke="#64748b" strokeDasharray="6 6" strokeWidth="1.2" />
            <line x1="0" y1="210" x2="400" y2="210" stroke="#3b82f6" strokeWidth="1.8" />
            <line x1="0" y1="265" x2="400" y2="265" stroke="#64748b" strokeWidth="1.2" />
          </svg>
        )}

        {/* Ghost Tracing Template */}
        {showGuide && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span
              className="font-extrabold tracking-wide text-zinc-400/25 leading-none"
              style={{
                fontSize: traceText.length > 3 ? "92px" : traceText.length > 1 ? "122px" : "164px",
              }}
            >
              {traceText}
            </span>
          </div>
        )}

        {/* Actual Drawing Surface */}
        <canvas
          ref={canvasRef}
          width={640}
          height={480}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 w-full h-full cursor-crosshair touch-none"
        />

        {!hasDrawn && (
          <div className="absolute bottom-2.5 inset-x-0 text-center text-[11px] text-zinc-400 pointer-events-none">
            ✍️ Bắt đầu kéo bút để tập viết chữ &quot;{traceText}&quot;
          </div>
        )}
      </div>

      {/* Pen Width & Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-zinc-400 font-semibold">Cỡ nét:</span>
          {[
            { label: "Mảnh", val: 5 },
            { label: "Vừa", val: 8 },
            { label: "Đậm", val: 13 },
          ].map((b) => (
            <button
              key={b.val}
              type="button"
              onClick={() => setStrokeWidth(b.val)}
              className={`px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                strokeWidth === b.val
                  ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                  : "bg-[#1c1f29] text-zinc-300 border-[#2e313e]"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#222530] hover:bg-[#2d3140] disabled:opacity-40 border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Chữ trước
          </button>
          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-40 text-white text-xs font-bold cursor-pointer disabled:cursor-default"
          >
            Chữ tiếp theo <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
