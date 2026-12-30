"use client";

import { useRouter } from "next/navigation";
import RoadmapHub from "@/components/RoadmapHub";
import { useDVocab } from "@/context/DVocabContext";

export default function RoadmapPage() {
  const router = useRouter();
  const { user, allDecks, srsDashboard, navigateToDeck, startGlobalSrs } = useDVocab();

  return (
    <RoadmapHub
      initialLanguage={user?.activeLanguageCode || "en"}
      allDecks={allDecks}
      srsDashboard={srsDashboard}
      onOpenDeck={(deckId, startMode) => navigateToDeck(deckId, startMode ?? null)}
      onOpenReading={(lang) => router.push(`/reading?lang=${lang}`)}
      onOpenExams={(lang) => router.push(`/exams?lang=${lang}`)}
      onOpenGrammar={(lang, level) =>
        router.push(level ? `/grammar?lang=${lang}&level=${encodeURIComponent(level)}` : `/grammar?lang=${lang}`)
      }
      onStartGlobalSrs={startGlobalSrs}
    />
  );
}
