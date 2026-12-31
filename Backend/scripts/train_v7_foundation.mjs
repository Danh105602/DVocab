import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildWordMatchedExample } from "./v5_pipeline/example_builder.mjs";
import { EN_A1_FIXES, EN_A1_ADDITIONS } from "./v7_foundation/en_a1_fixes.mjs";
import { ZH_HSK1_FIXES, ZH_HSK1_FOUNDATION_PACK } from "./v7_foundation/zh_hsk1_full.mjs";
import { KO_TOPIK1_FIXES, KO_TOPIK1_ADDITIONS } from "./v7_foundation/ko_t1_fixes.mjs";
import { DE_A1_FIXES, DE_A1_ADDITIONS } from "./v7_foundation/de_a1_fixes.mjs";
import { STARTER_QUALITY_POLISH } from "./v7_foundation/starter_quality_polish.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACK_DIR = path.resolve(__dirname, "..", "src", "DVocab.Api", "SeedPacks");

function normWordKey(lang, w) {
  let s = (w || "").trim().toLowerCase();
  if (lang === "de") {
    s = s.split(",")[0].replace(/\([^)]*\)/g, "").replace(/^(der\/die|der|die|das)\s+/i, "").trim();
  }
  return s;
}

function cleanGlobalMeaningArtifacts(meaningVi) {
  if (!meaningVi) return meaningVi;
  let s = String(meaningVi);
  // Strip StarDict IPA leaks at start like "/pə'li:s'ɔfisə/; " or "Ɔ:'gʌst/; " or "Mauð/; "
  s = s.replace(/^[\/']?[A-Za-z0-9'ˈˌːəɪʊɒɔæɑʌɜθðʃʒŋʤʧ]+(?:[;,\s]+[A-Za-z0-9'ˈˌːəɪʊɒɔæɑʌɜθðʃʒŋʤʧ]+)*\/[;,\s]*/g, "");
  // Strip Hanja/subject brackets like 『植』, 『氣象』, 『樂』
  s = s.replace(/『[^』]*』\s*/g, "");
  // Strip StarDict example tail starting with ▷
  if (s.includes("▷")) {
    const before = s.split("▷")[0].replace(/[;,\s]+$/, "").trim();
    if (before.length >= 2) s = before;
    else s = s.replace(/▷\s*/g, "").trim();
  }
  // Strip StarDict cross-reference tails & leading Sense digits like "1 (a) decision " or "☞ ..."
  s = s.replace(/☞[^;]+(?:;\s*|$)/g, "");
  s = s.replace(/^\d+\s+(?:\((?:a|an|the)\)\s+[A-Za-z-]+\s+)?/i, "");
  s = s.replace(/^\((?:a|an|the)\)\s+[A-Za-z-]+\s+/i, "");
  s = s.replace(/^[A-Z][a-z]+>\s+/, "");
  s = s.replace(/^\((?:thực vật học|động vật học|pháp lý|y học|thương nghiệp|sân khấu|từ lóng|Mỹ|Anh|thơ ca|sử học|chính trị|thiên văn học)\)\s*/i, "");
  s = s.replace(/\s*;\s*/g, "; ").replace(/^[;,\s]+|[;,\s]+$/g, "").replace(/\s+/g, " ").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : meaningVi;
}

function applyFixesAndPromotions(lang, decks, fixesMap, additionsList, formatKind) {
  const starter = decks[0];
  let fixedCount = 0;
  let promotedCount = 0;
  let addedCount = 0;
  let globalArtifactCleaned = 0;

  // Build index of starter words by exact word & normalized bare key
  const starterByExact = new Map();
  const starterByBare = new Map();
  for (const item of starter.items) {
    starterByExact.set(item.word.trim().toLowerCase(), item);
    starterByBare.set(normWordKey(lang, item.word), item);
  }

  // 1. Apply exact curated fixes + deep audited starter polish in starter deck
  const mergedFixes = { ...fixesMap, ...(STARTER_QUALITY_POLISH[lang] || {}) };
  for (const item of starter.items) {
    const fix = mergedFixes[item.word] || mergedFixes[item.word.trim()];
    if (fix) {
      if (fix.meaningVi) item.meaningVi = fix.meaningVi;
      if (fix.partOfSpeech) item.partOfSpeech = fix.partOfSpeech;
      if (fix.topicId) {
        item.meta = { ...(item.meta || {}), topicId: fix.topicId };
      }
      if (fix.example) {
        item.examples = [{ sentence: fix.example.sentence, reading: fix.example.reading || "", translationVi: fix.example.translationVi }];
      } else {
        item.examples = [buildWordMatchedExample(lang, item)];
      }
      fixedCount++;
    }
  }

  // 2. Add or promote essential beginner foundation words into starter deck (and deduplicate from decks[1..]!)
  const promotedExactSet = new Set();
  const promotedBareSet = new Set();

  for (const raw of additionsList) {
    let entry;
    if (formatKind === "en") {
      entry = {
        word: raw.word,
        secondaryScript: null,
        phonetic: raw.phonetic,
        partOfSpeech: raw.partOfSpeech,
        levelTag: starter.levelTag,
        meaningVi: raw.meaningVi,
        meaningTarget: raw.word,
        hanVietOrRoot: null,
        mnemonic: null,
        examples: [{ sentence: raw.example.sentence, reading: "", translationVi: raw.example.translationVi }],
        meta: { topicId: raw.topicId },
      };
    } else if (formatKind === "zh") {
      const [word, phonetic, partOfSpeech, meaningVi, hanViet, topicId, sentence, reading, translationVi] = raw;
      entry = {
        word,
        secondaryScript: null,
        phonetic,
        partOfSpeech,
        levelTag: starter.levelTag,
        meaningVi,
        meaningTarget: word,
        hanVietOrRoot: hanViet ? `Hán-Việt: ${hanViet}` : null,
        mnemonic: null,
        examples: [{ sentence, reading, translationVi }],
        meta: { topicId },
      };
    } else if (formatKind === "ko") {
      const [word, phonetic, partOfSpeech, meaningVi, topicId, sentence, reading, translationVi] = raw;
      entry = {
        word,
        secondaryScript: null,
        phonetic,
        partOfSpeech,
        levelTag: starter.levelTag,
        meaningVi,
        meaningTarget: word,
        hanVietOrRoot: null,
        mnemonic: null,
        examples: [{ sentence, reading, translationVi }],
        meta: { topicId },
      };
    } else {
      // de
      const [word, phonetic, partOfSpeech, meaningVi, topicId, sentence, translationVi] = raw;
      entry = {
        word,
        secondaryScript: null,
        phonetic,
        partOfSpeech,
        levelTag: starter.levelTag,
        meaningVi,
        meaningTarget: word,
        hanVietOrRoot: null,
        mnemonic: null,
        examples: [{ sentence, reading: "", translationVi }],
        meta: { topicId },
      };
    }

    const exKey = entry.word.trim().toLowerCase();
    const bareKey = normWordKey(lang, entry.word);
    const existing = starterByExact.get(exKey) || starterByBare.get(bareKey);

    if (existing) {
      // Upgrade existing starter entry cleanly with crisp beginner meaning, topic & hand-written example!
      existing.phonetic = entry.phonetic || existing.phonetic;
      existing.partOfSpeech = entry.partOfSpeech || existing.partOfSpeech;
      existing.meaningVi = entry.meaningVi;
      if (entry.hanVietOrRoot) existing.hanVietOrRoot = entry.hanVietOrRoot;
      existing.examples = entry.examples;
      existing.meta = { ...(existing.meta || {}), topicId: entry.meta.topicId };
      fixedCount++;
    } else {
      starter.items.push(entry);
      starterByExact.set(exKey, entry);
      starterByBare.set(bareKey, entry);
      promotedExactSet.add(exKey);
      promotedBareSet.add(bareKey);
      addedCount++;
    }
  }

  // Remove any newly promoted foundation words from higher decks (decks[1..]) so 0 duplicates exist per language!
  for (let i = 1; i < decks.length; i++) {
    const before = decks[i].items.length;
    decks[i].items = decks[i].items.filter((it) => {
      const k = it.word.trim().toLowerCase();
      if (promotedExactSet.has(k)) return false;
      if (lang === "de" && promotedBareSet.has(normWordKey(lang, it.word))) return false;
      return true;
    });
    promotedCount += before - decks[i].items.length;
  }

  // 3. Global cleanup across all decks: remove StarDict IPA/▷/『...』 leaks + reclassify German A1 adjectives cleanly
  for (let dIdx = 0; dIdx < decks.length; dIdx++) {
    const deck = decks[dIdx];
    if (Array.isArray(deck.tags)) {
      deck.tags = deck.tags.filter((t) => !/^v[567]-50k/.test(t));
      deck.tags.push("v7-50k");
    }
    for (const item of deck.items) {
      const orig = item.meaningVi || "";
      const cleaned = cleanGlobalMeaningArtifacts(orig);
      if (cleaned !== orig && cleaned.length >= 2) {
        item.meaningVi = cleaned;
        globalArtifactCleaned++;
      }
      // Fix German A1 adjectives that were stuck in core-extra
      if (lang === "de" && dIdx === 0) {
        const pos = (item.partOfSpeech || "").toLowerCase();
        if ((pos.includes("adj") || pos.includes("adjektiv")) && item.meta?.topicId === "core-extra") {
          item.meta = { ...(item.meta || {}), topicId: "adjectives" };
        }
      }
    }
  }

  // Refresh ZH HSK 1 title to reflect upgraded ~320+ word foundation pack
  if (lang === "zh") {
    starter.title = `Tiếng Trung HSK 1 — Nền tảng Nhập môn (${starter.items.length} từ)`;
    starter.description =
      "Trọn bộ từ vựng nền tảng HSK 1 chuẩn mới: chào hỏi, số đếm, lượng từ, ngày tháng, gia đình, màu sắc, đồ ăn, sức khỏe, địa điểm, động từ & tính từ cốt lõi kèm Pinyin và câu ví dụ tự nhiên.";
  }

  // Verify zero duplicates across all decks in this language
  const seen = new Set();
  let dups = 0;
  for (const d of decks) {
    for (const it of d.items) {
      const k = it.word.trim().toLowerCase();
      if (seen.has(k)) dups++;
      seen.add(k);
    }
  }

  console.log(
    `[${lang.toUpperCase()}] starter=${starter.items.length} | total_lang=${seen.size} | fixed=${fixedCount} | added_to_starter=${addedCount} (moved_from_upper=${promotedCount}) | global_cleaned=${globalArtifactCleaned} | dups=${dups}`
  );
}

for (const [lang, fixes, adds] of [
  ["en", EN_A1_FIXES, EN_A1_ADDITIONS],
  ["zh", ZH_HSK1_FIXES, ZH_HSK1_FOUNDATION_PACK],
  ["ko", KO_TOPIK1_FIXES, KO_TOPIK1_ADDITIONS],
  ["de", DE_A1_FIXES, DE_A1_ADDITIONS],
]) {
  const filePath = path.join(PACK_DIR, `${lang}.json`);
  const decks = JSON.parse(fs.readFileSync(filePath, "utf8"));
  applyFixesAndPromotions(lang, decks, fixes, adds, lang);
  // Write compact JSON (still clean & 50% smaller for faster Render loading + less RAM!)
  fs.writeFileSync(filePath, JSON.stringify(decks), "utf8");
}
