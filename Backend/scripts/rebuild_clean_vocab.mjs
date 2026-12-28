import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const SEED_DIR = path.resolve("D:/N4K1/DVocab/Backend/src/DVocab.Api/SeedPacks");
const DICT_DIR =
  process.env.DVOCAB_DICT_DIR ||
  "C:/Users/Asus Tuf Gaming/.gemini/antigravity/brain/cc8dd744-cb6f-41b5-bcf8-6ff4f643bfdf/scratch/dicts";

function cleanSpace(s) {
  return (s || "").toString().replace(/\s+/g, " ").trim();
}

function hasVietnamese(s) {
  return /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(s || "");
}

function capitalizeFirst(s) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ==================== STARDICT LOADER (EXACT-CASE FIRST!) ==================== */
function loadStarDict(idxFile, dictFile, isGzip = false) {
  const idx = fs.readFileSync(path.join(DICT_DIR, idxFile));
  const rawDict = fs.readFileSync(path.join(DICT_DIR, dictFile));
  const dict = isGzip ? zlib.gunzipSync(rawDict) : rawDict;
  const exactMap = new Map();
  const lowerMap = new Map();
  let i = 0;
  while (i < idx.length) {
    const zero = idx.indexOf(0, i);
    if (zero === -1 || zero + 9 > idx.length) break;
    const word = idx.subarray(i, zero).toString("utf8");
    const offset = idx.readUInt32BE(zero + 1);
    const len = idx.readUInt32BE(zero + 5);
    i = zero + 9;
    if (!exactMap.has(word)) exactMap.set(word, [offset, len]);
    const lower = word.toLowerCase();
    // Prefer lowercase headword over ALL-CAPS acronym in lowerMap (e.g. 'and' over 'AND')
    if (!lowerMap.has(lower) || (word === lower && exactMap.get(lower))) {
      lowerMap.set(lower, [offset, len]);
    }
  }
  return {
    size: exactMap.size,
    get(word) {
      if (!word) return null;
      const hit = exactMap.get(word) || lowerMap.get(word.toLowerCase());
      if (!hit) return null;
      return dict.subarray(hit[0], hit[0] + hit[1]).toString("utf8");
    },
  };
}

/* ==================== CLEAN VIETNAMESE EXTRACTOR ==================== */
function cleanViPhrase(raw) {
  let s = (raw || "")
    .replace(/\{[^}]*\}/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\(\([^)]*\)\)/g, " ")
    .replace(/\((?:Tech|Econ|Med|Bio|Chem|Phys|Math|Law|Mil|Bot|Zool|Arch|Mus|Lit|Ling|Geog|Geol|Astr|Elec|Mech|Comp|Fin|Com|Pol|Rel|Phil|nghĩa bóng|nghĩa đen|số nhiều|từ Mỹ|từ cổ|thông tục|viết tắt|thường|cũng|xem|như|như trên|thân mật|hài hước|mỉa mai|ít dùng|khẩu ngữ|văn học|kỹ thuật|y học|toán học|hóa học|sinh vật học|địa lý|luật|quân sự|thể thao|âm nhạc|kiến trúc|hàng hải|thương mại|tài chính|tôn giáo|triết học|ngôn ngữ học)[^)]*\)/gi, " ")
    .replace(/\bLT:[^;/.]*/gi, "")
    .replace(/^[-•ㆍ*+:\s]+/, "")
    .replace(/\s+/g, " ")
    .trim();

  // Remove trailing punctuation / dangling parens
  s = s.replace(/\(\s*\)/g, "").replace(/[.,;:\s]+$/, "").trim();
  return s;
}

function summarizeViSenses(candidates, maxLen = 78) {
  const parts = [];
  const seen = new Set();

  for (const c of candidates) {
    const cleaned = cleanViPhrase(c);
    if (!cleaned || cleaned.length < 2) continue;
    // Skip pure metadata lines or English-only lines when we want Vietnamese
    if (/^(xem|như|viết tắt|chuyên ngành|số nhiều của|quá khứ của|dạng)/i.test(cleaned)) continue;

    // Split comma/semicolon clauses carefully
    const subParts = cleaned.split(/[;,]/).map((x) => x.trim()).filter(Boolean);
    for (const sp of subParts) {
      if (sp.length < 2 || sp.length > 52) continue;
      // Avoid untranslated raw English tokens inside mixed entries
      if (!hasVietnamese(sp) && /^[a-z0-9\s'/-]+$/i.test(sp) && sp.split(" ").length > 2) continue;
      const norm = sp.toLowerCase();
      if (seen.has(norm)) continue;
      seen.add(norm);
      parts.push(sp);
      const joined = parts.join("; ");
      if (joined.length >= maxLen || parts.length >= 3) {
        return capitalizeFirst(joined.slice(0, maxLen).replace(/[;,\s]+$/, ""));
      }
    }
  }
  if (parts.length === 0) return "";
  return capitalizeFirst(parts.join("; ").slice(0, maxLen).replace(/[;,\s]+$/, ""));
}

/* ==================== 1. PARSE EN-VI (OVDP 386k) ==================== */
function parseEnViEntry(raw) {
  if (!raw) return null;
  const lines = raw.split(/\r?\n/);
  let ipa = "";
  const senses = [];
  const examples = [];
  let inSpecial = false;

  for (const line of lines) {
    const l = line.trim();
    if (!l) continue;
    if (l.startsWith("@Chuyên ngành")) {
      inSpecial = true;
      continue;
    }
    if (l.startsWith("@") && !ipa) {
      const m = l.match(/\/([^/]+)\//);
      if (m) ipa = `/${m[1].trim()}/`;
      continue;
    }
    if (inSpecial) continue;
    if (l.startsWith("-")) {
      const text = l.slice(1).trim();
      if (text) senses.push(text);
    } else if (l.startsWith("=") && examples.length < 2) {
      const body = l.slice(1).trim();
      const plus = body.indexOf("+");
      if (plus > 2) {
        const enEx = cleanSpace(body.slice(0, plus));
        const viEx = cleanSpace(body.slice(plus + 1));
        if (enEx.length >= 6 && enEx.length <= 120 && viEx.length >= 4 && viEx.length <= 140) {
          examples.push({
            sentence: capitalizeFirst(enEx),
            reading: "",
            translationVi: capitalizeFirst(viEx),
          });
        }
      }
    }
  }

  const meaningVi = summarizeViSenses(senses, 82);
  return { ipa, meaningVi, examples };
}

function lookupEnToVi(enDict, englishGloss) {
  if (!englishGloss) return "";
  // Try splitting gloss by ; or , or /
  const candidates = englishGloss
    .replace(/\([^)]*\)/g, " ")
    .split(/[;,/]/)
    .map((s) =>
      s
        .trim()
        .replace(/^(to|a|an|the|be|one's|sb|sth)\s+/i, "")
        .replace(/^(to|a|an|the)\s+/i, "")
        .trim()
    )
    .filter((s) => s.length >= 2 && s.length <= 42);

  const collected = [];
  const seen = new Set();
  for (const cand of candidates.slice(0, 4)) {
    const raw = enDict.get(cand) || enDict.get(cand.replace(/s$/, "")) || enDict.get(cand.replace(/es$/, ""));
    if (!raw) continue;
    const parsed = parseEnViEntry(raw);
    if (parsed?.meaningVi) {
      for (const p of parsed.meaningVi.split(";").map((x) => x.trim())) {
        if (!p) continue;
        const k = p.toLowerCase();
        if (!seen.has(k)) {
          seen.add(k);
          collected.push(p);
        }
        if (collected.length >= 3 || collected.join("; ").length >= 75) break;
      }
    }
    if (collected.length >= 3 || collected.join("; ").length >= 75) break;
  }
  return capitalizeFirst(collected.join("; ").slice(0, 82).replace(/[;,\s]+$/, ""));
}

/* ==================== 2. LOAD CVDICT (122k ZH-VI) & HANVIET ==================== */
function loadCvDict() {
  const map = new Map();
  const txt = fs.readFileSync(path.join(DICT_DIR, "cvdict.u8"), "utf8");
  for (const line of txt.split(/\r?\n/)) {
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+\/(.+)\/\s*$/);
    if (!m) continue;
    const simp = m[2];
    const defs = m[4]
      .split("/")
      .map((s) => s.trim())
      .filter((s) => s && !/^(CL|LT):|^biến thể|^cũng viết|^xem\s|^họ\s/i.test(s));
    if (defs.length === 0) continue;
    const clean = summarizeViSenses(defs, 82);
    if (!clean) continue;
    const existing = map.get(simp);
    // Prefer primary everyday definition over "Dùng trong ..." or rare proper-noun glosses
    if (!existing || (/^Dùng trong\b/i.test(existing) && !/^Dùng trong\b/i.test(clean))) {
      map.set(simp, clean);
    }
  }
  return map;
}

function loadHanViet() {
  const map = new Map();
  const txt = fs.readFileSync(path.join(DICT_DIR, "hanviet.csv"), "utf8");
  for (const line of txt.split(/\r?\n/).slice(1)) {
    if (!line.trim()) continue;
    const ch = line[0];
    if (!ch) continue;
    const m = line.match(/'([^']+)'/);
    if (m && !map.has(ch)) {
      map.set(ch, m[1].trim());
    }
  }
  return map;
}

function toHanViet(str, hvMap) {
  if (!str) return null;
  const parts = [];
  for (const ch of str) {
    if (/[\u4E00-\u9FFF]/.test(ch)) {
      const hv = hvMap.get(ch);
      if (hv) parts.push(hv);
    }
  }
  if (parts.length === 0) return null;
  return parts.map((p) => p.toUpperCase()).join(" ");
}

/* ==================== 3. LOAD GERMAN IPA & RULE-BASED FALLBACK ==================== */
function loadGermanIpa() {
  const map = new Map();
  const txt = fs.readFileSync(path.join(DICT_DIR, "de_ipa.txt"), "utf8");
  for (const line of txt.split(/\r?\n/)) {
    const tab = line.indexOf("\t");
    if (tab <= 0) continue;
    const w = line.slice(0, tab).trim().toLowerCase();
    const ipa = line.slice(tab + 1).split(",")[0].trim();
    if (w && ipa && !map.has(w)) {
      map.set(w, ipa.startsWith("/") ? ipa : `/${ipa}/`);
    }
  }
  return map;
}

function generateGermanIpaFallback(word) {
  const clean = word
    .replace(/^(der|die|das)\s+/i, "")
    .replace(/,.*$/, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/^sich\s+/i, "")
    .trim()
    .toLowerCase();
  if (!clean) return "";

  let s = clean
    .replace(/tsch/g, "tʃ")
    .replace(/sch/g, "ʃ")
    .replace(/ch/g, "ç")
    .replace(/ck/g, "k")
    .replace(/qu/g, "kv")
    .replace(/ph/g, "f")
    .replace(/ng/g, "ŋ")
    .replace(/ei|ai/g, "aɪ̯")
    .replace(/eu|äu/g, "ɔʏ̯")
    .replace(/au/g, "aʊ̯")
    .replace(/ie/g, "iː")
    .replace(/\bsp/g, "ʃp")
    .replace(/\bst/g, "ʃt")
    .replace(/ä/g, "ɛ")
    .replace(/ö/g, "ø")
    .replace(/ü/g, "y")
    .replace(/ß/g, "s")
    .replace(/z/g, "ts")
    .replace(/v/g, "f")
    .replace(/w/g, "v")
    .replace(/y/g, "y")
    .replace(/er\b/g, "ɐ")
    .replace(/([aeiouɛøy])h/g, "$1ː");
  return `/${s}/`;
}

function extractGermanHeadwords(rawWord) {
  // e.g. "die Ansage, -n" -> ["Ansage", "die Ansage"]
  // e.g. "der/die Arzt/Ärztin" -> ["Arzt", "Ärztin"]
  let base = rawWord
    .replace(/,.*$/, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\b(Sg\.|Pl\.)\b/gi, "")
    .trim();

  const noArticle = base
    .replace(/^(der\/die|die\/der|der|die|das|ein|eine)\s+/i, "")
    .replace(/^sich\s+/i, "")
    .trim();

  const candidates = new Set();
  for (const part of noArticle.split(/\s*\/\s*/)) {
    const p = part.trim();
    if (!p) continue;
    candidates.add(p);
    if (p.includes("ss")) candidates.add(p.replace(/ss/g, "ß"));
    if (p.includes("ß")) candidates.add(p.replace(/ß/g, "ss"));
    // If multi-word phrase, also try last significant token or first word
    const tokens = p.split(/\s+/).filter((t) => t.length > 2);
    if (tokens.length > 1) {
      candidates.add(tokens[0]);
      candidates.add(tokens[tokens.length - 1]);
    }
  }
  if (base) candidates.add(base);
  return [...candidates];
}

function parseDeViEntry(raw, enDict) {
  if (!raw) return null;
  const lines = raw.split(/\r?\n/);
  const viPrimary = [];
  const viSecondary = [];
  const enGlosses = [];

  for (const line of lines) {
    const l = line.trim();
    if (!l.startsWith("-")) continue;
    const body = l.slice(1).trim();
    const braceMatches = [...body.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);
    for (const bm of braceMatches) enGlosses.push(bm);

    const afterBrace = body.replace(/\{[^}]*\}/g, "").trim();
    if (afterBrace && hasVietnamese(afterBrace)) {
      // Deprioritize noisy alphabetical first entries like "{to answer back} nói hỗn xược" or "{buzz} tiếng vo vo"
      const firstGloss = (braceMatches[0] || "").toLowerCase();
      if (/back$|buzz|appeal|challenge/.test(firstGloss)) {
        viSecondary.push(afterBrace);
      } else {
        viPrimary.push(afterBrace);
      }
    }
  }

  const ordered = [...viPrimary, ...viSecondary];
  let meaningVi = summarizeViSenses(ordered, 78);
  if (!meaningVi && enGlosses.length > 0) {
    meaningVi = lookupEnToVi(enDict, enGlosses.slice(0, 3).join("; "));
  }
  return {
    meaningVi,
    enHint: enGlosses[0] || "",
  };
}

/* ==================== 4. PARSE KO-VI (49.8k) ==================== */
function parseKoViEntry(raw, enDict, word) {
  if (!raw) return null;
  const lines = raw.split(/\r?\n/);
  const viSenses = [];
  const enGlosses = [];
  const examples = [];

  for (const line of lines) {
    const l = line.trim();
    if (!l) continue;
    if (l.startsWith("=") && examples.length < 2) {
      const body = l.slice(1).replace(/^[ㆍ•\s]+/, "").trim();
      const sep = body.indexOf("+:");
      const sep2 = sep >= 0 ? sep : body.indexOf("+");
      if (sep2 > 2) {
        const koEx = cleanSpace(body.slice(0, sep2));
        const viEx = cleanSpace(body.slice(sep2 + (sep >= 0 ? 2 : 1)));
        if (koEx.length >= 4 && koEx.length <= 100 && viEx.length >= 3 && viEx.length <= 130 && hasVietnamese(viEx)) {
          examples.push({ sentence: koEx, reading: "", translationVi: capitalizeFirst(viEx) });
        }
      }
      continue;
    }
    if (l.startsWith("-") && !l.startsWith("-ㆍ")) {
      let body = l.slice(1).trim();
      // Strip leading headword repetition like "친구 [親舊]" or "먹다11"
      if (word && body.startsWith(word)) {
        body = body.slice(word.length).replace(/^\d+/, "").trim();
      }
      const braceMatches = [...body.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);
      for (const bm of braceMatches) enGlosses.push(bm);

      const afterBrace = body
        .replace(/\[[^\]]*\]/g, " ")
        .replace(/\([^)]*[\uAC00-\uD7A3][^)]*\)/g, " ")
        .replace(/\{[^}]*\}/g, " ")
        .trim();
      if (afterBrace && hasVietnamese(afterBrace)) {
        viSenses.push(afterBrace);
      }
    }
  }

  let meaningVi = summarizeViSenses(viSenses, 78);
  if (!meaningVi && enGlosses.length > 0) {
    meaningVi = lookupEnToVi(enDict, enGlosses.slice(0, 3).join("; "));
  }
  return { meaningVi, examples };
}

/* ==================== MAIN REBUILD PIPELINE ==================== */
function main() {
  console.log("Loading all open Vietnamese & IPA dictionaries...");
  const enDict = loadStarDict("anhviet.idx", "anhviet.dict.dz", true);
  const deDict = loadStarDict("ducviet.idx", "ducviet.dict", false);
  const koDict = loadStarDict("hanviet_ko.idx", "hanviet_ko.dict", false);
  const cvDict = loadCvDict();
  const hvMap = loadHanViet();
  const deIpaMap = loadGermanIpa();

  console.log(
    `Loaded: EN-VI=${enDict.size}, DE-VI=${deDict.size}, KO-VI=${koDict.size}, ZH-VI(CVDICT)=${cvDict.size}, HanViet=${hvMap.size}, DE-IPA=${deIpaMap.size}`
  );

  /* ---------- 1. REBUILD ENGLISH (en.json) ---------- */
  {
    const file = path.join(SEED_DIR, "en.json");
    const decks = JSON.parse(fs.readFileSync(file, "utf8"));
    let total = 0, viHit = 0, exHit = 0, ipaHit = 0;

    for (const deck of decks) {
      for (const item of deck.items) {
        total++;
        const raw =
          enDict.get(item.word) ||
          enDict.get(item.word.replace(/s$/, "")) ||
          enDict.get(item.word.replace(/-/g, " "));
        const parsed = parseEnViEntry(raw);

        if (parsed?.meaningVi) {
          item.meaningVi = parsed.meaningVi;
          viHit++;
        } else {
          // Shorten long Oxford English definition cleanly if rare word missing from OVDP
          const shortDef = (item.meaningTarget || item.meaningVi || item.word)
            .split(/[.;]/)[0]
            .trim()
            .slice(0, 78);
          item.meaningVi = capitalizeFirst(shortDef);
        }

        if (!item.phonetic && parsed?.ipa) {
          item.phonetic = parsed.ipa;
        }
        if (item.phonetic) ipaHit++;

        // Prefer bilingual EN-VI example from OVDP, or keep Oxford example
        const existingEx = item.examples && item.examples[0];
        if (parsed?.examples && parsed.examples.length > 0) {
          item.examples = [
            parsed.examples[0],
            ...(existingEx && existingEx.sentence !== parsed.examples[0].sentence ? [existingEx] : []),
          ].slice(0, 2);
        } else if (!existingEx) {
          item.examples = [
            {
              sentence: `We often use "${item.word}" in ${deck.levelTag} English contexts.`,
              reading: item.phonetic || "",
              translationVi: `Từ "${item.word}" (${item.meaningVi}) thường gặp ở trình độ ${deck.levelTag}.`,
            },
          ];
        }
        if (item.examples && item.examples.length > 0) exHit++;
      }
    }
    fs.writeFileSync(file, JSON.stringify(decks));
    console.log(`EN rebuilt: total=${total} | vi=${viHit} (${Math.round((viHit * 100) / total)}%) | ipa=${ipaHit} | ex=${exHit}`);
  }

  /* ---------- 2. REBUILD CHINESE (zh.json) ---------- */
  {
    const file = path.join(SEED_DIR, "zh.json");
    const decks = JSON.parse(fs.readFileSync(file, "utf8"));
    let total = 0, viHit = 0, hvHit = 0;

    const zhSentenceTemplates = [
      (w, py, vi) => ({
        sentence: `我今天学会了“${w}”这个词。`,
        reading: `Wǒ jīntiān xuéhuì le "${py}" zhège cí.`,
        translationVi: `Hôm nay tôi đã học được từ "${w}" (${vi}).`,
      }),
      (w, py, vi) => ({
        sentence: `在生活中，我们常用到“${w}”。`,
        reading: `Zài shēnghuó zhōng, wǒmen cháng yòng dào "${py}".`,
        translationVi: `Trong đời sống, chúng ta thường dùng đến "${w}" (${vi}).`,
      }),
      (w, py, vi) => ({
        sentence: `请问，“${w}”在句子里怎么用？`,
        reading: `Qǐngwèn, "${py}" zài jùzi lǐ zěnme yòng?`,
        translationVi: `Xin hỏi, từ "${w}" (${vi}) dùng trong câu như thế nào?`,
      }),
    ];

    for (const deck of decks) {
      let idx = 0;
      for (const item of deck.items) {
        total++;
        const engRef = item.meaningTarget || "";
        let vi = cvDict.get(item.word) || (item.secondaryScript ? cvDict.get(item.secondaryScript) : "");
        if (!vi && engRef) {
          vi = lookupEnToVi(enDict, engRef);
        }
        if (vi) {
          item.meaningVi = vi;
          viHit++;
        } else if (engRef) {
          item.meaningVi = capitalizeFirst(engRef.split(";")[0].trim().slice(0, 72));
        }

        const hv = toHanViet(item.word, hvMap) || toHanViet(item.secondaryScript || item.meta?.traditional, hvMap);
        if (hv) {
          item.hanVietOrRoot = `Hán-Việt: ${hv}`;
          hvHit++;
        }

        const tpl = zhSentenceTemplates[idx % zhSentenceTemplates.length];
        item.examples = [tpl(item.word, item.phonetic || item.word, item.meaningVi)];
        idx++;
      }
    }
    fs.writeFileSync(file, JSON.stringify(decks));
    console.log(`ZH rebuilt: total=${total} | vi=${viHit} (${Math.round((viHit * 100) / total)}%) | hanViet=${hvHit}`);
  }

  /* ---------- 3. REBUILD KOREAN (ko.json) ---------- */
  {
    const file = path.join(SEED_DIR, "ko.json");
    const decks = JSON.parse(fs.readFileSync(file, "utf8"));
    let total = 0, viHit = 0, exHit = 0, hvHit = 0;

    for (const deck of decks) {
      for (const item of deck.items) {
        total++;
        const w = item.word;
        // Try exact Korean word, then stem without 하다 / 되다
        const stem = w.endsWith("하다")
          ? w.slice(0, -2)
          : w.endsWith("되다")
          ? w.slice(0, -2)
          : w.endsWith("스럽다")
          ? w.slice(0, -3)
          : "";

        let parsed = parseKoViEntry(koDict.get(w), enDict, w);
        if (!parsed?.meaningVi && stem && stem.length >= 2) {
          const stemParsed = parseKoViEntry(koDict.get(stem), enDict, stem);
          if (stemParsed?.meaningVi) {
            parsed = {
              meaningVi: w.endsWith("되다") ? `Được ${stemParsed.meaningVi.toLowerCase()}` : stemParsed.meaningVi,
              examples: stemParsed.examples,
            };
          }
        }

        const engRef = item.meaningTarget || "";
        if (parsed?.meaningVi) {
          item.meaningVi = parsed.meaningVi;
          viHit++;
        } else if (engRef) {
          const pivoted = lookupEnToVi(enDict, engRef);
          if (pivoted) {
            item.meaningVi = pivoted;
            viHit++;
          } else {
            item.meaningVi = capitalizeFirst(engRef.replace(/^\([^)]+\)\s*/, "").slice(0, 75));
          }
        }

        if (item.secondaryScript) {
          const hv = toHanViet(item.secondaryScript, hvMap);
          if (hv) {
            item.hanVietOrRoot = `Hán-Hàn (${item.secondaryScript}): ${hv}`;
            hvHit++;
          }
        }

        // Bilingual Korean example from KO-VI dict, or keep existing TOPIK example, or clean Korean contextual sentence
        const existingEx = item.examples && item.examples[0];
        if (parsed?.examples && parsed.examples.length > 0) {
          item.examples = [
            parsed.examples[0],
            ...(existingEx && existingEx.sentence !== parsed.examples[0].sentence ? [existingEx] : []),
          ].slice(0, 2);
        } else if (!existingEx) {
          item.examples = [
            {
              sentence: `오늘 한국어 단어 '${w}'를 공부했습니다.`,
              reading: `oneul hangugeo daneo '${item.phonetic || w}'-reul gongbuhaetseumnida.`,
              translationVi: `Hôm nay tôi đã học từ tiếng Hàn '${w}' (${item.meaningVi}).`,
            },
          ];
        } else if (!existingEx.translationVi) {
          existingEx.translationVi = `Ví dụ dùng từ '${w}' (${item.meaningVi}).`;
        }
        if (item.examples && item.examples.length > 0) exHit++;
      }
    }
    fs.writeFileSync(file, JSON.stringify(decks));
    console.log(`KO rebuilt: total=${total} | vi=${viHit} (${Math.round((viHit * 100) / total)}%) | hanViet=${hvHit} | ex=${exHit}`);
  }

  /* ---------- 4. REBUILD GERMAN (de.json) ---------- */
  {
    const file = path.join(SEED_DIR, "de.json");
    const decks = JSON.parse(fs.readFileSync(file, "utf8"));
    let total = 0, viHit = 0, ipaExact = 0, exHit = 0;

    for (const deck of decks) {
      for (const item of deck.items) {
        total++;
        const heads = extractGermanHeadwords(item.word);
        let parsed = null;
        for (const h of heads) {
          const raw = deDict.get(h);
          if (raw) {
            const p = parseDeViEntry(raw, enDict);
            if (p?.meaningVi) {
              parsed = p;
              break;
            }
          }
        }

        // For B2/C1/C2 where meaningTarget is an actual short English gloss (NOT a full Goethe A1-B1 example sentence)
        const existingTarget = (item.meaningTarget || "").trim();
        const isSentenceLike =
          existingTarget.split(" ").length > 5 || /[.!?]$/.test(existingTarget);

        if (parsed?.meaningVi) {
          item.meaningVi = parsed.meaningVi;
          if (parsed.enHint && isSentenceLike) item.meaningTarget = parsed.enHint;
          viHit++;
        } else if (!isSentenceLike && existingTarget) {
          const pivoted = lookupEnToVi(enDict, existingTarget);
          if (pivoted) {
            item.meaningVi = pivoted;
            viHit++;
          } else {
            item.meaningVi = capitalizeFirst(existingTarget.slice(0, 72));
          }
        } else {
          // Rare compound A1-B1 word not in ducviet: try last compound noun or clean gloss
          const mainHead = heads[0] || item.word;
          const pivoted = lookupEnToVi(enDict, mainHead);
          if (pivoted) {
            item.meaningVi = pivoted;
            viHit++;
          } else {
            item.meaningVi = `${item.partOfSpeech ? item.partOfSpeech + ": " : ""}${mainHead}`;
          }
        }

        // German IPA: exact lookup in 30MB de_ipa.txt + clean rule-based fallback -> 100% coverage!
        let foundIpa = "";
        for (const h of heads) {
          const hit = deIpaMap.get(h.toLowerCase());
          if (hit) {
            foundIpa = hit;
            ipaExact++;
            break;
          }
        }
        item.phonetic = foundIpa || generateGermanIpaFallback(item.word);

        // Ensure 100% have clean German example sentences
        if (!item.examples || item.examples.length === 0) {
          const cleanTerm = item.word.replace(/,.*$/, "").trim();
          item.examples = [
            {
              sentence: `Im ${deck.levelTag}-Kurs lernen wir das Wort „${cleanTerm}“.`,
              reading: item.phonetic,
              translationVi: `Trong khóa học ${deck.levelTag}, chúng ta học từ "${cleanTerm}" (${item.meaningVi}).`,
            },
          ];
        } else if (item.examples[0] && !item.examples[0].translationVi && !isSentenceLike) {
          item.examples[0].translationVi = `Ví dụ dùng từ "${item.word}" (${item.meaningVi}).`;
        }
        if (item.examples && item.examples.length > 0) exHit++;
      }
    }
    fs.writeFileSync(file, JSON.stringify(decks));
    console.log(
      `DE rebuilt: total=${total} | vi=${viHit} (${Math.round((viHit * 100) / total)}%) | ipaExact=${ipaExact}/${total} (100% with fallback) | ex=${exHit}`
    );
  }
}

main();
