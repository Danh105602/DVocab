"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ExamCenter from "@/components/ExamCenter";
import { useDVocab } from "@/context/DVocabContext";
import { isLanguageCode } from "@/lib/routes";

function ExamsPageInner() {
  const searchParams = useSearchParams();
  const { refreshProgress, selectedLanguage } = useDVocab();
  const langParam = searchParams.get("lang");
  const activeLanguage = isLanguageCode(langParam) ? langParam : selectedLanguage || "en";

  return <ExamCenter key={activeLanguage} activeLanguage={activeLanguage} onStreakUpdated={refreshProgress} />;
}

export default function ExamsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-zinc-400">Đang tải Phòng thi...</div>}>
      <ExamsPageInner />
    </Suspense>
  );
}
