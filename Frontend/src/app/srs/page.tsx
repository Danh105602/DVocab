"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import StudyArena from "@/components/StudyArena";
import { useDVocab } from "@/context/DVocabContext";
import type { VocabularyDeckDetailDto } from "@/lib/types";

export default function GlobalSrsPage() {
  const router = useRouter();
  const { srsDashboard, refreshProgress } = useDVocab();

  if (!srsDashboard) {
    return (
      <div className="p-8 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center text-sm text-zinc-400">
        Đang tải hàng đợi ôn tập SRS...
      </div>
    );
  }

  if (srsDashboard.dueItems.length === 0) {
    return (
      <div className="p-10 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center space-y-3">
        <h1 className="text-xl font-bold text-white">🎉 Bạn đã hoàn thành toàn bộ thẻ SRS hôm nay!</h1>
        <p className="text-sm text-zinc-400">
          Hãy học thêm từ mới trong Bộ từ vựng để mở rộng vốn từ và giữ chuỗi Streak.
        </p>
        <div className="pt-2">
          <Link
            href="/vocabulary"
            className="inline-flex px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-semibold"
          >
            Khám phá Bộ từ vựng
          </Link>
        </div>
      </div>
    );
  }

  const firstLang = srsDashboard.dueItems[0].languageCode;
  const syntheticDeck: VocabularyDeckDetailDto = {
    summary: {
      id: "srs-queue",
      title: `Ôn tập Lặp Ngắt Quãng SRS hôm nay (${srsDashboard.dueItems.length} thẻ)`,
      description: "Hàng đợi từ đến hạn theo thuật toán SuperMemo-2",
      languageCode: firstLang,
      category: "SRS",
      levelTag: "SM-2",
      visibility: "Private",
      tags: ["SRS", "SM-2"],
      authorName: "DVocab SRS",
      coverColor: "#3b66f5",
      wordCount: srsDashboard.dueItems.length,
      masteredCount: srsDashboard.masteredCount,
      dueCount: srsDashboard.dueNowCount,
      cloneCount: 0,
      createdAtUtc: new Date().toISOString(),
    },
    items: srsDashboard.dueItems.map((q) => q.item),
    page: 1,
    pageSize: srsDashboard.dueItems.length,
    totalItems: srsDashboard.dueItems.length,
    totalPages: 1,
  };

  return (
    <StudyArena
      deck={syntheticDeck}
      initialMode="srs"
      onExit={() => router.push("/overview")}
      onStreakUpdated={refreshProgress}
    />
  );
}
