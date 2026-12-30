"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ChevronRight, Menu, Flame, Gem, Plus } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import PwaManager from "@/components/PwaManager";
import ThemeToggle from "@/components/ThemeToggle";
import StudyGoalWidget from "@/components/StudyGoalWidget";
import { useDVocab } from "@/context/DVocabContext";
import { deckUrl, isLanguageCode, langUrl, ROUTE_LABELS } from "@/lib/routes";
import { LANG_META } from "@/lib/types";

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

export default function TopHeader({ onOpenMobileMenu }: TopHeaderProps) {
  const pathname = usePathname();
  const { streak, user, allDecks, setShowCreateDeck, activeTopicTitle } = useDVocab();

  const segments = pathname.split("/").filter(Boolean);
  const rootSeg = segments[0] ? `/${segments[0]}` : "/";
  const isVocabRoute = rootSeg === "/vocabulary" || rootSeg === "/";
  const vocabLang = isVocabRoute && isLanguageCode(segments[1]) ? segments[1] : null;
  const vocabDeckId = isVocabRoute && segments[2] ? decodeURIComponent(segments[2]) : null;
  const vocabTopicId = isVocabRoute && segments[3] ? decodeURIComponent(segments[3]) : null;

  const matchedDeck = vocabDeckId ? allDecks.find((d) => d.id === vocabDeckId) : null;

  return (
    <header className="sticky top-0 z-20 px-4 sm:px-8 py-3.5 bg-[#141518]/85 backdrop-blur-md border-b border-[#22242b] flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-sm text-zinc-300 min-w-0 flex-wrap">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-1.5 rounded-lg bg-[#202126] border border-[#2e3038] text-zinc-300"
        >
          <Menu className="w-4 h-4" />
        </button>

        <Link href="/vocabulary" className="flex items-center gap-1.5 hover:text-white font-medium">
          <Home className="w-4 h-4 text-zinc-400" />
          <span>Trang chủ</span>
        </Link>

        {!isVocabRoute && ROUTE_LABELS[rootSeg] && (
          <>
            <ChevronRight className="w-4 h-4 text-zinc-600" />
            <span className="text-zinc-200 font-medium">{ROUTE_LABELS[rootSeg]}</span>
          </>
        )}

        {vocabLang && (
          <>
            <ChevronRight className="w-4 h-4 text-zinc-600" />
            <Link
              href={langUrl(vocabLang)}
              className="hover:text-white flex items-center gap-1.5"
            >
              <FlagIcon code={vocabLang} className="w-4 h-3 rounded-[2px]" />
              <span>{LANG_META[vocabLang].name}</span>
            </Link>
          </>
        )}

        {vocabLang && vocabDeckId && (
          <>
            <ChevronRight className="w-4 h-4 text-zinc-600" />
            {vocabTopicId ? (
              <Link
                href={deckUrl(vocabLang, vocabDeckId)}
                className="hover:text-white truncate max-w-[180px]"
              >
                {matchedDeck ? `Từ vựng ${matchedDeck.levelTag}` : "Bộ từ vựng"}
              </Link>
            ) : (
              <span className="text-[#8ab4f8] font-semibold truncate max-w-[240px]">
                {matchedDeck ? `Từ vựng ${matchedDeck.levelTag}` : "Chủ đề bộ từ"}
              </span>
            )}
          </>
        )}

        {vocabLang && vocabDeckId && vocabTopicId && (
          <>
            <ChevronRight className="w-4 h-4 text-zinc-600" />
            <span className="text-[#8ab4f8] font-semibold truncate max-w-[240px]">
              {vocabTopicId === "all"
                ? "Tất cả từ vựng"
                : activeTopicTitle || vocabTopicId}
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <PwaManager />
        <ThemeToggle variant="compact" />
        <StudyGoalWidget variant="compact" />
        {streak && (
          <Link
            href="/overview"
            title="Chuỗi Streak học liên tiếp"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] hover:border-orange-500/50 text-xs font-bold text-orange-400"
          >
            <Flame className="w-3.5 h-3.5 fill-orange-500/30" />
            <span>{streak.currentStreak} ngày</span>
          </Link>
        )}
        {user && (
          <Link
            href="/store"
            title="Gems mua Băng bảo vệ Streak"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] hover:border-cyan-500/50 text-xs font-bold text-cyan-300"
          >
            <Gem className="w-3.5 h-3.5" />
            <span>{user.gems}</span>
          </Link>
        )}
        <button
          type="button"
          onClick={() => setShowCreateDeck(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Tạo bộ từ
        </button>
      </div>
    </header>
  );
}
