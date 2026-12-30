"use client";

import PhonemeTrainer from "@/components/pronunciation/PhonemeTrainer";
import SkillPracticeHub from "@/components/SkillPracticeHub";
import { useDVocab } from "@/context/DVocabContext";

export default function PronunciationPage() {
  const { user, allDecks, navigateToDeck } = useDVocab();

  return (
    <div className="space-y-8">
      <PhonemeTrainer />
      <SkillPracticeHub
        variant="pronunciation_writing"
        allDecks={allDecks}
        initialLanguage={user?.activeLanguageCode || "zh"}
        onOpenDeck={(deckId, mode) => navigateToDeck(deckId, mode)}
      />
    </div>
  );
}
