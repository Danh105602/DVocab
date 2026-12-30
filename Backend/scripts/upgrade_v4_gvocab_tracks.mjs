import fs from "node:fs";
import path from "node:path";
import { buildEnglishSpecialDecks } from "./v4_data/en_tracks.mjs";
import { buildChineseSpecialDecks } from "./v4_data/zh_tracks.mjs";
import { buildKoreanSpecialDecks } from "./v4_data/ko_tracks.mjs";
import { buildGermanSpecialDecks } from "./v4_data/de_tracks.mjs";

const PACK_DIR = "D:/N4K1/DVocab/Backend/src/DVocab.Api/SeedPacks";

const SPECIAL_BUILDERS = {
  en: buildEnglishSpecialDecks,
  zh: buildChineseSpecialDecks,
  ko: buildKoreanSpecialDecks,
  de: buildGermanSpecialDecks,
};

const BASE_LEVELS = {
  en: new Set(["A1", "A2", "B1", "B2", "C1", "C2"]),
  zh: new Set(["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6"]),
  ko: new Set(["TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6"]),
  de: new Set(["A1", "A2", "B1", "B2", "C1", "C2"]),
};

const BASE_CATEGORY_NAMES = {
  en: "Lộ trình CEFR",
  zh: "Luyện thi HSK 3.0",
  ko: "Luyện thi TOPIK",
  de: "Lộ trình CEFR (Goethe)",
};

let grandTotalDecks = 0;
let grandTotalWords = 0;

for (const lang of ["en", "zh", "ko", "de"]) {
  const filePath = path.join(PACK_DIR, `${lang}.json`);
  const existing = JSON.parse(fs.readFileSync(filePath, "utf8"));

  // Keep verified v3 base proficiency decks and assign clean GVocab-style Category track names
  const baseDecks = existing
    .filter((d) => BASE_LEVELS[lang].has(d.levelTag))
    .map((d) => ({
      ...d,
      category: BASE_CATEGORY_NAMES[lang],
    }));

  // Build specialized GVocab-inspired tracks
  const specialDecks = SPECIAL_BUILDERS[lang]();

  const merged = [...baseDecks, ...specialDecks];
  fs.writeFileSync(filePath, JSON.stringify(merged), "utf8");

  const wordSum = merged.reduce((s, d) => s + d.items.length, 0);
  grandTotalDecks += merged.length;
  grandTotalWords += wordSum;
  console.log(
    `[${lang.toUpperCase()}] ${merged.length} decks (${baseDecks.length} base + ${specialDecks.length} tracks) -> ${wordSum} cards`
  );
  for (const sd of specialDecks) {
    console.log(`   + [${sd.category}] ${sd.levelTag}: ${sd.title} (${sd.items.length} cards)`);
  }
}

console.log(`\n=== V4 GVOCAB TRACKS COMPLETE: ${grandTotalDecks} Official Decks, ${grandTotalWords} Cards ===`);
