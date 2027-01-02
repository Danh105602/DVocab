"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, BadgeCheck, Pin, ChevronRight } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import LanguageFolderView from "@/components/vocabulary/LanguageFolderView";
import { useDVocab } from "@/context/DVocabContext";
import { deckUrl, langUrl } from "@/lib/routes";

export default function VocabularyHub() {
  const { orderedLanguages, languages, allDecks, pinnedLangs, togglePin, selectedLanguage } = useDVocab();
  const [search, setSearch] = useState("");

  // When the user has chosen a focused language workspace, show ONLY that language's vocabulary decks!
  if (selectedLanguage) {
    return <LanguageFolderView lang={selectedLanguage} />;
  }

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return allDecks.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.levelTag.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [allDecks, search]);

  const starterDecks = useMemo(
    () =>
      allDecks
        .filter((d) => ["A1", "HSK 1", "TOPIK 1"].includes(d.levelTag))
        .slice(0, 4),
    [allDecks]
  );

  const featuredTracks = useMemo(
    () =>
      allDecks
        .filter((d) =>
          ["IELTS Core", "TOEIC", "Lượng từ", "K-Drama", "Động từ tách", "Phrasal"].includes(
            d.levelTag
          )
        )
        .slice(0, 6),
    [allDecks]
  );

  const totalCards = languages.reduce((s, l) => s + l.wordCount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#7aa2f7]">Bộ từ vựng</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Từ vựng DVocab biên soạn rõ ràng theo chủ đề cho giao tiếp và luyện thi IELTS, TOEIC, HSK, TOPIK, Goethe.
        </p>
      </div>

      {/* Global Search Bar */}
      <div className="relative max-w-xl">
        <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm học phần công khai, cấp độ (IELTS, TOEIC, HSK 1, TOPIK, K-Drama, A1...)..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1c1d22] border border-[#2e3038] focus:border-[#5b8def] outline-none text-sm text-zinc-100 placeholder:text-zinc-500"
        />
      </div>

      {search.trim() ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
            <h2 className="text-sm font-bold text-white">
              Kết quả tìm kiếm ({searchResults.length} bộ từ)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {searchResults.map((d) => (
              <Link
                key={d.id}
                href={deckUrl(d.languageCode, d.id)}
                className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FlagIcon code={d.languageCode} />
                  <div className="min-w-0">
                    <div className="font-semibold text-white text-sm truncate">{d.title}</div>
                    <div className="text-xs text-zinc-400 mt-0.5">
                      {d.category} · {d.levelTag} · {d.wordCount.toLocaleString("vi-VN")} thẻ
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Official Language Folders */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-4 rounded-full bg-amber-400" />
              <h2 className="text-[15px] font-bold text-white">Thư mục chính thức</h2>
              <BadgeCheck className="w-4 h-4 text-[#7aa2f7] fill-[#7aa2f7]/20" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {orderedLanguages.map((lang) => {
                const isPinned = pinnedLangs.includes(lang.code);
                return (
                  <div
                    key={lang.code}
                    className="group relative rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between"
                  >
                    <Link
                      href={langUrl(lang.code)}
                      className="flex-1 px-5 py-4 flex items-center gap-3.5 min-w-0"
                    >
                      <FlagIcon code={lang.code} className="w-8 h-5 rounded-[3px] shadow-sm shrink-0" />
                      <div className="min-w-0">
                        <div className="font-bold text-white text-[15px] group-hover:text-[#93b8fa] transition-colors">
                          {lang.name}
                        </div>
                        <div className="text-xs text-zinc-400 mt-0.5">
                          {lang.deckCount} bộ chuyên đề &amp; cấp độ · {lang.wordCount.toLocaleString("vi-VN")} thẻ
                        </div>
                      </div>
                    </Link>

                    <button
                      type="button"
                      title={isPinned ? "Bỏ ghim" : "Ghim lên đầu"}
                      onClick={() => togglePin(lang.code)}
                      className={`mr-3 p-2 rounded-lg transition-colors cursor-pointer ${
                        isPinned
                          ? "text-[#7aa2f7] bg-[#243451]"
                          : "text-zinc-500 hover:text-zinc-200 hover:bg-[#2a2c34]"
                      }`}
                    >
                      <Pin className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* GVocab-style Featured Specialized Tracks */}
          {featuredTracks.length > 0 && (
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-[3px] h-4 rounded-full bg-indigo-400" />
                  <h2 className="text-[15px] font-bold text-white">
                    Bộ chuyên đề luyện thi &amp; giao tiếp nổi bật
                  </h2>
                </div>
                <span className="text-xs text-zinc-500">
                  IELTS · TOEIC · Lượng từ · K-Drama · Động từ tách
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {featuredTracks.map((d) => (
                  <Link
                    key={d.id}
                    href={deckUrl(d.languageCode, d.id)}
                    className="px-4 py-3.5 rounded-xl bg-[#1a1b20] border border-[#282a32] hover:border-[#4b6cb7] flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FlagIcon code={d.languageCode} className="w-6 h-4 rounded-[2px] shrink-0" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-[10px] font-bold">
                            {d.levelTag}
                          </span>
                          <span className="text-[11px] text-zinc-400">{d.wordCount} thẻ</span>
                        </div>
                        <div className="text-sm font-semibold text-zinc-100 truncate mt-1">
                          {d.title}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Starter Decks */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                <h2 className="text-[15px] font-bold text-white">
                  Lộ trình đề xuất bắt đầu ngay
                </h2>
              </div>
              <span className="text-xs text-zinc-500">
                Tổng {allDecks.length} bộ · {totalCards.toLocaleString("vi-VN")} thẻ
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {starterDecks.map((d) => (
                <Link
                  key={d.id}
                  href={deckUrl(d.languageCode, d.id)}
                  className="px-4 py-3.5 rounded-xl bg-[#1a1b20] border border-[#282a32] hover:border-[#4b6cb7] flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FlagIcon code={d.languageCode} className="w-6 h-4 rounded-[2px] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-zinc-100 truncate">{d.title}</div>
                      <div className="text-xs text-zinc-400">
                        {d.levelTag} · {d.wordCount.toLocaleString("vi-VN")} từ đầy đủ ví dụ &amp; phát âm
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
