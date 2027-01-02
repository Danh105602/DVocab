"use client";

import SkillPracticeHub from "@/components/SkillPracticeHub";
import { useDVocab } from "@/context/DVocabContext";

export default function ListenSpeakPage() {
  const { user, selectedLanguage, scopedDecks, navigateToDeck } = useDVocab();
  const activeLang = selectedLanguage || user?.activeLanguageCode || "en";

  return (
    <SkillPracticeHub
      key={activeLang}
      variant="listen_speak"
      allDecks={scopedDecks}
      initialLanguage={activeLang}
      onOpenDeck={(deckId, mode) => navigateToDeck(deckId, mode)}
    />
  );
}
