"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AlphabetAcademy from "@/components/alphabet/AlphabetAcademy";
import { useDVocab } from "@/context/DVocabContext";
import { isLanguageCode } from "@/lib/routes";

function AlphabetPageInner() {
  const searchParams = useSearchParams();
  const { user, selectedLanguage } = useDVocab();
  const langParam = searchParams.get("lang");
  const initialLang = isLanguageCode(langParam)
    ? langParam
    : selectedLanguage || user?.activeLanguageCode || "en";

  return <AlphabetAcademy key={initialLang} initialLang={initialLang} />;
}

export default function AlphabetPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-zinc-400">
          Đang tải Bảng chữ cái Nhập môn...
        </div>
      }
    >
      <AlphabetPageInner />
    </Suspense>
  );
}
