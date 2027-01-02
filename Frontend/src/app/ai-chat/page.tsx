"use client";

import AiRoleplayStudio from "@/components/AiRoleplayStudio";
import { useDVocab } from "@/context/DVocabContext";

export default function AiChatPage() {
  const { user, selectedLanguage, refreshProgress } = useDVocab();
  const activeLang = selectedLanguage || user?.activeLanguageCode || "en";

  return (
    <AiRoleplayStudio
      key={activeLang}
      initialLanguage={activeLang}
      onStreakUpdated={refreshProgress}
    />
  );
}
