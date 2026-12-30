"use client";

import AiRoleplayStudio from "@/components/AiRoleplayStudio";
import { useDVocab } from "@/context/DVocabContext";

export default function AiChatPage() {
  const { user, refreshProgress } = useDVocab();

  return (
    <AiRoleplayStudio
      initialLanguage={user?.activeLanguageCode || "en"}
      onStreakUpdated={refreshProgress}
    />
  );
}
