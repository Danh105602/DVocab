"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Search,
  Volume2,
  BookmarkPlus,
  CheckCircle2,
  ExternalLink,
  BookA,
  Sparkles,
  X,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import HanziStrokeGuide from "@/components/HanziStrokeGuide";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { deckUrl } from "@/lib/routes";
import { useDVocab } from "@/context/DVocabContext";
import { LANG_META, type DictionaryEntryDto, type LanguageCode } from "@/lib/types";

const QUICK_LOOKUPS: { label: string; lang: "all" | LanguageCode }[] = [
  { label: "cà phê", lang: "all" },
  { label: "môi trường", lang: "all" },
  { label: "sustainable", lang: "en" },
  { label: "nihao", lang: "zh" },
  { label: "坚持不懈", lang: "zh" },
  { label: "사랑", lang: "ko" },
  { label: "Bahnhof", lang: "de" },
  { label: "Gesundheit", lang: "de" },
];

function isExactMatch(entry: DictionaryEntryDto, q: string): boolean {
  const clean = q.trim().toLowerCase();
  if (!clean) return false;
  const bare = entry.word
    .replace(/^(der\/die|der|die|das)\s+/i, "")
    .replace(/,.*$/, "")
    .replace(/\s*\(.*?\)\s*$/, "")
    .trim()
    .toLowerCase();
  if (entry.word.trim().toLowerCase() === clean || bare === clean) return true;
  if (entry.secondaryScript?.trim().toLowerCase() === clean) return true;
  const glosses = entry.meaningVi
    .split(/[;,/|]/)
    .map((g) => g.replace(/^\([^)]*\)\s*/, "").trim().toLowerCase());
  return glosses.includes(clean);
}

export default function DictionaryStudio() {
  const { refreshProgress, selectedLanguage } = useDVocab();
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<"all" | LanguageCode>(selectedLanguage || "all");
  const [entries, setEntries] = useState<DictionaryEntryDto[]>([]);
  const [selected, setSelected] = useState<DictionaryEntryDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const reqSeqRef = useRef(0);

  useEffect(() => {
    if (selectedLanguage) {
      setLang(selectedLanguage);
    }
  }, [selectedLanguage]);

  const runSearch = useCallback(async (q: string, l: "all" | LanguageCode) => {
    const seq = ++reqSeqRef.current;
    setLoading(true);
    setSearchError(null);
    try {
      const res = await api.searchDictionary(q.trim(), l, 40);
      if (seq !== reqSeqRef.current) return;
      setEntries(res);
      setSelected((prev) => {
        if (!q.trim() && prev && res.some((r) => r.id === prev.id)) return prev;
        return res[0] || null;
      });
    } catch (e) {
      if (seq !== reqSeqRef.current) return;
      setSearchError(e instanceof Error ? e.message : "Không thể tra cứu từ điển lúc này.");
      setEntries([]);
    } finally {
      if (seq === reqSeqRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void runSearch(query, lang);
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query, lang, runSearch]);

  async function handleSaveToSrs(entry: DictionaryEntryDto) {
    try {
      await api.submitSrsReview(entry.id, 3);
      setSavedIds((prev) => new Set(prev).add(entry.id));
      refreshProgress();
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <BookA className="w-6 h-6 text-[#7aa2f7]" />
          <h1 className="text-2xl font-bold text-[#7aa2f7]">
            Từ điển siêu tốc {selectedLanguage ? LANG_META[selectedLanguage].name : "4 ngôn ngữ"} (82.000+ từ)
          </h1>
        </div>
        <p className="text-sm text-zinc-400 mt-1">
          Tra cứu chuẩn xác 100% bằng ngoại ngữ, Pinyin không dấu, danh từ Đức (không cần der/die/das), Hán–Việt hoặc nghĩa tiếng Việt có/không dấu trên cả 4 ngôn ngữ Anh · Trung · Hàn · Đức.
        </p>
      </div>

      {/* Search Bar & Language Filter */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runSearch(query, lang);
        }}
        className="flex flex-wrap items-center gap-3"
      >
        <div className="relative flex-1 min-w-[260px] flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nhập từ vựng, Pinyin (vd: nihao), nghĩa Việt (vd: cà phê, môi trường) hoặc từ Đức (vd: Bahnhof)..."
              className="w-full pl-10 pr-9 py-3 rounded-xl bg-[#1c1d22] border border-[#2f323d] focus:border-[#5b8def] outline-none text-sm text-white placeholder:text-zinc-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                title="Xóa từ khóa"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-4 py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            Tra từ
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(selectedLanguage
            ? ([selectedLanguage, "all"] as const)
            : (["all", "en", "zh", "ko", "de"] as const)
          ).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                lang === code
                  ? "bg-[#243451] text-[#93b8fa] border-[#3d5b8c]"
                  : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-zinc-500"
              }`}
            >
              {code !== "all" && <FlagIcon code={code} className="w-4 h-3 rounded-[2px]" />}
              <span>{code === "all" ? "Tất cả 4 ngôn ngữ" : `Chỉ ${LANG_META[code].name}`}</span>
            </button>
          ))}
        </div>
      </form>

      {/* Quick Lookup Chips */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="text-zinc-500 flex items-center gap-1 mr-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Tra nhanh:
        </span>
        {QUICK_LOOKUPS.filter(
          (item) => !selectedLanguage || item.lang === "all" || item.lang === selectedLanguage
        ).map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              setQuery(item.label);
              setLang(selectedLanguage && item.lang === "all" ? selectedLanguage : item.lang);
            }}
            className="px-2.5 py-1 rounded-lg bg-[#1e1f24] hover:bg-[#272a34] border border-[#2c2e36] text-zinc-300 hover:text-white cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Master-Detail Dictionary Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Results List */}
        <div className="lg:col-span-5 rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-3 space-y-2 max-h-[650px] overflow-y-auto">
          <div className="px-2 py-1 text-xs text-zinc-400 flex items-center justify-between">
            <span>{loading ? "Đang tìm kiếm..." : `Tìm thấy ${entries.length} kết quả phù hợp nhất`}</span>
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[#8ab4f8] hover:underline cursor-pointer"
              >
                Xóa lọc
              </button>
            )}
          </div>

          {searchError ? (
            <div className="p-6 text-center text-xs text-rose-300">{searchError}</div>
          ) : entries.length === 0 && !loading ? (
            <div className="p-8 text-center text-xs text-zinc-400">
              Không tìm thấy từ khớp với &quot;{query}&quot;. Hãy thử từ khóa ngắn hơn hoặc chọn &quot;Tất cả 4 ngôn ngữ&quot;.
            </div>
          ) : (
            entries.map((item) => {
              const active = selected?.id === item.id;
              const exact = isExactMatch(item, query);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start justify-between gap-2 ${
                    active
                      ? "bg-[#243451]/70 border-[#4c75c5]"
                      : "bg-[#14161c] border-[#262933] hover:border-zinc-500"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <FlagIcon code={item.languageCode} className="w-4 h-3 rounded-[2px] shrink-0" />
                      <span className="font-bold text-white text-sm truncate">{item.word}</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#272b36] text-[10px] text-[#8ab4f8] font-semibold">
                        {item.levelTag}
                      </span>
                      {exact && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                          Chính xác
                        </span>
                      )}
                    </div>
                    {item.phonetic && (
                      <div className="text-[11px] font-mono text-zinc-400 mt-0.5 truncate">
                        {item.phonetic}
                      </div>
                    )}
                    <div className="text-xs text-zinc-300 mt-0.5 line-clamp-1">{item.meaningVi}</div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Full Word Entry Inspector */}
        <div className="lg:col-span-7 rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-6">
          {!selected ? (
            <div className="p-14 text-center text-sm text-zinc-400">
              Chọn một từ ở danh sách bên trái để xem đầy đủ phát âm, nghĩa, ví dụ và cách viết.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <FlagIcon code={selected.languageCode} className="w-6 h-4 rounded-[2px]" />
                    <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                      {selected.levelTag}
                    </span>
                    {selected.partOfSpeech && (
                      <span className="px-2 py-0.5 rounded bg-[#252833] text-zinc-300 text-xs">
                        {selected.partOfSpeech}
                      </span>
                    )}
                    {selected.hanVietOrRoot && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-xs font-bold">
                        Hán-Việt: {selected.hanVietOrRoot}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h2 className="text-3xl font-extrabold text-white">{selected.word}</h2>
                    {selected.secondaryScript && (
                      <span className="text-lg text-zinc-400">({selected.secondaryScript})</span>
                    )}
                  </div>

                  {selected.phonetic && (
                    <div className="text-sm font-mono text-[#8ab4f8]">{selected.phonetic}</div>
                  )}
                </div>

                {/* Audio + Save SRS */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(selected.word, selected.languageCode, 1.0)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> Phát âm
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(selected.word, selected.languageCode, 0.72)}
                    className="px-3 py-2 rounded-xl bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
                  >
                    Chậm 0.7x
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveToSrs(selected)}
                    disabled={savedIds.has(selected.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      savedIds.has(selected.id)
                        ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                        : "bg-[#222530] hover:bg-[#243451] border-[#323645] text-zinc-100"
                    }`}
                  >
                    {savedIds.has(selected.id) ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã thêm SRS
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-3.5 h-3.5" /> Lưu ôn SRS
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Vietnamese Definition */}
              <div className="p-4 rounded-xl bg-[#14161c] border border-[#292c37]">
                <div className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-1">
                  Nghĩa tiếng Việt
                </div>
                <p className="text-base font-bold text-emerald-300">{selected.meaningVi}</p>
              </div>

              {/* Hanzi Stroke Animation for Chinese words */}
              {selected.languageCode === "zh" && (
                <div className="p-4 rounded-xl bg-[#14161c] border border-[#292c37]">
                  <div className="text-xs font-bold text-amber-300 mb-2">
                    Hướng dẫn viết từng nét chữ Hán
                  </div>
                  <HanziStrokeGuide word={selected.word} />
                </div>
              )}

              {/* Example Sentences */}
              {selected.examples.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Câu ví dụ thực tế
                  </div>
                  {selected.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#14161c] border border-[#292c37] flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-white">{ex.sentence}</p>
                        {ex.reading && (
                          <p className="text-xs font-mono text-[#8ab4f8]">{ex.reading}</p>
                        )}
                        <p className="text-xs text-zinc-400">{ex.translationVi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(ex.sentence, selected.languageCode)}
                        className="p-2 rounded-lg bg-[#222530] hover:bg-[#3b66f5] text-zinc-200 hover:text-white shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Link to Parent Deck */}
              <div className="pt-3 border-t border-[#282b36] flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  Thuộc bộ: <strong className="text-zinc-200">{selected.deckTitle}</strong>
                </span>
                <Link
                  href={deckUrl(selected.languageCode, selected.deckId)}
                  className="inline-flex items-center gap-1 text-[#8ab4f8] hover:underline font-semibold"
                >
                  Mở bộ từ này <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
