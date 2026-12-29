"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Layers,
  Search,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import type { ArenaMode } from "@/components/StudyArena";
import {
  LANG_META,
  type DeckTopicSummaryDto,
  type DeckTopicsResponseDto,
} from "@/lib/types";

interface Props {
  data: DeckTopicsResponseDto;
  loading?: boolean;
  onBack: () => void;
  onSelectTopic: (topic: DeckTopicSummaryDto, startMode?: ArenaMode | null) => void;
  onViewAllWords: () => void;
}

function getBadgeStyle(badge: string): string {
  const b = badge.toLowerCase();
  if (b.includes("phổ biến")) {
    return "bg-amber-500/15 text-amber-300 border-amber-500/25";
  }
  if (b.includes("giao tiếp")) {
    return "bg-emerald-500/15 text-emerald-300 border-emerald-500/25";
  }
  if (b.includes("trọng tâm") || b.includes("thi")) {
    return "bg-indigo-500/15 text-indigo-300 border-indigo-500/25";
  }
  if (b.includes("học thuật") || b.includes("chuyên sâu") || b.includes("viết luận")) {
    return "bg-violet-500/15 text-violet-300 border-violet-500/25";
  }
  return "bg-sky-500/15 text-sky-300 border-sky-500/25";
}

export default function DeckTopicList({
  data,
  loading = false,
  onBack,
  onSelectTopic,
  onViewAllWords,
}: Props) {
  const [query, setQuery] = useState("");
  const { deck, topics } = data;
  const langMeta = LANG_META[deck.languageCode];

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.badge.toLowerCase().includes(q) ||
        t.sampleWords.some((w) => w.toLowerCase().includes(q))
    );
  }, [topics, query]);

  return (
    <div className="space-y-5">
      {/* Top Action & Back Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách cấp độ {langMeta?.name}
        </button>

        <button
          type="button"
          onClick={onViewAllWords}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1e1f24] hover:bg-[#243451] border border-[#2c2e36] hover:border-[#4b7bec] text-xs font-semibold text-zinc-200 hover:text-white cursor-pointer transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#8ab4f8]" />
          Xem tất cả {deck.wordCount.toLocaleString("vi-VN")} thẻ
        </button>
      </div>

      {/* Heading Matching Reference Style ("Từ vựng A1") */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <FlagIcon code={deck.languageCode} className="w-8 h-5 rounded-[3px] shadow-sm" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#7aa2f7] tracking-tight">
              Từ vựng {deck.levelTag}
            </h1>
          </div>
          <p className="text-sm text-zinc-400">
            {deck.title} · <strong className="text-zinc-200">{topics.length} chủ đề</strong> rõ ràng ·{" "}
            <strong className="text-zinc-200">{deck.wordCount.toLocaleString("vi-VN")} thẻ</strong> (mỗi chủ đề gồm từ, dịch nghĩa, phát âm &amp; ví dụ đầy đủ).
          </p>
        </div>

        {/* Search Topics */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Tìm chủ đề trong ${deck.levelTag}...`}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#1c1d22] border border-[#2e3038] text-xs text-white placeholder:text-zinc-500 outline-none focus:border-[#4b7bec]"
          />
        </div>
      </div>

      {/* Numbered Topic Cards (Clean Reference Stack) */}
      {filteredTopics.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] text-center text-sm text-zinc-400">
          Không tìm thấy chủ đề phù hợp với &quot;{query}&quot;.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTopics.map((topic) => {
            const pct =
              topic.wordCount > 0
                ? Math.round((topic.masteredCount / topic.wordCount) * 100)
                : 0;
            return (
              <div
                key={topic.topicId}
                onClick={() => !loading && onSelectTopic(topic, null)}
                className="group p-4 sm:p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b7bec] hover:bg-[#22242c] transition-all cursor-pointer flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Numbered Square Badge matching screenshot */}
                  <div className="w-10 h-10 rounded-xl bg-[#272931] border border-[#343742] group-hover:bg-[#243451] group-hover:border-[#4b7bec] flex items-center justify-center text-sm font-bold text-zinc-300 group-hover:text-[#93b8fa] shrink-0 transition-colors">
                    {topic.orderIndex}
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <h2 className="text-[15.5px] sm:text-base font-bold text-white group-hover:text-[#93b8fa] transition-colors leading-snug">
                      {topic.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="font-semibold text-[#7aa2f7]">
                        {topic.wordCount} thẻ
                      </span>
                      <span className="text-zinc-600">|</span>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${getBadgeStyle(
                          topic.badge
                        )}`}
                      >
                        {topic.badge}
                      </span>

                      {topic.masteredCount > 0 && (
                        <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {topic.masteredCount}/{topic.wordCount} ({pct}%)
                        </span>
                      )}

                      {topic.sampleWords.length > 0 && (
                        <span className="hidden md:inline text-[11px] text-zinc-500 truncate max-w-xs">
                          · {topic.sampleWords.join(", ")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Quick Actions */}
                <div className="flex items-center gap-2 shrink-0 ml-auto">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!loading) onSelectTopic(topic, "learn");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" /> Học thẻ
                  </button>
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-[#8ab4f8] transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
