"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ReadingCenter from "@/components/ReadingCenter";
import { useDVocab } from "@/context/DVocabContext";
import { isLanguageCode } from "@/lib/routes";

function ReadingPageInner() {
  const searchParams = useSearchParams();
  const { refreshProgress } = useDVocab();
  const langParam = searchParams.get("lang");
  const activeLanguage = isLanguageCode(langParam) ? langParam : "all";

  return <ReadingCenter activeLanguage={activeLanguage} onStreakUpdated={refreshProgress} />;
}

export default function ReadingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-zinc-400">Đang tải Đọc hiểu...</div>}>
      <ReadingPageInner />
    </Suspense>
  );
}
