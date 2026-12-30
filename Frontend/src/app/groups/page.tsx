"use client";

import GroupsHub from "@/components/GroupsHub";
import { useDVocab } from "@/context/DVocabContext";

export default function GroupsPage() {
  const { user, allDecks, navigateToDeck, refreshProgress } = useDVocab();

  return (
    <GroupsHub
      activeLanguage="all"
      currentUser={user}
      availableDecks={allDecks}
      onOpenDeck={(deckId, startMode) => navigateToDeck(deckId, startMode ?? null)}
      onStreakUpdated={refreshProgress}
    />
  );
}
