"use client";

import { useState } from "react";
import { Volume2, Lightbulb, BookOpen, Sparkles, PenTool } from "lucide-react";
import { speakText } from "@/lib/speech";
import HanziStrokeGuide from "./HanziStrokeGuide";
import type { LanguageCode, VocabularyItemDto } from "@/lib/types";

interface Props {
  item: VocabularyItemDto;
  languageCode: LanguageCode;
  compact?: boolean;
}

function getGermanArticleStyle(article?: string) {
  switch (article?.toLowerCase()) {
    case "der":
      return "bg-sky-500/20 text-sky-300 border-sky-400/50";
    case "die":
      return "bg-rose-500/20 text-rose-300 border-rose-400/50";
    case "das":
      return "bg-emerald-500/20 text-emerald-300 border-emerald-400/50";
    default:
      return "bg-amber-500/20 text-amber-300 border-amber-400/50";
  }
}

function getMasteryBadge(state: VocabularyItemDto["masteryState"]) {
  switch (state) {
    case "Mastered":
      return { label: "Thành thạo", cls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" };
    case "Reviewing":
      return { label: "Đang ôn SRS", cls: "bg-sky-500/20 text-sky-300 border-sky-500/40" };
    case "Learning":
      return { label: "Đang học", cls: "bg-amber-500/20 text-amber-300 border-amber-500/40" };
    default:
      return { label: "Từ mới", cls: "bg-slate-700/60 text-slate-300 border-slate-600" };
  }
}

export default function VocabDetailCard({ item, languageCode, compact = false }: Props) {
  const [showStrokes, setShowStrokes] = useState(false);
  const mastery = getMasteryBadge(item.masteryState);
  const meta = item.meta || {};

  return (
    <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-5 hover:border-[#424756] transition-all">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {languageCode === "de" && meta.article && (
              <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold border uppercase ${getGermanArticleStyle(meta.article)}`}>
                {meta.article}
              </span>
            )}
            <h3 className="text-2xl font-bold text-white tracking-tight">{item.word}</h3>
            {item.secondaryScript && languageCode !== "de" && (
              <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-sm font-medium border border-slate-700">
                {languageCode === "zh" ? `Phồn: ${item.secondaryScript}` : `Hanja: ${item.secondaryScript}`}
              </span>
            )}
            <span className="px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 text-xs font-semibold">
              {item.partOfSpeech}
            </span>
            {item.levelTag && (
              <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs font-medium">
                {item.levelTag}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            {item.phonetic && (
              <span className="font-mono text-indigo-300 font-medium">{item.phonetic}</span>
            )}
            {item.hanVietOrRoot && (
              <span className="text-amber-300/90 text-xs bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 rounded-full">
                Gốc / Hán-Việt: <strong>{item.hanVietOrRoot}</strong>
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${mastery.cls}`}>
            {mastery.label}
          </span>
          <button
            type="button"
            onClick={() => speakText(item.word, languageCode, 1.0)}
            title="Nghe phát âm chuẩn"
            className="p-2 rounded-xl bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors border border-indigo-500/30 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => speakText(item.word, languageCode, 0.72)}
            title="Nghe chậm 0.75x"
            className="px-2 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold border border-slate-700 cursor-pointer"
          >
            0.75x
          </button>
        </div>
      </div>

      {/* Meaning */}
      <div className="mt-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
        <p className="text-base font-semibold text-emerald-300">{item.meaningVi}</p>
        {item.meaningTarget && (
          <p className="text-xs text-slate-400 mt-1 italic">{item.meaningTarget}</p>
        )}
      </div>

      {/* Language-Specific Linguistic Breakdown */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
        {/* ENGLISH */}
        {languageCode === "en" && (
          <>
            {meta.wordFamily && meta.wordFamily.length > 0 && (
              <div className="p-2.5 rounded-xl bg-blue-950/30 border border-blue-800/40">
                <div className="text-blue-300 font-semibold mb-1">Word Family</div>
                <div className="flex flex-wrap gap-1.5">
                  {meta.wordFamily.map((wf) => (
                    <span key={wf} className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-200">{wf}</span>
                  ))}
                </div>
              </div>
            )}
            {meta.collocations && meta.collocations.length > 0 && (
              <div className="p-2.5 rounded-xl bg-indigo-950/30 border border-indigo-800/40">
                <div className="text-indigo-300 font-semibold mb-1">Collocations thường gặp</div>
                <div className="flex flex-wrap gap-1.5">
                  {meta.collocations.map((col) => (
                    <span key={col} className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-200">{col}</span>
                  ))}
                </div>
              </div>
            )}
            {(meta.synonyms?.length || meta.antonyms?.length) ? (
              <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/60 md:col-span-2 flex flex-wrap gap-4">
                {meta.synonyms && meta.synonyms.length > 0 && (
                  <div>
                    <span className="text-emerald-400 font-semibold">Đồng nghĩa: </span>
                    <span className="text-slate-200">{meta.synonyms.join(", ")}</span>
                  </div>
                )}
                {meta.antonyms && meta.antonyms.length > 0 && (
                  <div>
                    <span className="text-rose-400 font-semibold">Trái nghĩa: </span>
                    <span className="text-slate-200">{meta.antonyms.join(", ")}</span>
                  </div>
                )}
              </div>
            ) : null}
          </>
        )}

        {/* KOREAN */}
        {languageCode === "ko" && (
          <>
            {(meta.politenessFormal || meta.politenessPolite || meta.politenessCasual) && (
              <div className="p-2.5 rounded-xl bg-pink-950/30 border border-pink-800/40 md:col-span-2">
                <div className="text-pink-300 font-semibold mb-1.5">3 Cấp độ Kính ngữ (높임말 / 반말)</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {meta.politenessFormal && (
                    <div className="bg-slate-900/70 rounded-lg p-2 border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Trang trọng (격식체)</span>
                      <span className="text-white font-semibold">{meta.politenessFormal}</span>
                    </div>
                  )}
                  {meta.politenessPolite && (
                    <div className="bg-slate-900/70 rounded-lg p-2 border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Lịch sự (해요체)</span>
                      <span className="text-pink-200 font-semibold">{meta.politenessPolite}</span>
                    </div>
                  )}
                  {meta.politenessCasual && (
                    <div className="bg-slate-900/70 rounded-lg p-2 border border-slate-800">
                      <span className="text-slate-400 block text-[11px]">Thân mật (반말)</span>
                      <span className="text-slate-200 font-semibold">{meta.politenessCasual}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            {meta.honorific && (
              <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-800/40 md:col-span-2">
                <span className="text-purple-300 font-semibold">Tôn kính ngữ (-시-): </span>
                <span className="text-white font-medium">{meta.honorific}</span>
                {meta.stem && <span className="text-slate-400 ml-3">Gốc từ: {meta.stem}</span>}
              </div>
            )}
          </>
        )}

        {/* CHINESE */}
        {languageCode === "zh" && (
          <div className="md:col-span-2 space-y-2.5">
            <div className="p-2.5 rounded-xl bg-red-950/30 border border-red-800/40 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {meta.tones && (
                <div>
                  <span className="text-slate-400 block text-[11px]">Thanh điệu</span>
                  <span className="text-red-200 font-semibold">{meta.tones}</span>
                </div>
              )}
              {meta.radical && (
                <div>
                  <span className="text-slate-400 block text-[11px]">Bộ thủ (部首)</span>
                  <span className="text-amber-200 font-semibold">{meta.radical}</span>
                </div>
              )}
              {meta.strokeCount && (
                <div>
                  <span className="text-slate-400 block text-[11px]">Tổng số nét</span>
                  <span className="text-white font-semibold">{meta.strokeCount} nét</span>
                </div>
              )}
              {meta.measureWord && (
                <div>
                  <span className="text-slate-400 block text-[11px]">Lượng từ (量词)</span>
                  <span className="text-emerald-300 font-semibold">{meta.measureWord}</span>
                </div>
              )}
            </div>

            {meta.strokeOrder && !showStrokes && (
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-red-900/40 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-300 flex-1 min-w-[200px]">
                  <span className="text-red-300 font-semibold">Cách viết (Bút thuận): </span>
                  {meta.strokeOrder}
                </div>
                <button
                  type="button"
                  onClick={() => setShowStrokes(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" /> Xem hoạt ảnh & Tập viết nét
                </button>
              </div>
            )}

            {!meta.strokeOrder && !showStrokes && (
              <button
                type="button"
                onClick={() => setShowStrokes(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/80 hover:bg-red-500 text-white text-xs font-bold cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5" /> Mở hướng dẫn viết từng nét chữ Hán
              </button>
            )}

            {showStrokes && (
              <div className="space-y-1.5">
                <HanziStrokeGuide
                  word={item.word}
                  strokeOrder={meta.strokeOrder}
                  writingRule={meta.writingRule}
                  autoAnimate
                />
                <button
                  type="button"
                  onClick={() => setShowStrokes(false)}
                  className="text-[11px] text-slate-400 hover:text-slate-200 underline cursor-pointer"
                >
                  Thu gọn khung tập viết
                </button>
              </div>
            )}
          </div>
        )}

        {/* GERMAN */}
        {languageCode === "de" && (
          <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-800/40 md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
            {meta.plural && (
              <div>
                <span className="text-slate-400 block text-[11px]">Số nhiều (Plural)</span>
                <span className="text-amber-200 font-semibold">{meta.plural}</span>
              </div>
            )}
            {meta.verbPrasens && (
              <div>
                <span className="text-slate-400 block text-[11px]">Präsens / Präteritum</span>
                <span className="text-white font-semibold">{meta.verbPrasens} · {meta.verbPrateritum}</span>
              </div>
            )}
            {meta.verbPerfekt && (
              <div>
                <span className="text-slate-400 block text-[11px]">Perfekt</span>
                <span className="text-emerald-300 font-semibold">{meta.verbPerfekt}</span>
              </div>
            )}
            {meta.caseGov && (
              <div className="sm:col-span-3">
                <span className="text-slate-400">Cách đi kèm (Kasus): </span>
                <span className="text-sky-300 font-semibold">{meta.caseGov}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Examples & Mnemonic */}
      {!compact && item.examples && item.examples.length > 0 && (
        <div className="mt-3 space-y-2">
          {item.examples.map((ex, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-800/40 border border-slate-800 flex items-start justify-between gap-2">
              <div className="space-y-0.5 text-sm">
                <div className="flex items-center gap-1.5 text-slate-100 font-medium">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{ex.sentence}</span>
                </div>
                {ex.reading && <p className="text-xs text-indigo-300/80 pl-5">{ex.reading}</p>}
                <p className="text-xs text-slate-400 pl-5">{ex.translationVi}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(ex.sentence, languageCode, 0.95)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                title="Nghe câu ví dụ"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {!compact && item.mnemonic && (
        <div className="mt-3 flex items-start gap-2 text-xs text-amber-200/90 bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5">
          <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span><strong>Mẹo nhớ nhanh:</strong> {item.mnemonic}</span>
        </div>
      )}

      {!compact && item.repetitions > 0 && (
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>Đã ôn {item.repetitions} lần theo SRS SM-2</span>
        </div>
      )}
    </div>
  );
}
