"use client";

import GroupsHub from "@/components/GroupsHub";
import { useDVocab } from "@/context/DVocabContext";

export default function GroupsPage() {
  const { user, selectedLanguage, scopedDecks, navigateToDeck, refreshProgress } = useDVocab();
  const activeLang = selectedLanguage || user?.activeLanguageCode || "en";

  return (
    <GroupsHub
      key={activeLang}
      activeLanguage={activeLang}
      currentUser={user}
      availableDecks={scopedDecks}
      onOpenDeck={(deckId, startMode) => navigateToDeck(deckId, startMode ?? null)}
      onStreakUpdated={refreshProgress}
    />
  );
}
