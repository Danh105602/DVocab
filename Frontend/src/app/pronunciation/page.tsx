"use client";

import PhonemeTrainer from "@/components/pronunciation/PhonemeTrainer";
import SkillPracticeHub from "@/components/SkillPracticeHub";
import { useDVocab } from "@/context/DVocabContext";

export default function PronunciationPage() {
  const { user, selectedLanguage, scopedDecks, navigateToDeck } = useDVocab();
  const activeLang = selectedLanguage || user?.activeLanguageCode || "en";

  return (
    <div className="space-y-8" key={activeLang}>
      <PhonemeTrainer />
      <SkillPracticeHub
        variant="pronunciation_writing"
        allDecks={scopedDecks}
        initialLanguage={activeLang}
        onOpenDeck={(deckId, mode) => navigateToDeck(deckId, mode)}
      />
    </div>
  );
}
