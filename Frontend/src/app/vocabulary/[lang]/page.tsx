"use client";

import { use } from "react";
import Link from "next/link";
import LanguageFolderView from "@/components/vocabulary/LanguageFolderView";
import { isLanguageCode } from "@/lib/routes";

export default function LanguageVocabularyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);

  if (!isLanguageCode(lang)) {
    return (
      <div className="p-8 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center space-y-3">
        <p className="text-zinc-200 font-semibold">Không tìm thấy thư mục ngôn ngữ &quot;{lang}&quot;.</p>
        <Link href="/vocabulary" className="text-sm text-[#8ab4f8] hover:underline">
          ← Quay lại Bộ từ vựng
        </Link>
      </div>
    );
  }

  return <LanguageFolderView lang={lang} />;
}
