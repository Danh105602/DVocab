"use client";

import { useState } from "react";
import { X, Sparkles, Upload, FileText, CheckCircle2, BookPlus } from "lucide-react";
import { api } from "@/lib/api";
import type { ExtractedVocabWordDto, LanguageCode } from "@/lib/types";

interface Props {
  onClose: () => void;
  onDeckCreated: (deckId: string) => void;
}

export default function SmartImportModal({ onClose, onDeckCreated }: Props) {
  const [mode, setMode] = useState<"article" | "csv">("article");
  const [lang, setLang] = useState<LanguageCode>("en");
  const [deckTitle, setDeckTitle] = useState("");
  const [rawText, setRawText] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<ExtractedVocabWordDto[] | null>(null);
  const [matchedCount, setMatchedCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const txt = await file.text();
    setRawText(txt);
    if (!deckTitle) {
      setDeckTitle(file.name.replace(/\.(csv|tsv|txt)$/i, ""));
    }
  }

  async function handleAnalyze(createDeck: boolean) {
    if (!rawText.trim()) {
      setError("Hãy dán đoạn văn hoặc danh sách từ vựng (CSV / Anki TSV) trước.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await api.extractVocabSmart({
        languageCode: lang,
        rawText,
        mode,
        createDeck,
        deckTitle: deckTitle || undefined,
      });
      setPreview(res.words);
      setMatchedCount(res.matchedCount);
      if (createDeck && res.createdDeckId) {
        onDeckCreated(res.createdDeckId);
        onClose();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Không thể tách từ vựng lúc này.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-[#1e1f24] border border-[#2c2e36] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        <div className="p-4 sm:p-5 border-b border-[#2c2e36] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Nhập từ vựng thông minh (Đoạn văn / CSV / Anki TSV)
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Dán bài báo để tự tra từ điển 21.000+ từ DVocab hoặc nhập file CSV/Anki tạo bộ thẻ cá nhân ngay.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-[#2a2c34] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode("article")}
              className={`p-3 rounded-xl border text-left text-xs font-semibold cursor-pointer ${
                mode === "article"
                  ? "bg-[#243451] border-[#4b7bec] text-white"
                  : "bg-[#17181c] border-[#2c2e36] text-zinc-300"
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                <FileText className="w-4 h-4 text-[#8ab4f8]" /> Tách từ từ đoạn văn / bài báo
              </div>
              <div className="text-[11px] text-zinc-400 mt-1">
                Tự khớp phiên âm IPA/Pinyin &amp; nghĩa Việt từ kho DVocab
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMode("csv")}
              className={`p-3 rounded-xl border text-left text-xs font-semibold cursor-pointer ${
                mode === "csv"
                  ? "bg-[#243451] border-[#4b7bec] text-white"
                  : "bg-[#17181c] border-[#2c2e36] text-zinc-300"
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                <Upload className="w-4 h-4 text-emerald-400" /> Nhập CSV / Anki TSV
              </div>
              <div className="text-[11px] text-zinc-400 mt-1">
                Mỗi dòng: từ, nghĩa tiếng Việt, phiên âm (hoặc upload file)
              </div>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="px-3 py-2 rounded-xl bg-[#141518] border border-[#2e3038] text-xs text-white"
            >
              <option value="en">🇬🇧 Tiếng Anh</option>
              <option value="zh">🇨🇳 Tiếng Trung</option>
              <option value="ko">🇰🇷 Tiếng Hàn</option>
              <option value="de">🇩🇪 Tiếng Đức</option>
            </select>
            <input
              value={deckTitle}
              onChange={(e) => setDeckTitle(e.target.value)}
              placeholder="Tên bộ từ mới (tùy chọn)..."
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#141518] border border-[#2e3038] text-xs text-white outline-none focus:border-[#4b7bec]"
            />
          </div>

          {mode === "csv" && (
            <label className="flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-[#3d5b8c] bg-[#141518] text-xs text-[#8ab4f8] cursor-pointer hover:bg-[#1a1d26]">
              <Upload className="w-4 h-4" /> Chọn file .csv / .tsv / .txt (Anki Export) từ máy
              <input type="file" accept=".csv,.tsv,.txt" onChange={handleFileUpload} className="hidden" />
            </label>
          )}

          <textarea
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder={
              mode === "article"
                ? "Dán 1 đoạn báo, email hoặc bài đọc tiếng Anh/Trung/Hàn/Đức vào đây..."
                : "Ví dụ:\nresilient, kiên cường / bền bỉ, /rɪˈzɪl.jənt/\ncollaboration, sự hợp tác, /kəˌlæb.əˈreɪ.ʃən/"
            }
            className="w-full p-3.5 rounded-xl bg-[#141518] border border-[#2e3038] text-xs text-white outline-none focus:border-[#4b7bec]"
          />

          {error && (
            <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200">
              {error}
            </div>
          )}

          {preview && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">
                  Tìm thấy {preview.length} từ vựng ({matchedCount} từ khớp từ điển chuẩn)
                </span>
              </div>
              <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                {preview.slice(0, 20).map((w, i) => (
                  <div
                    key={i}
                    className="px-3 py-2 rounded-lg bg-[#141518] border border-[#2c2e36] flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-white">{w.word}</span>
                      {w.phonetic && <span className="ml-2 font-mono text-[#8ab4f8]">{w.phonetic}</span>}
                      <div className="text-zinc-400 truncate">{w.meaningVi}</div>
                    </div>
                    {w.matchedInDictionary && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold shrink-0">
                        <CheckCircle2 className="w-3 h-3" /> {w.levelTag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[#2c2e36] flex items-center justify-end gap-2 bg-[#1a1b20]">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleAnalyze(false)}
            className="px-4 py-2 rounded-xl bg-[#2a2c34] hover:bg-[#353844] text-zinc-200 text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            {loading ? "Đang phân tích..." : "Xem trước từ tách được"}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleAnalyze(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            <BookPlus className="w-4 h-4" /> Tạo bộ từ &amp; Học ngay
          </button>
        </div>
      </div>
    </div>
  );
}
