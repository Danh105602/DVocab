import type { LanguageCode } from "./types";

export interface MistakeEntry {
  id: string;
  languageCode: LanguageCode;
  source: "exam" | "reading" | "quiz" | "listening" | "grammar";
  prompt: string;
  yourAnswer: string;
  correctAnswer: string;
  explanationVi: string;
  createdAtIso: string;
  reviewCount: number;
}

const STORAGE_KEY = "dvocab_mistake_notebook_v1";

export function loadMistakes(): MistakeEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMistakes(items: MistakeEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 200)));
    window.dispatchEvent(new CustomEvent("dvocab:mistakes-updated"));
  } catch {
    // ignore quota errors
  }
}

export function recordMistake(entry: Omit<MistakeEntry, "id" | "createdAtIso" | "reviewCount">): void {
  const existing = loadMistakes();
  const duplicateIdx = existing.findIndex(
    (m) =>
      m.languageCode === entry.languageCode &&
      m.prompt.trim().toLowerCase() === entry.prompt.trim().toLowerCase() &&
      m.correctAnswer.trim().toLowerCase() === entry.correctAnswer.trim().toLowerCase()
  );

  if (duplicateIdx >= 0) {
    existing[duplicateIdx] = {
      ...existing[duplicateIdx],
      yourAnswer: entry.yourAnswer,
      createdAtIso: new Date().toISOString(),
    };
    saveMistakes(existing);
    return;
  }

  const next: MistakeEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAtIso: new Date().toISOString(),
    reviewCount: 0,
  };
  saveMistakes([next, ...existing]);
}

export function removeMistake(id: string): MistakeEntry[] {
  const updated = loadMistakes().filter((m) => m.id !== id);
  saveMistakes(updated);
  return updated;
}

export function clearAllMistakes(): void {
  saveMistakes([]);
}
