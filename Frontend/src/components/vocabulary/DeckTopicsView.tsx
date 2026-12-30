"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DeckTopicList from "@/components/DeckTopicList";
import DeckWordsWorkspace from "@/components/vocabulary/DeckWordsWorkspace";
import { api } from "@/lib/api";
import { langUrl, topicUrl } from "@/lib/routes";
import type { DeckTopicsResponseDto, LanguageCode } from "@/lib/types";

interface DeckTopicsViewProps {
  lang: LanguageCode;
  deckId: string;
}

export default function DeckTopicsView({ lang, deckId }: DeckTopicsViewProps) {
  const router = useRouter();
  const [data, setData] = useState<DeckTopicsResponseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    api
      .getDeckTopics(deckId)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : "Không tải được danh sách chủ đề.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [deckId]);

  if (loading && !data) {
    return (
      <div className="p-8 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center text-sm text-zinc-400">
        Đang tải danh sách chủ đề từ vựng...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-200">
        {error || "Không tìm thấy bộ từ vựng này."}
      </div>
    );
  }

  // If custom/small deck has <= 1 topic, display words directly
  if (data.topics.length <= 1) {
    return <DeckWordsWorkspace lang={lang} deckId={deckId} topicId="all" />;
  }

  return (
    <DeckTopicList
      data={data}
      loading={loading}
      onBack={() => router.push(langUrl(lang))}
      onSelectTopic={(topic, mode) =>
        router.push(topicUrl(lang, deckId, topic.topicId, mode ?? null))
      }
      onViewAllWords={() => router.push(topicUrl(lang, deckId, "all", null))}
    />
  );
}
