"use client";

import StoreView from "@/components/StoreView";
import { useDVocab } from "@/context/DVocabContext";

export default function StorePage() {
  const { streak, user, refreshProgress } = useDVocab();
  return <StoreView streak={streak} user={user} onRefresh={refreshProgress} />;
}
