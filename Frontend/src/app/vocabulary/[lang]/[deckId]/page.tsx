"use client";

import { use } from "react";
import Link from "next/link";
import DeckTopicsView from "@/components/vocabulary/DeckTopicsView";
import { isLanguageCode } from "@/lib/routes";

export default function DeckTopicsPage({
  params,
}: {
  params: Promise<{ lang: string; deckId: string }>;
}) {
  const { lang, deckId } = use(params);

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

  return <DeckTopicsView lang={lang} deckId={decodeURIComponent(deckId)} />;
}
