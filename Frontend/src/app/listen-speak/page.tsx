"use client";

import SkillPracticeHub from "@/components/SkillPracticeHub";
import { useDVocab } from "@/context/DVocabContext";

export default function ListenSpeakPage() {
  const { user, allDecks, navigateToDeck } = useDVocab();

  return (
    <SkillPracticeHub
      variant="listen_speak"
      allDecks={allDecks}
      initialLanguage={user?.activeLanguageCode || "en"}
      onOpenDeck={(deckId, mode) => navigateToDeck(deckId, mode)}
    />
  );
}
