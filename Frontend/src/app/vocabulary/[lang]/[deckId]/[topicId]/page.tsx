"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import DeckWordsWorkspace from "@/components/vocabulary/DeckWordsWorkspace";
import { isLanguageCode } from "@/lib/routes";

export default function DeckTopicWordsPage({
  params,
}: {
  params: Promise<{ lang: string; deckId: string; topicId: string }>;
}) {
  const { lang, deckId, topicId } = use(params);

  if (!isLanguageCode(lang)) {
    return (
      <div className="p-8 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center space-y-3">
        <p className="text-zinc-200 font-semibold">Đường dẫn ngôn ngữ không hợp lệ.</p>
        <Link href="/vocabulary" className="text-sm text-[#8ab4f8] hover:underline">
          ← Quay lại Bộ từ vựng
        </Link>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="p-8 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center text-sm text-zinc-400">
          Đang mở bộ từ vựng...
        </div>
      }
    >
      <DeckWordsWorkspace
        lang={lang}
        deckId={decodeURIComponent(deckId)}
        topicId={decodeURIComponent(topicId)}
      />
    </Suspense>
  );
}
