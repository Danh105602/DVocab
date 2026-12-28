"use client";

import { useState } from "react";
import { Volume2, PenTool, ChevronDown, ChevronUp } from "lucide-react";
import { speakText } from "@/lib/speech";
import HanziStrokeGuide from "./HanziStrokeGuide";
import type { LanguageCode, VocabularyItemDto } from "@/lib/types";

interface Props {
  items: VocabularyItemDto[];
  languageCode: LanguageCode;
  startIndex?: number;
}

function getArticleBadge(article?: string) {
  switch (article?.toLowerCase()) {
    case "der":
      return "bg-sky-500/15 text-sky-300 border-sky-500/40";
    case "die":
      return "bg-rose-500/15 text-rose-300 border-rose-500/40";
    case "das":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
    default:
      return "bg-amber-500/15 text-amber-300 border-amber-500/40";
  }
}

export default function VocabTableView({ items, languageCode, startIndex = 0 }: Props) {
  const [expandedStrokeId, setExpandedStrokeId] = useState<string | null>(null);

  return (
    <div className="space-y-2.5">
      {/* Column Header (Desktop) */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-5 py-2.5 rounded-xl bg-[#191a1f] border border-[#2c2e36] text-xs font-semibold text-zinc-400 uppercase tracking-wide">
        <div className="col-span-3">Từ vựng & Phát âm</div>
        <div className="col-span-3">Dịch nghĩa & Đặc điểm</div>
        <div className={languageCode === "zh" ? "col-span-4" : "col-span-6"}>Câu ví dụ</div>
        {languageCode === "zh" && <div className="col-span-2 text-right">Cách viết Hán tự</div>}
      </div>

      {items.map((item, idx) => {
        const meta = item.meta || {};
        const ex = item.examples?.[0];
        const isStrokeOpen = expandedStrokeId === item.id;

        return (
          <div
            key={item.id}
            className="rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#3f4454] transition-colors overflow-hidden"
          >
            <div className="p-4 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Column 1: Word & Pronunciation */}
              <div className="lg:col-span-3 space-y-1.5">
                <div className="flex items-start gap-2.5">
                  <span className="text-xs font-mono text-zinc-500 pt-1.5 w-8 shrink-0">
                    {startIndex + idx + 1}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {languageCode === "de" && meta.article && (
                        <span
                          className={`px-1.5 py-0.5 rounded text-[11px] font-bold border uppercase ${getArticleBadge(meta.article)}`}
                        >
                          {meta.article}
                        </span>
                      )}
                      <span className="text-xl font-bold text-white tracking-tight">
                        {item.word}
                      </span>
                      {item.secondaryScript && languageCode !== "de" && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-[#272931] text-zinc-300 border border-[#353844]">
                          {item.secondaryScript}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      {item.phonetic && (
                        <span className="font-mono text-sm text-[#7aa2f7]">
                          {item.phonetic}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => speakText(item.word, languageCode, 1.0)}
                        title="Nghe phát âm chuẩn"
                        className="p-1.5 rounded-lg bg-[#252833] hover:bg-[#3b66f5] text-zinc-200 hover:text-white transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(item.word, languageCode, 0.72)}
                        title="Nghe chậm 0.75x"
                        className="px-1.5 py-0.5 rounded-md bg-[#252833] hover:bg-[#333745] text-[11px] text-zinc-300 font-medium cursor-pointer"
                      >
                        0.75x
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: Meaning & Key Linguistic Info */}
              <div className="lg:col-span-3 space-y-1.5">
                <div className="text-[15px] font-semibold text-emerald-300 leading-snug">
                  {item.meaningVi}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-[#272931] text-zinc-300">
                    {item.partOfSpeech}
                  </span>
                  {item.hanVietOrRoot && (
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {item.hanVietOrRoot}
                    </span>
                  )}
                  {languageCode === "de" && meta.plural && (
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-200">
                      Pl: {meta.plural}
                    </span>
                  )}
                  {languageCode === "de" && meta.verbPerfekt && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-200">
                      {meta.verbPerfekt}
                    </span>
                  )}
                  {languageCode === "ko" && meta.politenessPolite && (
                    <span className="px-2 py-0.5 rounded bg-pink-500/10 text-pink-200">
                      해요체: {meta.politenessPolite}
                    </span>
                  )}
                  {languageCode === "zh" && meta.radical && (
                    <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-200">
                      Bộ: {meta.radical} · {meta.strokeCount} nét
                    </span>
                  )}
                  {languageCode === "zh" && meta.measureWord && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-200">
                      Lượng từ: {meta.measureWord}
                    </span>
                  )}
                  {languageCode === "en" && meta.collocations && meta.collocations[0] && (
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-200">
                      {meta.collocations[0]}
                    </span>
                  )}
                </div>
              </div>

              {/* Column 3: Example Sentence */}
              <div className={languageCode === "zh" ? "lg:col-span-4" : "lg:col-span-6"}>
                {ex ? (
                  <div className="flex items-start justify-between gap-2 p-2.5 rounded-lg bg-[#16171b] border border-[#262830]">
                    <div className="space-y-0.5 text-sm min-w-0">
                      <p className="text-zinc-100 leading-relaxed">{ex.sentence}</p>
                      {ex.reading && (
                        <p className="text-xs font-mono text-[#7aa2f7]/90">{ex.reading}</p>
                      )}
                      <p className="text-xs text-zinc-400">{ex.translationVi}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(ex.sentence, languageCode, 0.92)}
                      title="Nghe câu ví dụ"
                      className="p-1.5 rounded-lg bg-[#252833] hover:bg-[#3b66f5] text-zinc-300 hover:text-white shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <span className="text-xs text-zinc-500 italic">Chưa có câu ví dụ</span>
                )}
              </div>

              {/* Column 4 (Chinese Only): Stroke Order Toggle */}
              {languageCode === "zh" && (
                <div className="lg:col-span-2 flex lg:justify-end items-start">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedStrokeId(isStrokeOpen ? null : item.id)
                    }
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      isStrokeOpen
                        ? "bg-red-600 border-red-500 text-white"
                        : "bg-[#252833] border-[#353844] text-zinc-200 hover:border-red-400/60"
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Cách viết</span>
                    {isStrokeOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Expandable Chinese Stroke Guide */}
            {languageCode === "zh" && isStrokeOpen && (
              <div className="px-5 pb-4 pt-1 border-t border-[#262830] bg-[#17181c]">
                <HanziStrokeGuide
                  word={item.word}
                  strokeOrder={meta.strokeOrder}
                  writingRule={meta.writingRule}
                  autoAnimate
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
