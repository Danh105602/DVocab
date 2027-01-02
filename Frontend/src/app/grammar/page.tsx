"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import GrammarLibrary from "@/components/GrammarLibrary";
import { useDVocab } from "@/context/DVocabContext";
import { isLanguageCode } from "@/lib/routes";

function GrammarPageInner() {
  const searchParams = useSearchParams();
  const { user, selectedLanguage, refreshProgress } = useDVocab();
  const langParam = searchParams.get("lang");
  const levelParam = searchParams.get("level") || undefined;
  const initialLanguage = isLanguageCode(langParam)
    ? langParam
    : selectedLanguage || user?.activeLanguageCode || "en";

  return (
    <GrammarLibrary
      key={initialLanguage}
      initialLanguage={initialLanguage}
      initialLevel={levelParam}
      onStreakUpdated={refreshProgress}
    />
  );
}

export default function GrammarPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-zinc-400">Đang tải Ngữ pháp...</div>}>
      <GrammarPageInner />
    </Suspense>
  );
}
