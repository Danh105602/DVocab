"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  Copy,
  Layers,
  Grid2x2,
  Link2,
  ClipboardCheck,
  Brain,
  Headphones,
  PenTool,
  MessageSquare,
  Search,
  List,
  LayoutList,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import VocabTableView from "@/components/VocabTableView";
import VocabDetailCard from "@/components/VocabDetailCard";
import StudyArena, { type ArenaMode } from "@/components/StudyArena";
import { api } from "@/lib/api";
import { useDVocab } from "@/context/DVocabContext";
import { deckUrl, topicUrl } from "@/lib/routes";
import type { LanguageCode, VocabularyDeckDetailDto } from "@/lib/types";

interface DeckWordsWorkspaceProps {
  lang: LanguageCode;
  deckId: string;
  topicId: string; // "all" or specific topicId
}

const VALID_MODES: ArenaMode[] = [
  "learn",
  "cardflip",
  "pairmatch",
  "quiz",
  "srs",
  "listening",
  "writing",
  "speaking",
];

export default function DeckWordsWorkspace({
  lang,
  deckId,
  topicId,
}: DeckWordsWorkspaceProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshProgress, setActiveTopicTitle } = useDVocab();

  const initialModeParam = searchParams.get("mode") as ArenaMode | null;
  const normalizedTopic = topicId === "all" ? null : topicId;

  const [detail, setDetail] = useState<VocabularyDeckDetailDto | null>(null);
  const [page, setPage] = useState(1);
  const [deckSearch, setDeckSearch] = useState("");
  const [vocabViewMode, setVocabViewMode] = useState<"table" | "cards">("table");
  const [loading, setLoading] = useState(true);
  const [arenaMode, setArenaMode] = useState<ArenaMode | null>(
    initialModeParam && VALID_MODES.includes(initialModeParam) ? initialModeParam : null
  );
  const [clonedToast, setClonedToast] = useState(false);

  useEffect(() => {
    const modeQ = searchParams.get("mode") as ArenaMode | null;
    setArenaMode(modeQ && VALID_MODES.includes(modeQ) ? modeQ : null);
  }, [searchParams]);

  const fetchDetail = useCallback(
    async (targetPage: number, q: string) => {
      setLoading(true);
      try {
        const res = await api.getDeckDetail(
          deckId,
          targetPage,
          normalizedTopic ? 50 : 25,
          q,
          normalizedTopic
        );
        setDetail(res);
        setPage(res.page || 1);
        setActiveTopicTitle(res.activeTopicTitle || null);
      } finally {
        setLoading(false);
      }
    },
    [deckId, normalizedTopic, setActiveTopicTitle]
  );

  useEffect(() => {
    fetchDetail(1, "");
    return () => setActiveTopicTitle(null);
  }, [fetchDetail, setActiveTopicTitle]);

  async function handleClone() {
    if (!detail) return;
    await api.cloneDeck(detail.summary.id);
    setClonedToast(true);
    setTimeout(() => setClonedToast(false), 3000);
    refreshProgress();
  }

  function enterMode(mode: ArenaMode) {
    setArenaMode(mode);
    router.replace(topicUrl(lang, deckId, normalizedTopic, mode), { scroll: false });
  }

  function exitMode() {
    setArenaMode(null);
    router.replace(topicUrl(lang, deckId, normalizedTopic, null), { scroll: false });
  }

  if (loading && !detail) {
    return (
      <div className="p-8 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center text-sm text-zinc-400">
        Đang tải danh sách từ vựng...
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="p-6 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-200">
        Không tìm thấy dữ liệu từ vựng cho bộ này.
      </div>
    );
  }

  if (arenaMode) {
    return (
      <StudyArena
        deck={detail}
        initialMode={arenaMode}
        onExit={exitMode}
        onStreakUpdated={() => {
          refreshProgress();
          fetchDetail(page, deckSearch);
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={deckUrl(lang, deckId)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8ab4f8] hover:underline"
        >
          <ChevronLeft className="w-4 h-4" /> Quay lại danh sách chủ đề Từ vựng {detail.summary.levelTag}
        </Link>
        {detail.activeTopicTitle && (
          <Link
            href={topicUrl(lang, deckId, "all")}
            className="text-xs text-zinc-400 hover:text-white"
          >
            Xem tất cả {detail.summary.wordCount.toLocaleString("vi-VN")} từ của {detail.summary.levelTag}
          </Link>
        )}
      </div>

      {clonedToast && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs font-semibold">
          ✅ Đã lưu bản sao bộ từ vào &quot;Thư mục của bạn&quot; (/my-folder)!
        </div>
      )}

      {/* Deck Summary + 8 Interactive Study Modes */}
      <div className="rounded-xl bg-[#1e1f24] border border-[#2c2e36] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <FlagIcon
              code={detail.summary.languageCode}
              className="w-9 h-6 rounded mt-1 shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] border border-[#3d5b8c] text-xs font-bold">
                  {detail.summary.levelTag}
                </span>
                {detail.activeTopicTitle && (
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold">
                    Chủ đề · {detail.totalItems} thẻ
                  </span>
                )}
                <h1 className="text-xl font-bold text-white">
                  {detail.activeTopicTitle || detail.summary.title}
                </h1>
              </div>
              <p className="text-sm text-zinc-400 mt-1">
                {detail.activeTopicTitle
                  ? `${detail.summary.title} — Luyện tập tập trung đúng ${detail.totalItems} từ vựng thuộc chủ đề này.`
                  : detail.summary.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClone}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#272931] hover:bg-[#323540] border border-[#353844] text-xs font-medium text-zinc-200 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" /> Lưu vào thư mục
          </button>
        </div>

        <div className="pt-3 border-t border-[#2c2e36]">
          <div className="text-xs text-zinc-400 mb-2 font-medium">
            Chọn chế độ học trên bộ từ này:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {[
              { id: "learn" as const, label: "Học thẻ", icon: Layers },
              { id: "cardflip" as const, label: "Ghép thẻ", icon: Grid2x2 },
              { id: "pairmatch" as const, label: "Ghép cặp", icon: Link2 },
              { id: "quiz" as const, label: "Kiểm tra", icon: ClipboardCheck },
              { id: "srs" as const, label: "Lặp SRS", icon: Brain },
              { id: "listening" as const, label: "Luyện nghe", icon: Headphones },
              { id: "writing" as const, label: "Luyện viết", icon: PenTool },
              { id: "speaking" as const, label: "Luyện nói", icon: MessageSquare },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => enterMode(m.id)}
                  className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#17181c] hover:bg-[#243451] border border-[#2c2e36] hover:border-[#4c72b8] text-zinc-200 hover:text-[#93b8fa] text-xs font-semibold transition-all cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Vocabulary List Header + Search + View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-base font-bold text-white">
            Bài {detail.page} / {detail.totalPages} ({detail.totalItems.toLocaleString("vi-VN")} từ vựng)
          </h2>
          {detail.summary.languageCode === "zh" && (
            <span className="text-xs text-zinc-400 hidden sm:inline">
              · Nhấn &quot;Cách viết&quot; để xem hoạt ảnh từng nét
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={deckSearch}
              onChange={(e) => {
                const val = e.target.value;
                setDeckSearch(val);
                fetchDetail(1, val);
              }}
              placeholder="Tìm từ trong bộ này..."
              className="pl-8 pr-3 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] focus:border-[#5b8def] outline-none text-xs text-zinc-100 w-48 sm:w-56"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#1e1f24] border border-[#2c2e36]">
            <button
              type="button"
              onClick={() => setVocabViewMode("table")}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                vocabViewMode === "table"
                  ? "bg-[#243451] text-[#8ab4f8]"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <List className="w-3.5 h-3.5" /> Bảng
            </button>
            <button
              type="button"
              onClick={() => setVocabViewMode("cards")}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                vocabViewMode === "cards"
                  ? "bg-[#243451] text-[#8ab4f8]"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" /> Thẻ
            </button>
          </div>
        </div>
      </div>

      {/* Pagination */}
      {detail.totalPages > 1 && (
        <div className="p-3 rounded-xl bg-[#1a1b20] border border-[#2a2c35] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-zinc-400">
            Đang xem từ{" "}
            <strong className="text-zinc-100">{(detail.page - 1) * detail.pageSize + 1}</strong> –{" "}
            <strong className="text-zinc-100">
              {Math.min(detail.page * detail.pageSize, detail.totalItems)}
            </strong>{" "}
            (các chế độ phía trên luyện đúng các từ trong trang này)
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={loading || detail.page <= 1}
              onClick={() => fetchDetail(detail.page - 1, deckSearch)}
              className="px-3 py-1.5 rounded-lg bg-[#252730] hover:bg-[#323542] disabled:opacity-40 text-zinc-200 font-semibold cursor-pointer"
            >
              ← Bài trước
            </button>

            <select
              value={detail.page}
              onChange={(e) => fetchDetail(Number(e.target.value), deckSearch)}
              className="px-2.5 py-1.5 rounded-lg bg-[#141518] border border-[#323542] text-zinc-100 font-semibold"
            >
              {Array.from({ length: detail.totalPages }, (_, i) => i + 1).map((p) => (
                <option key={p} value={p}>
                  Bài {p} (Từ {(p - 1) * detail.pageSize + 1}–
                  {Math.min(p * detail.pageSize, detail.totalItems)})
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={loading || detail.page >= detail.totalPages}
              onClick={() => fetchDetail(detail.page + 1, deckSearch)}
              className="px-3 py-1.5 rounded-lg bg-[#252730] hover:bg-[#323542] disabled:opacity-40 text-zinc-200 font-semibold cursor-pointer"
            >
              Bài sau →
            </button>
          </div>
        </div>
      )}

      {vocabViewMode === "table" ? (
        <VocabTableView
          items={detail.items}
          languageCode={detail.summary.languageCode}
          startIndex={(detail.page - 1) * detail.pageSize}
        />
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {detail.items.map((item) => (
            <VocabDetailCard
              key={item.id}
              item={item}
              languageCode={detail.summary.languageCode}
            />
          ))}
        </div>
      )}
    </div>
  );
}
