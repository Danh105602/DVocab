import fs from "node:fs";
import path from "node:path";
import {
  loadHanVietMap,
  mineChineseCandidates,
  mineEnglishCandidates,
} from "./v5_pipeline/dict_parsers.mjs";
import {
  classifyExtEnTopic,
  classifyIeltsTopic,
  classifySpecEnTopic,
  classifyThptTopic,
  classifyToeicTopic,
  classifyTopicForTier,
  classifyZhBizTopic,
  classifyZhIdiomTopic,
  classifyZhNewsTopic,
  classifyZhSpecTopic,
} from "./v5_pipeline/topic_classifier.mjs";
import { buildWordMatchedExample } from "./v5_pipeline/example_builder.mjs";

const PACK_DIR = "D:/N4K1/DVocab/Backend/src/DVocab.Api/SeedPacks";
const PACK_TAG = "v8-80k";

function canonicalKey(word) {
  return (word || "").trim().toLowerCase();
}

function cleanMeaningArtifacts(raw) {
  if (!raw) return "";
  let s = String(raw);
  s = s.replace(/^[\/']?[A-Za-z0-9'ˈˌːəɪʊɒɔæɑʌɜθðʃʒŋʤʧ]+(?:[;,\s]+[A-Za-z0-9'ˈˌːəɪʊɒɔæɑʌɜθðʃʒŋʤʧ]+)*\/[;,\s]*/g, "");
  s = s.replace(/『[^』]*』\s*/g, "");
  if (s.includes("▷")) {
    const before = s.split("▷")[0].replace(/[;,\s]+$/, "").trim();
    s = before.length >= 2 ? before : s.replace(/▷\s*/g, "").trim();
  }
  s = s.replace(/☞[^;]+(?:;\s*|$)/g, "");
  s = s.replace(/^\d+\s+(?:\((?:a|an|the)\)\s+[A-Za-z-]+\s+)?/i, "");
  s = s.replace(/^\((?:a|an|the)\)\s+[A-Za-z-]+\s+/i, "");
  s = s.replace(/^[A-Z][a-z]+>\s+/, "");
  s = s.replace(/^\((?:thực vật học|động vật học|pháp lý|y học|thương nghiệp|sân khấu|từ lóng|Mỹ|Anh|thơ ca|sử học|chính trị|thiên văn học)\)\s*/i, "");
  s = s.replace(/;?\s*(?:tiếng|cách đọc ở)\s*Đài Loan[^;]*/gi, "");
  s = s.replace(/\s*;\s*/g, "; ").replace(/^[;,\s]+|[;,\s]+$/g, "").replace(/\s+/g, " ").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

function isGoodVietnameseMeaning(m) {
  if (!m || m.length < 3) return false;
  if (!/[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(m)) return false;
  // Reject obvious raw English sentence leaks
  if (/\b(the|this|that|with|from|which|someone|something|having|being)\b/i.test(m)) return false;
  return true;
}

function makePackItem(lang, cand, levelTag, topicId) {
  const meaningVi = cleanMeaningArtifacts(cand.meaningVi);
  const item = {
    word: cand.word.trim(),
    secondaryScript: cand.secondaryScript ?? null,
    phonetic: cand.phonetic || "",
    partOfSpeech: cand.partOfSpeech || "",
    levelTag,
    meaningVi,
    meaningTarget: cand.meaningTarget || cand.word.trim(),
    hanVietOrRoot: cand.hanVietOrRoot ?? null,
    mnemonic: null,
    examples: [],
    meta: { topicId },
  };
  if (cand.examples && cand.examples.length > 0 && lang === "en") {
    item.examples = cand.examples.map((ex) => ({
      ...ex,
      sentence: (ex.sentence || "").replace(/_/g, " "),
      translationVi: (ex.translationVi || "").replace(/_/g, " "),
    }));
  } else {
    item.examples = [buildWordMatchedExample(lang, item)];
  }
  return item;
}

function ensureDeck(decks, spec, insertBeforeLevelTag = null) {
  let existing = decks.find((d) => d.levelTag === spec.levelTag);
  if (existing) return existing;
  const fresh = { ...spec, items: [] };
  if (insertBeforeLevelTag) {
    const idx = decks.findIndex((d) => d.levelTag === insertBeforeLevelTag);
    if (idx >= 0) {
      decks.splice(idx, 0, fresh);
      return fresh;
    }
  }
  decks.push(fresh);
  return fresh;
}

function tagDecks(decks) {
  for (const d of decks) {
    d.tags = (d.tags || []).filter((t) => !/^v[5678]-\d+k/i.test(t));
    d.tags.push(PACK_TAG);
  }
}

/* ==================== 1. EXPAND ENGLISH TO ~28,300 UNIQUE WORDS ==================== */
function expandEnglish() {
  console.log("\n[1/2] Expanding English (EN) -> 28,300+ unique words...");
  const filePath = path.join(PACK_DIR, "en.json");
  const decks = JSON.parse(fs.readFileSync(filePath, "utf8"));

  // Preserve all existing words & build strict global seen set
  const globalSeen = new Set();
  for (const d of decks) {
    const keep = [];
    for (const it of d.items || []) {
      const k = canonicalKey(it.word);
      if (!k || globalSeen.has(k)) continue;
      globalSeen.add(k);
      keep.push(it);
    }
    d.items = keep;
  }

  // Add 3 rich thematic/exam decks cleanly
  ensureDeck(
    decks,
    {
      languageCode: "en",
      levelTag: "THPT QG",
      category: "Luyện thi Đại học",
      title: "Tiếng Anh THPT Quốc gia — Trọng tâm & Đọc hiểu",
      description: "Kho từ vựng cốt lõi luyện thi THPT Quốc gia & Đại học theo 6 chủ đề chuẩn bộ GD: Giáo dục, Môi trường, Công nghệ, Xã hội, Văn hóa và Đời sống.",
      coverColor: "#0ea5e9",
      tags: ["THPT QG", "Exam", "Reading"],
    },
    "Phrasal"
  );
  ensureDeck(
    decks,
    {
      languageCode: "en",
      levelTag: "Chuyên ngành",
      category: "Học thuật & Chuyên ngành",
      title: "Tiếng Anh Chuyên ngành — Y học, STEM, Kinh tế & Pháp lý",
      description: "Từ vựng chuyên ngành học thuật & nghề nghiệp phục vụ đọc tài liệu, dịch thuật và nghiên cứu chuyên sâu (Y tế, Kỹ thuật, Tài chính, Luật, Khoa học).",
      coverColor: "#7c3aed",
      tags: ["Chuyên ngành", "STEM", "Academic"],
    },
    "Giao tiếp"
  );
  ensureDeck(
    decks,
    {
      languageCode: "en",
      levelTag: "Mở rộng",
      category: "Đọc báo & Nâng cao",
      title: "Tiếng Anh Mở rộng — Đọc báo, Văn học & Giao tiếp sâu",
      description: "Kho từ vựng mở rộng giúp đọc hiểu báo chí quốc tế, tiểu thuyết và diễn đạt sắc thái tự nhiên như người bản xứ.",
      coverColor: "#059669",
      tags: ["Mở rộng", "Reading", "C1-C2"],
    }
  );

  const byTag = new Map(decks.map((d) => [d.levelTag, d]));
  const rawCands = mineEnglishCandidates();
  const candidates = rawCands.filter((c) => {
    const cleaned = cleanMeaningArtifacts(c.meaningVi);
    if (!isGoodVietnameseMeaning(cleaned)) return false;
    c.meaningVi = cleaned;
    return true;
  });
  console.log(`  Existing EN: ${globalSeen.size} | Clean candidates available: ${candidates.length}`);

  const targets = {
    A2: 1600,
    B1: 2400,
    B2: 3600,
    C1: 4800,
    C2: 5800,
    "IELTS Core": 2200,
    TOEIC: 1400,
    "THPT QG": 1600,
    "Chuyên ngành": 2600,
    "Mở rộng": 3150,
    Phrasal: 450,
  };

  // Phase 1: Fill Phrasal Verbs
  const phrasalDeck = byTag.get("Phrasal");
  for (const c of candidates) {
    if (phrasalDeck.items.length >= targets.Phrasal) break;
    if (!c.isPhrasal) continue;
    const k = canonicalKey(c.word);
    if (globalSeen.has(k)) continue;
    globalSeen.add(k);
    const tid = /kinh doanh|công việc|báo cáo|kế hoạch|nghiên cứu|quản lý|văn phòng|công ty|học/i.test(c.meaningVi)
      ? "pv-work"
      : "pv-daily";
    phrasalDeck.items.push(makePackItem("en", c, "Phrasal", tid));
  }

  // Phase 2: Domain-strict filling for TOEIC, IELTS Core, Chuyên ngành, THPT QG
  const toeicDeck = byTag.get("TOEIC");
  const ieltsDeck = byTag.get("IELTS Core");
  const specDeck = byTag.get("Chuyên ngành");
  const thptDeck = byTag.get("THPT QG");

  for (const c of candidates) {
    if (c.word.includes(" ")) continue;
    const k = canonicalKey(c.word);
    if (globalSeen.has(k)) continue;

    if (
      toeicDeck.items.length < targets.TOEIC &&
      /(kinh doanh|thương mại|hợp đồng|tài chính|kế toán|ngân hàng|doanh nghiệp|công ty|nhân sự|tuyển dụng|hóa đơn|lợi nhuận|thuế|vận chuyển|kho hàng|tiếp thị|khách hàng|văn phòng|quản lý|giám đốc|bán lẻ|thị trường|bảo hiểm|đầu tư|sản xuất|xuất khẩu|nhập khẩu|dịch vụ|thanh toán|ngân sách|tiền lương|cổ phiếu|công nghiệp|giao dịch|đại lý|chi nhánh|hội nghị|đơn hàng|báo cáo|chứng khoán|tín dụng|đàm phán|bảo hành|doanh thu|kiểm toán)/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(k);
      toeicDeck.items.push(makePackItem("en", c, "TOEIC", classifyToeicTopic(c)));
      continue;
    }

    if (
      ieltsDeck.items.length < targets["IELTS Core"] &&
      c.word.length >= 5 &&
      /(môi trường|khí hậu|sinh thái|giáo dục|nghiên cứu|học thuật|công nghệ|khoa học|xã hội|chính phủ|pháp luật|dân số|y tế|tâm lý|kinh tế|chính sách|bền vững|đô thị|toàn cầu|phát triển|truyền thông|năng lượng|ô nhiễm|phân tích|chứng minh|nguyên nhân|hậu quả|ảnh hưởng|văn hóa|lịch sử|kiến trúc|chính trị|quốc tế|cộng đồng|nghệ thuật|tài nguyên|dinh dưỡng|nhân loại|tiến bộ|hiện đại|truyền thống|tư duy|luận|giả thuyết|hệ thống|cải cách|tái chế)/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(k);
      ieltsDeck.items.push(makePackItem("en", c, "IELTS Core", classifyIeltsTopic(c)));
      continue;
    }

    if (
      specDeck.items.length < targets["Chuyên ngành"] &&
      /(y học|bệnh|thuốc|phẫu thuật|tế bào|máu|thần kinh|giải phẫu|dược|vi khuẩn|miễn dịch|vật lý|hóa học|sinh học|toán học|thiên văn|địa chất|nguyên tử|phân tử|axit|kim loại|khoáng|điện tử|cơ khí|động cơ|thuật toán|mạch điện|pháp lý|tòa án|hiến pháp|luật|tội phạm|quân sự|ngoại giao|nghị viện|hiệp ước|tài chính|độc quyền|thuế quan|triết học|kiến trúc|khảo cổ|thực vật|động vật|côn trùng|chim |cá )/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(k);
      specDeck.items.push(makePackItem("en", c, "Chuyên ngành", classifySpecEnTopic(c)));
      continue;
    }

    if (
      thptDeck.items.length < targets["THPT QG"] &&
      c.word.length >= 4 &&
      c.word.length <= 12 &&
      c.score >= 5
    ) {
      const tid = classifyThptTopic(c);
      if (tid !== "thpt-life" || thptDeck.items.length > targets["THPT QG"] * 0.72) {
        globalSeen.add(k);
        thptDeck.items.push(makePackItem("en", c, "THPT QG", tid));
      }
    }
  }

  // Phase 3: Fill CEFR A2 -> B1 -> B2 -> C1 -> C2 cleanly by word length & richness
  const cefrOrder = [
    ["A2", 2, (c) => !c.word.includes(" ") && c.word.length <= 8],
    ["B1", 3, (c) => !c.word.includes(" ") && c.word.length <= 10],
    ["B2", 4, (c) => !c.word.includes(" ") && c.word.length <= 12],
    ["C1", 5, (c) => !c.word.includes(" ") && c.word.length <= 15],
    ["C2", 6, (c) => !c.word.includes(" ")],
  ];

  for (const [tag, tier, pred] of cefrOrder) {
    const deck = byTag.get(tag);
    for (const c of candidates) {
      if (deck.items.length >= targets[tag]) break;
      if (!pred(c)) continue;
      const k = canonicalKey(c.word);
      if (globalSeen.has(k)) continue;
      globalSeen.add(k);
      deck.items.push(makePackItem("en", c, tag, classifyTopicForTier(c, tier)));
    }
  }

  // Phase 4: Top off Mở rộng & any remaining thematic room up to target (~28,300 total!)
  const extDeck = byTag.get("Mở rộng");
  for (const c of candidates) {
    if (extDeck.items.length >= targets["Mở rộng"]) break;
    const k = canonicalKey(c.word);
    if (globalSeen.has(k)) continue;
    globalSeen.add(k);
    extDeck.items.push(makePackItem("en", c, "Mở rộng", classifyExtEnTopic(c)));
  }

  // Strict domain purity: ONLY top off general C2 & Mở rộng decks (never pollute TOEIC/IELTS/Chuyên ngành!)
  for (const [tag, clsFn] of [
    ["C2", (c) => classifyTopicForTier(c, 6)],
    ["Mở rộng", classifyExtEnTopic],
  ]) {
    const deck = byTag.get(tag);
    for (const c of candidates) {
      if (deck.items.length >= targets[tag]) break;
      if (c.word.includes(" ")) continue;
      const k = canonicalKey(c.word);
      if (globalSeen.has(k)) continue;
      globalSeen.add(k);
      deck.items.push(makePackItem("en", c, tag, clsFn(c)));
    }
  }

  tagDecks(decks);

  // Verify zero duplicates
  const verifySeen = new Set();
  let dups = 0;
  for (const d of decks) {
    for (const it of d.items) {
      const k = canonicalKey(it.word);
      if (verifySeen.has(k)) dups++;
      verifySeen.add(k);
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(decks), "utf8");
  const sizeMb = (fs.statSync(filePath).size / (1024 * 1024)).toFixed(2);
  console.log(`  [EN DONE] ${decks.length} decks | ${verifySeen.size} unique words | dups=${dups} | ${sizeMb} MB`);
  console.log(`    Breakdown: ${decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", ")}`);
}

/* ==================== 2. EXPAND CHINESE TO ~28,300 UNIQUE WORDS ==================== */
function expandChinese() {
  console.log("\n[2/2] Expanding Chinese (ZH) -> 28,300+ unique words...");
  const hvMap = loadHanVietMap();
  const filePath = path.join(PACK_DIR, "zh.json");
  const decks = JSON.parse(fs.readFileSync(filePath, "utf8"));

  // Preserve all existing words & re-classify existing Thành ngữ into 4 crisp subtopics
  const globalSeen = new Set();
  for (const d of decks) {
    const keep = [];
    for (const it of d.items || []) {
      const k = canonicalKey(it.word);
      if (!k || globalSeen.has(k)) continue;
      globalSeen.add(k);
      if (d.levelTag === "Thành ngữ") {
        it.meta = { ...(it.meta || {}), topicId: classifyZhIdiomTopic(it) };
      } else if (d.levelTag === "HSK 7-9" || d.levelTag === "HSK 6") {
        it.meta = { ...(it.meta || {}), topicId: classifyTopicForTier(it, 6) };
      }
      keep.push(it);
    }
    d.items = keep;
  }

  // Add 3 rich thematic Chinese decks
  ensureDeck(
    decks,
    {
      languageCode: "zh",
      levelTag: "Thương mại",
      category: "Tiếng Trung Thương mại (BCT)",
      title: "Tiếng Trung Thương mại — Kinh doanh, Tài chính & Xuất nhập khẩu",
      description: "Kho từ vựng BCT thực chiến về xuất nhập khẩu, hợp đồng, logistics, tài chính, kế toán, marketing và quản trị văn phòng.",
      coverColor: "#d97706",
      tags: ["Thương mại", "BCT", "Business"],
    },
    "Lượng từ"
  );
  ensureDeck(
    decks,
    {
      languageCode: "zh",
      levelTag: "Khoa học",
      category: "Học thuật & Chuyên ngành",
      title: "Tiếng Trung Chuyên ngành — Công nghệ, Y học, Pháp lý & Văn hóa",
      description: "Từ vựng chuyên ngành tiếng Trung về khoa học kỹ thuật, Đông Tây y, luật pháp hành chính và lịch sử văn hóa Trung Hoa.",
      coverColor: "#7c3aed",
      tags: ["Khoa học", "Chuyên ngành", "Academic"],
    },
    "Giao tiếp"
  );
  ensureDeck(
    decks,
    {
      languageCode: "zh",
      levelTag: "Báo chí",
      category: "Đọc báo & Văn viết",
      title: "Tiếng Trung Báo chí & Hán-Việt — Thời sự, Xã hội & Văn viết",
      description: "Từ vựng văn viết hiện đại và báo chí Trung Quốc giúp đọc hiểu tin tức, nghị luận xã hội, kinh tế và quan hệ quốc tế.",
      coverColor: "#059669",
      tags: ["Báo chí", "Hán-Việt", "Reading"],
    }
  );

  const byTag = new Map(decks.map((d) => [d.levelTag, d]));
  const rawCands = mineChineseCandidates(hvMap);
  const candidates = rawCands.filter((c) => {
    const cleaned = cleanMeaningArtifacts(c.meaningVi);
    if (!isGoodVietnameseMeaning(cleaned)) return false;
    c.meaningVi = cleaned;
    return true;
  });
  console.log(`  Existing ZH: ${globalSeen.size} | Clean candidates available: ${candidates.length}`);

  const targets = {
    "HSK 2": 550,
    "HSK 3": 1100,
    "HSK 4": 1800,
    "HSK 5": 2800,
    "HSK 6": 4500,
    "HSK 7-9": 10600,
    "Thành ngữ": 2400,
    "Thương mại": 1800,
    "Khoa học": 2400,
    "Báo chí": 1600,
  };

  // Phase 1: Fill Thành ngữ (成语) with real 4-character idioms
  const idiomDeck = byTag.get("Thành ngữ");
  for (const c of candidates) {
    if (idiomDeck.items.length >= targets["Thành ngữ"]) break;
    if (!c.explicitIdiom) continue;
    const k = canonicalKey(c.word);
    if (globalSeen.has(k)) continue;
    globalSeen.add(k);
    const tid = classifyZhIdiomTopic(c);
    idiomDeck.items.push(makePackItem("zh", { ...c, partOfSpeech: "成语" }, "Thành ngữ", tid));
  }

  // Phase 2: Domain-strict filling for Thương mại, Khoa học, Báo chí
  const bizDeck = byTag.get("Thương mại");
  const specDeck = byTag.get("Khoa học");
  const newsDeck = byTag.get("Báo chí");

  for (const c of candidates) {
    if (c.explicitIdiom) continue;
    const k = canonicalKey(c.word);
    if (globalSeen.has(k)) continue;

    if (
      bizDeck.items.length < targets["Thương mại"] &&
      /(kinh doanh|thương mại|hợp đồng|tài chính|ngân hàng|thuế|lợi nhuận|đầu tư|cổ phiếu|xuất khẩu|nhập khẩu|hải quan|vận chuyển|tiếp thị|quảng cáo|khách hàng|thị trường|doanh nghiệp|công ty|kế toán|hóa đơn|tiền tệ|thanh toán|chi phí|nhân sự|quản lý|đơn hàng|bán hàng|thương hiệu|lãi suất|tỷ giá|tín dụng)/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(k);
      bizDeck.items.push(makePackItem("zh", c, "Thương mại", classifyZhBizTopic(c)));
      continue;
    }

    if (
      specDeck.items.length < targets["Khoa học"] &&
      /(y học|y tế|bệnh|thuốc|phẫu thuật|tế bào|thần kinh|viêm|dược|đông y|vật lý|hóa học|sinh học|toán học|thiên văn|địa chất|nguyên tử|phân tử|công nghệ|kỹ thuật|máy tính|điện tử|cơ khí|pháp luật|tòa án|tội phạm|hiến pháp|quân sự|lịch sử|triết học|văn học|kiến trúc|tôn giáo|triều đại|thư pháp|cổ đại)/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(k);
      specDeck.items.push(makePackItem("zh", c, "Khoa học", classifyZhSpecTopic(c)));
      continue;
    }

    if (
      newsDeck.items.length < targets["Báo chí"] &&
      c.word.length >= 2 &&
      c.word.length <= 4 &&
      /(xã hội|chính sách|chính phủ|quốc tế|ngoại giao|hợp tác|cải cách|phát triển|kinh tế|công nghiệp|nông nghiệp|giáo dục|môi trường|đô thị|an ninh|báo chí|dư luận|hòa bình|chiến tranh|cộng đồng|dân số|toàn cầu|phúc lợi|văn hóa)/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(k);
      newsDeck.items.push(makePackItem("zh", c, "Báo chí", classifyZhNewsTopic(c)));
    }
  }

  // Phase 3: Fill HSK 2 -> HSK 7-9 cleanly (prefer 1-2 char words for HSK 2-4, 2-4 char words for HSK 5-9)
  const hskOrder = [
    ["HSK 2", 2, (c) => c.word.length <= 2 && !c.explicitIdiom],
    ["HSK 3", 3, (c) => c.word.length <= 2 && !c.explicitIdiom],
    ["HSK 4", 4, (c) => c.word.length <= 2 && !c.explicitIdiom],
    ["HSK 5", 5, (c) => c.word.length <= 3 && !c.explicitIdiom],
    ["HSK 6", 6, (c) => c.word.length <= 4 && !c.explicitIdiom],
    ["HSK 7-9", 6, (c) => c.word.length <= 4],
  ];

  for (const [tag, tier, pred] of hskOrder) {
    const deck = byTag.get(tag);
    for (const c of candidates) {
      if (deck.items.length >= targets[tag]) break;
      if (!pred(c)) continue;
      const k = canonicalKey(c.word);
      if (globalSeen.has(k)) continue;
      globalSeen.add(k);
      deck.items.push(makePackItem("zh", c, tag, classifyTopicForTier(c, tier)));
    }
  }

  // Strict domain purity: ONLY top off general HSK 7-9 (never pollute Thương mại / Khoa học with off-topic words!)
  const hsk79Deck = byTag.get("HSK 7-9");
  for (const c of candidates) {
    if (hsk79Deck.items.length >= targets["HSK 7-9"]) break;
    const k = canonicalKey(c.word);
    if (globalSeen.has(k)) continue;
    globalSeen.add(k);
    hsk79Deck.items.push(makePackItem("zh", c, "HSK 7-9", classifyTopicForTier(c, 6)));
  }

  tagDecks(decks);

  // Verify zero duplicates
  const verifySeen = new Set();
  let dups = 0;
  for (const d of decks) {
    for (const it of d.items) {
      const k = canonicalKey(it.word);
      if (verifySeen.has(k)) dups++;
      verifySeen.add(k);
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(decks), "utf8");
  const sizeMb = (fs.statSync(filePath).size / (1024 * 1024)).toFixed(2);
  console.log(`  [ZH DONE] ${decks.length} decks | ${verifySeen.size} unique words | dups=${dups} | ${sizeMb} MB`);
  console.log(`    Breakdown: ${decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", ")}`);
}

expandEnglish();
if (!process.argv.includes("--en-only")) {
  expandChinese();
}
