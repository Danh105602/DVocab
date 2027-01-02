"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { useDVocab } from "@/context/DVocabContext";
import { deckUrl, LEVEL_TIERS, topicUrl } from "@/lib/routes";
import { LANG_META, type LanguageCode, type VocabularyDeckSummaryDto } from "@/lib/types";

interface LanguageFolderViewProps {
  lang: LanguageCode;
}

const CATEGORY_ORDER = [
  "Lộ trình CEFR",
  "Luyện thi HSK 3.0",
  "Luyện thi TOPIK",
  "Lộ trình CEFR (Goethe)",
  "Luyện thi IELTS",
  "Luyện thi TOEIC",
  "Cấu trúc giao tiếp",
  "Giao tiếp & K-Drama",
  "Thành ngữ & Quán dụng ngữ",
  "Từ vựng chuyên đề",
];

export default function LanguageFolderView({ lang }: LanguageFolderViewProps) {
  const { allDecks, clearSelectedLanguage } = useDVocab();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const langDecks = useMemo(
    () => allDecks.filter((d) => d.languageCode === lang && d.visibility === "Official"),
    [allDecks, lang]
  );

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, VocabularyDeckSummaryDto[]>();
    for (const deck of langDecks) {
      const cat = deck.category || "Tổng hợp";
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat)!.push(deck);
    }

    const tierOrder = LEVEL_TIERS[lang] || [];
    const entries = Array.from(map.entries()).map(([cat, list]) => {
      const sorted = [...list].sort((a, b) => {
        const ia = tierOrder.indexOf(a.levelTag);
        const ib = tierOrder.indexOf(b.levelTag);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.title.localeCompare(b.title);
      });
      return [cat, sorted] as const;
    });

    entries.sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a[0]);
      const ib = CATEGORY_ORDER.indexOf(b[0]);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a[0].localeCompare(b[0]);
    });

    return entries;
  }, [lang, langDecks]);

  const categories = useMemo(() => groupedByCategory.map(([cat]) => cat), [groupedByCategory]);
  const visibleGroups = useMemo(
    () =>
      activeCategory === "all"
        ? groupedByCategory
        : groupedByCategory.filter(([cat]) => cat === activeCategory),
    [activeCategory, groupedByCategory]
  );

  const totalCards = langDecks.reduce((s, d) => s + d.wordCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <FlagIcon code={lang} className="w-10 h-7 rounded shadow" />
          <div>
            <h1 className="text-2xl font-bold text-[#7aa2f7]">
              {LANG_META[lang].name} ({LANG_META[lang].native})
            </h1>
            <p className="text-sm text-zinc-400 mt-0.5">
              {langDecks.length} bộ từ vựng &amp; chuyên đề · {totalCards.toLocaleString("vi-VN")} thẻ đầy đủ phát âm, nghĩa Việt, ví dụ
              {lang === "zh" ? " và cách viết chữ Hán từng nét." : "."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={clearSelectedLanguage}
          className="px-3.5 py-2 rounded-lg bg-[#1e1f24] hover:bg-[#272931] border border-[#2c2e36] text-xs font-semibold text-zinc-200 cursor-pointer"
        >
          ← Đổi ngôn ngữ
        </button>
      </div>

      {/* Category Filter Pills (GVocab-style) */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            activeCategory === "all"
              ? "bg-[#243451] text-[#8ab4f8] border-[#3d5b8c]"
              : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-zinc-500"
          }`}
        >
          Tất cả ({langDecks.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(activeCategory === cat ? "all" : cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              activeCategory === cat
                ? "bg-[#243451] text-[#8ab4f8] border-[#3d5b8c]"
                : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-zinc-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grouped Tracks Section by Section */}
      <div className="space-y-7">
        {visibleGroups.map(([category, decks]) => (
          <section key={category} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                <h2 className="text-[15px] font-bold text-white">{category}</h2>
                <span className="text-xs text-zinc-500">
                  ({decks.length} bộ · {decks.reduce((s, d) => s + d.wordCount, 0).toLocaleString("vi-VN")} thẻ)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {decks.map((d) => {
                const pct = d.wordCount > 0 ? Math.round((d.masteredCount / d.wordCount) * 100) : 0;
                return (
                  <div
                    key={d.id}
                    className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex flex-col justify-between gap-3"
                  >
                    <Link
                      href={deckUrl(lang, d.id)}
                      className="flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                            {d.levelTag}
                          </span>
                          <span className="text-xs text-zinc-400">
                            {d.wordCount.toLocaleString("vi-VN")} thẻ
                          </span>
                        </div>
                        <h3 className="font-bold text-white text-[15px]">{d.title}</h3>
                        <p className="text-xs text-zinc-400 line-clamp-2">{d.description}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0 mt-1" />
                    </Link>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#282a32]">
                      <div className="flex-1">
                        <div className="h-1.5 rounded-full bg-[#2a2c35] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#5b8def]"
                            style={{ width: `${Math.max(6, pct)}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-[11px] text-zinc-400 shrink-0">
                        Thành thạo {pct}%
                      </span>
                      <Link
                        href={topicUrl(lang, d.id, "all", "learn")}
                        className="px-2.5 py-1 rounded-md bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-semibold"
                      >
                        Học ngay
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
