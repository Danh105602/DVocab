"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Trash2,
  Volume2,
  RotateCcw,
  Sparkles,
  BookOpenCheck,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import {
  clearAllMistakes,
  loadMistakes,
  removeMistake,
  type MistakeEntry,
} from "@/lib/mistakes";
import { speakText } from "@/lib/speech";
import type { LanguageCode } from "@/lib/types";

const SOURCE_LABELS: Record<MistakeEntry["source"], string> = {
  exam: "Phòng thi",
  reading: "Đọc hiểu",
  quiz: "Kiểm tra",
  listening: "Nghe chép",
  grammar: "Ngữ pháp",
};

export default function MistakeNotebook() {
  const [items, setItems] = useState<MistakeEntry[]>([]);
  const [langFilter, setLangFilter] = useState<LanguageCode | "all">("all");
  const [reviewIdx, setReviewIdx] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const sync = () => setItems(loadMistakes());
    sync();
    window.addEventListener("dvocab:mistakes-updated", sync);
    return () => window.removeEventListener("dvocab:mistakes-updated", sync);
  }, []);

  const filtered = useMemo(
    () => (langFilter === "all" ? items : items.filter((m) => m.languageCode === langFilter)),
    [items, langFilter]
  );

  function handleMastered(id: string) {
    const next = removeMistake(id);
    setItems(next);
    setRevealed(false);
    if (reviewIdx !== null) {
      const nextFiltered = langFilter === "all" ? next : next.filter((m) => m.languageCode === langFilter);
      if (nextFiltered.length === 0) setReviewIdx(null);
      else setReviewIdx(Math.min(reviewIdx, nextFiltered.length - 1));
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
            <AlertCircle className="w-6 h-6 shrink-0" />
            Sổ tay Lỗi sai (Mistake Notebook)
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Tự động lưu lại mọi câu làm sai từ Phòng thi, Đọc hiểu, Ngữ pháp và Luyện tập để ôn kỹ trước ngày thi thật.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {filtered.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setReviewIdx(reviewIdx === null ? 0 : null);
                setRevealed(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {reviewIdx === null ? `Ôn nhanh (${filtered.length} câu)` : "Thoát chế độ ôn"}
            </button>
          )}
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearAllMistakes();
                setItems([]);
                setReviewIdx(null);
              }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#1e1f24] hover:bg-rose-500/20 border border-[#2c2e36] text-xs text-zinc-400 hover:text-rose-300 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Xóa tất cả
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(["all", "en", "zh", "ko", "de"] as const).map((code) => {
          const active = langFilter === code;
          const cnt = code === "all" ? items.length : items.filter((m) => m.languageCode === code).length;
          return (
            <button
              key={code}
              type="button"
              onClick={() => {
                setLangFilter(code);
                setReviewIdx(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                active
                  ? "bg-[#243451] text-[#93b8fa] border-[#4b7bec]"
                  : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
              }`}
            >
              {code !== "all" && <FlagIcon code={code} className="w-4 h-3 rounded-[2px]" />}
              <span>{code === "all" ? "Tất cả" : code.toUpperCase()}</span>
              <span className="opacity-70">({cnt})</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Flash-Review Mode */}
      {reviewIdx !== null && filtered[reviewIdx] ? (
        <div className="p-6 rounded-2xl bg-[#1e1f24] border border-[#3d5b8c] space-y-4 max-w-2xl">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <FlagIcon code={filtered[reviewIdx].languageCode} className="w-5 h-3.5 rounded-[2px]" />
              <span>{SOURCE_LABELS[filtered[reviewIdx].source]}</span>
            </span>
            <span>
              Thẻ {reviewIdx + 1} / {filtered.length}
            </span>
          </div>

          <div className="text-base font-bold text-white leading-relaxed">
            {filtered[reviewIdx].prompt}
          </div>

          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200">
            Lần trước bạn chọn: <strong>{filtered[reviewIdx].yourAnswer || "(Bỏ trống)"}</strong>
          </div>

          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full py-3 rounded-xl bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-sm font-bold cursor-pointer"
            >
              Xem đáp án đúng &amp; giải thích
            </button>
          ) : (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-sm text-emerald-200 space-y-1">
                <div className="font-bold">✅ Đáp án đúng: {filtered[reviewIdx].correctAnswer}</div>
                <div className="text-xs opacity-90">{filtered[reviewIdx].explanationVi}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleMastered(filtered[reviewIdx].id)}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Đã nhớ kỹ (Xóa khỏi sổ sai)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRevealed(false);
                    setReviewIdx((reviewIdx + 1) % filtered.length);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#2a2c34] hover:bg-[#353844] text-zinc-200 text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Câu tiếp
                </button>
              </div>
            </div>
          )}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] text-center space-y-2.5">
          <BookOpenCheck className="w-10 h-10 text-emerald-400 mx-auto" />
          <div className="font-bold text-white">Sổ tay lỗi sai đang trống!</div>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Tuyệt vời! Khi bạn làm bài trong <strong>Phòng thi</strong>, <strong>Đọc hiểu</strong>, <strong>Ngữ pháp</strong> hoặc <strong>Kiểm tra từ vựng</strong>, bất kỳ câu nào làm sai sẽ tự động được gom về đây để ôn lại.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FlagIcon code={m.languageCode} className="w-5 h-3.5 rounded-[2px]" />
                    <span className="px-2 py-0.5 rounded bg-[#243451] text-[#93b8fa] text-[10px] font-bold">
                      {SOURCE_LABELS[m.source]}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(m.correctAnswer, m.languageCode, 0.9)}
                    className="p-1.5 rounded-lg bg-[#2a2c34] hover:bg-[#3b66f5] text-zinc-300 hover:text-white cursor-pointer"
                    title="Nghe đáp án đúng"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-sm font-semibold text-white leading-snug">{m.prompt}</div>

                <div className="grid grid-cols-1 gap-1.5 text-xs">
                  <div className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200">
                    ❌ Bạn chọn: {m.yourAnswer || "(Chưa chọn)"}
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-200">
                    ✅ Đáp án đúng: <strong>{m.correctAnswer}</strong>
                  </div>
                </div>

                {m.explanationVi && (
                  <p className="text-[11px] text-zinc-400 leading-relaxed">💡 {m.explanationVi}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleMastered(m.id)}
                className="w-full py-2 rounded-lg bg-[#243451] hover:bg-emerald-600 text-[#93b8fa] hover:text-white text-xs font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Đánh dấu đã khắc phục
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
