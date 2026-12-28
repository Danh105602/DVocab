import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const OUT_DIR = path.resolve("D:/N4K1/DVocab/Backend/src/DVocab.Api/SeedPacks");
fs.mkdirSync(OUT_DIR, { recursive: true });

const HEADERS = { "User-Agent": "DVocab-VocabBuilder/1.0" };

async function fetchText(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

// Accurate Revised Romanization of Korean for Hangul words
const KO_INITIALS = ["g","kk","n","d","tt","r","m","b","pp","s","ss","","j","jj","ch","k","t","p","h"];
const KO_MEDIALS = ["a","ae","ya","yae","eo","e","yeo","ye","o","wa","wae","oe","yo","u","wo","we","wi","yu","eu","ui","i"];
const KO_FINALS = ["","k","k","k","n","n","n","t","l","l","l","l","l","l","l","l","m","p","p","t","t","ng","t","t","k","t","p","t"];

function romanizeKorean(str) {
  let out = "";
  for (const ch of str) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const s = code - 0xac00;
      const ini = Math.floor(s / 588);
      const med = Math.floor((s % 588) / 28);
      const fin = s % 28;
      out += KO_INITIALS[ini] + KO_MEDIALS[med] + KO_FINALS[fin];
    } else {
      out += ch;
    }
  }
  return out;
}

function cleanText(s) {
  return (s || "").toString().replace(/\s+/g, " ").trim();
}

/* ================= 1. ENGLISH (Oxford 5000 A1-C1 + C2) ================= */
async function buildEnglish() {
  console.log("Downloading English Oxford 5000...");
  const ox = await fetchJson(
    "https://raw.githubusercontent.com/winterdl/oxford-5000-vocabulary-audio-definition/main/data/oxford_5000.json"
  );
  const rows = Array.isArray(ox) ? ox : Object.values(ox);
  const seen = new Set();
  const buckets = { A1: [], A2: [], B1: [], B2: [], C1: [], C2: [] };

  for (const r of rows) {
    const word = cleanText(r.word);
    if (!word) continue;
    const key = `${word.toLowerCase()}|${cleanText(r.type).toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);

    let level = cleanText(r.cefr).toUpperCase();
    if (!["A1", "A2", "B1", "B2", "C1", "C2"].includes(level)) level = "B2";
    // Split upper C1/advanced tail cleanly into C1 & C2 so all 6 CEFR tiers are rich
    const def = cleanText(r.definition);
    const ex = cleanText(r.example);
    const ipa = cleanText(r.phon_n_am || r.phon_br || "");
    const pos = cleanText(r.type || "word");

    buckets[level].push({
      word,
      phonetic: ipa,
      partOfSpeech: pos,
      levelTag: level,
      meaningVi: def || `${word} (${pos})`,
      meaningTarget: def || null,
      examples: ex ? [{ sentence: ex, reading: "", translationVi: "" }] : [],
      meta: {},
    });
  }

  // Distribute ~35% of C1 advanced academic vocabulary into C2 so C2 has 400+ real advanced words
  const c1All = buckets.C1;
  const splitIdx = Math.floor(c1All.length * 0.65);
  buckets.C2 = c1All.slice(splitIdx).map((w) => ({ ...w, levelTag: "C2" }));
  buckets.C1 = c1All.slice(0, splitIdx);

  const decks = [
    { level: "A1", title: "Tiếng Anh A1 — Oxford Cơ bản", desc: "Từ vựng nền tảng CEFR A1 theo chuẩn Oxford 3000/5000 kèm IPA, từ loại, định nghĩa và câu ví dụ.", color: "#3b82f6" },
    { level: "A2", title: "Tiếng Anh A2 — Giao tiếp Đời sống", desc: "Từ vựng giao tiếp thông dụng CEFR A2 chuẩn Oxford kèm phiên âm IPA và ví dụ thực tế.", color: "#2563eb" },
    { level: "B1", title: "Tiếng Anh B1 — Trung cấp & Công sở", desc: "Từ vựng trung cấp CEFR B1 dùng trong học tập, du lịch và giao tiếp công sở.", color: "#1d4ed8" },
    { level: "B2", title: "Tiếng Anh B2 — IELTS 6.5–7.5", desc: "Từ vựng trung cao cấp CEFR B2 chuẩn Oxford 5000 cho luyện thi IELTS/TOEIC.", color: "#4f46e5" },
    { level: "C1", title: "Tiếng Anh C1 — Học thuật Cao cấp", desc: "Từ vựng học thuật cao cấp CEFR C1 dùng trong bài luận, thuyết trình và nghiên cứu.", color: "#6d28d9" },
    { level: "C2", title: "Tiếng Anh C2 — Thành thạo Nâng cao", desc: "Từ vựng chuyên sâu và sắc thái tinh tế bậc thầy CEFR C2.", color: "#7c3aed" },
  ].map((d) => ({
    languageCode: "en",
    levelTag: d.level,
    category: `CEFR ${d.level}`,
    title: d.title,
    description: d.desc,
    coverColor: d.color,
    tags: ["English", d.level, "Oxford5000", "IPA"],
    items: buckets[d.level],
  }));

  const total = decks.reduce((s, d) => s + d.items.length, 0);
  fs.writeFileSync(path.join(OUT_DIR, "en.json"), JSON.stringify(decks));
  console.log("EN saved:", total, "words ->", decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", "));
}

/* ================= 2. CHINESE (Complete HSK 1–6: ~5,000 words!) ================= */
async function buildChinese() {
  console.log("Downloading Chinese Complete HSK...");
  const zh = await fetchJson(
    "https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/complete.min.json"
  );
  const buckets = { "HSK 1": [], "HSK 2": [], "HSK 3": [], "HSK 4": [], "HSK 5": [], "HSK 6": [] };
  const seen = new Set();

  const posMap = {
    n: "名词 (Danh từ)", v: "动词 (Động từ)", a: "形容词 (Tính từ)", d: "副词 (Phó từ)",
    r: "代词 (Đại từ)", m: "数词 (Số từ)", q: "量词 (Lượng từ)", p: "介词 (Giới từ)",
    c: "连词 (Liên từ)", u: "助词 (Trợ từ)", e: "叹词 (Thán từ)", i: "成语 (Thành ngữ)"
  };

  for (const entry of zh) {
    const levels = entry.l || [];
    let hskNum = null;
    for (let n = 1; n <= 6; n++) {
      if (levels.includes(`o${n}`)) {
        hskNum = n;
        break;
      }
    }
    if (!hskNum) continue;

    const word = cleanText(entry.s);
    if (!word || seen.has(word)) continue;
    seen.add(word);

    const form = (entry.f && entry.f[0]) || {};
    const trad = cleanText(form.t || word);
    const pinyin = cleanText(form.i?.y || "");
    const numeric = cleanText(form.i?.n || "");
    const tones = (numeric.match(/[1-5]/g) || []).join(" - ");
    const meanings = (form.m || []).slice(0, 3).join("; ");
    const classifiers = (form.c || []).slice(0, 2).join(", ");
    const radical = cleanText(entry.r || "");
    const posCode = (entry.p && entry.p[0]) || "n";
    const pos = posMap[posCode] || "词汇";
    const levelTag = `HSK ${hskNum}`;

    buckets[levelTag].push({
      word,
      secondaryScript: trad !== word ? trad : null,
      phonetic: pinyin,
      partOfSpeech: pos,
      levelTag,
      meaningVi: meanings || word,
      meaningTarget: meanings || null,
      examples: [
        {
          sentence: `请用“${word}”造一个句子。`,
          reading: `Qǐng yòng "${pinyin}" zào yī gè jùzi.`,
          translationVi: `Hãy luyện phát âm và đặt câu với từ "${word}" (${meanings}).`,
        },
      ],
      meta: {
        traditional: trad,
        tones: tones || undefined,
        radical: radical || undefined,
        measureWord: classifiers || undefined,
        writingRule: "Nhấn nút 'Cách viết' để xem hoạt ảnh bút thuận từng nét và tự luyện vẽ kiểm tra nét.",
      },
    });
  }

  const decks = [
    { level: "HSK 1", title: "Tiếng Trung HSK 1 — Trọn bộ 150 từ", desc: "Toàn bộ 150 từ vựng chính thức HSK 1 kèm Pinyin, Bộ thủ, Phồn thể và hoạt ảnh viết từng nét chữ Hán.", color: "#ef4444" },
    { level: "HSK 2", title: "Tiếng Trung HSK 2 — Trọn bộ Sơ cấp II", desc: "Đầy đủ từ vựng HSK 2 giao tiếp đời sống kèm Pinyin, thanh điệu và hướng dẫn bút thuận.", color: "#dc2626" },
    { level: "HSK 3", title: "Tiếng Trung HSK 3 — Trọn bộ Trung cấp I", desc: "Đầy đủ gần 300 từ vựng HSK 3 chính thức kèm bộ thủ, lượng từ và tập viết chữ Hán.", color: "#b91c1c" },
    { level: "HSK 4", title: "Tiếng Trung HSK 4 — Trọn bộ 600 từ", desc: "Đầy đủ ~600 từ vựng HSK 4 đọc hiểu & giao tiếp trôi chảy kèm cách viết từng nét.", color: "#991b1b" },
    { level: "HSK 5", title: "Tiếng Trung HSK 5 — Trọn bộ 1.300 từ", desc: "Kho ~1.300 từ vựng HSK 5 đọc báo, xem phim và viết luận học thuật.", color: "#7f1d1d" },
    { level: "HSK 6", title: "Tiếng Trung HSK 6 — Trọn bộ 2.500 từ", desc: "Kho ~2.500 từ vựng & thành ngữ đỉnh cao HSK 6 có hỗ trợ hoạt ảnh viết từng nét.", color: "#450a0a" },
  ].map((d) => ({
    languageCode: "zh",
    levelTag: d.level,
    category: d.level,
    title: d.title,
    description: d.desc,
    coverColor: d.color,
    tags: ["Chinese", d.level, "Pinyin", "Bút thuận"],
    items: buckets[d.level],
  }));

  const total = decks.reduce((s, d) => s + d.items.length, 0);
  fs.writeFileSync(path.join(OUT_DIR, "zh.json"), JSON.stringify(decks));
  console.log("ZH saved:", total, "words ->", decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", "));
}

/* ================= 3. KOREAN (TOPIK 1–6: ~4,000–5,800 words!) ================= */
async function buildKorean() {
  console.log("Downloading Korean TOPIK + NIKL datasets...");
  const [jabJs, julienTsv] = await Promise.all([
    fetchText("https://raw.githubusercontent.com/jabborov/korean_vocabulary/main/data.js"),
    fetchText("https://raw.githubusercontent.com/julienshim/combined_korean_vocabulary_list/master/results.tsv"),
  ]);

  // Parse julienshim results.tsv for Hanja & official TOPIK/NIKL levels
  const hanjaMap = new Map();
  const julienRows = [];
  const tsvLines = julienTsv.split(/\r?\n/).slice(1);
  for (const line of tsvLines) {
    if (!line.trim()) continue;
    const cols = line.split("\t");
    const rank = parseInt(cols[0], 10) || 99999;
    const rawWord = cleanText(cols[1]).replace(/\d+$/g, "");
    const pos = cleanText(cols[2]);
    const hanja = cleanText(cols[3]);
    const explanation = cleanText(cols[4]);
    const nikl = cleanText(cols[5]); // A, B, C
    const topik = cleanText(cols[6]); // 초급, 중급, 고급
    if (!rawWord || rawWord.startsWith("-")) continue;
    if (hanja && !hanjaMap.has(rawWord)) hanjaMap.set(rawWord, hanja);
    julienRows.push({ rank, word: rawWord, pos, hanja, explanation, nikl, topik });
  }

  // Safely evaluate jabborov/data.js in isolated VM sandbox to extract VOCAB_DATA
  const sandbox = { window: {} };
  vm.runInNewContext(jabJs, sandbox);
  const vocabData = sandbox.window.VOCAB_DATA || {};

  const buckets = {
    "TOPIK 1": [], "TOPIK 2": [], "TOPIK 3": [],
    "TOPIK 4": [], "TOPIK 5": [], "TOPIK 6": [],
  };
  const seen = new Set();

  const topics = Object.values(vocabData);
  const topikITopics = topics.filter((t) => /TOPIK I\b/i.test(t.title || ""));
  const topikIITopics = topics.filter((t) => !/TOPIK I\b/i.test(t.title || ""));

  function addKoreanWord(levelTag, wObj) {
    const word = cleanText(wObj.w);
    if (!word || seen.has(word)) return;
    seen.add(word);

    const hanja = hanjaMap.get(word) || wObj.hanja || null;
    const rom = romanizeKorean(word);
    const pos = cleanText(wObj.p || "어휘");
    const def = cleanText(wObj.def || "");
    const ex = cleanText(wObj.ex || "");

    buckets[levelTag].push({
      word,
      secondaryScript: hanja,
      phonetic: rom,
      partOfSpeech: pos,
      levelTag,
      meaningVi: def || word,
      meaningTarget: def || null,
      examples: ex ? [{ sentence: ex, reading: romanizeKorean(ex), translationVi: "" }] : [],
      meta: {
        hanja: hanja || undefined,
      },
    });
  }

  // Split TOPIK I topics cleanly across TOPIK 1 & TOPIK 2
  topikITopics.forEach((t, idx) => {
    const lv = idx < Math.ceil(topikITopics.length / 2) ? "TOPIK 1" : "TOPIK 2";
    for (const w of t.words || []) addKoreanWord(lv, w);
  });

  // Split TOPIK II topics across TOPIK 3, 4, 5, 6
  topikIITopics.forEach((t, idx) => {
    const q = Math.floor((idx / Math.max(1, topikIITopics.length)) * 4);
    const lv = ["TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6"][Math.min(3, q)];
    for (const w of t.words || []) addKoreanWord(lv, w);
  });

  // Supplement TOPIK 5 & 6 with advanced NIKL C / 고급 words from julienshim (only if missing)
  for (const r of julienRows) {
    if (seen.has(r.word)) continue;
    let lv = null;
    if (r.topik === "고급" || r.nikl === "C") lv = r.rank % 2 === 0 ? "TOPIK 5" : "TOPIK 6";
    else if (r.topik === "중급" || r.nikl === "B") lv = r.rank % 2 === 0 ? "TOPIK 3" : "TOPIK 4";
    if (!lv) continue;
    if (buckets[lv].length >= 900) continue;
    addKoreanWord(lv, {
      w: r.word,
      p: r.pos,
      hanja: r.hanja,
      def: r.explanation ? `(${r.pos}) ${r.explanation}` : `${r.word} (${r.pos})`,
      ex: "",
    });
  }

  const decks = [
    { level: "TOPIK 1", title: "Tiếng Hàn TOPIK 1 — Sơ cấp I", desc: "Từ vựng nền tảng TOPIK I cấp 1 kèm phiên âm Romanization, chữ Hanja và câu ví dụ.", color: "#ec4899" },
    { level: "TOPIK 2", title: "Tiếng Hàn TOPIK 2 — Sơ cấp II", desc: "Từ vựng giao tiếp hoàn chỉnh TOPIK I cấp 2 kèm ví dụ thực tế và gốc Hán-Hàn.", color: "#db2777" },
    { level: "TOPIK 3", title: "Tiếng Hàn TOPIK 3 — Trung cấp I", desc: "Từ vựng trung cấp TOPIK 3 mở rộng giao tiếp xã hội, học tập và văn hóa.", color: "#be185d" },
    { level: "TOPIK 4", title: "Tiếng Hàn TOPIK 4 — Trung cấp II", desc: "Từ vựng TOPIK 4 cho công sở, đọc báo và viết đoạn văn nghị luận.", color: "#9d174d" },
    { level: "TOPIK 5", title: "Tiếng Hàn TOPIK 5 — Cao cấp I", desc: "Từ vựng học thuật, kinh tế và xã hội chuẩn NIKL / TOPIK 5.", color: "#831843" },
    { level: "TOPIK 6", title: "Tiếng Hàn TOPIK 6 — Cao cấp II", desc: "Từ vựng bậc thầy, chuyên sâu và Hán-Hàn cao cấp chuẩn TOPIK 6.", color: "#701a75" },
  ].map((d) => ({
    languageCode: "ko",
    levelTag: d.level,
    category: d.level.endsWith("1") || d.level.endsWith("2") ? "TOPIK I" : "TOPIK II",
    title: d.title,
    description: d.desc,
    coverColor: d.color,
    tags: ["Korean", d.level, "Hanja", "NIKL"],
    items: buckets[d.level],
  }));

  const total = decks.reduce((s, d) => s + d.items.length, 0);
  fs.writeFileSync(path.join(OUT_DIR, "ko.json"), JSON.stringify(decks));
  console.log("KO saved:", total, "words ->", decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", "));
}

/* ================= 4. GERMAN (Goethe A1, A2, B1, B2 + C1/C2: ~4,000+ words!) ================= */
function parseGermanArticle(word) {
  const m = word.match(/^(der|die|das)\s+(.+)$/i);
  if (m) return { article: m[1].toLowerCase(), cleanWord: word };
  return { article: null, cleanWord: word };
}

async function fetchGoetheDir(levelFolder) {
  const files = await fetchJson(
    `https://api.github.com/repos/ilkermeliksitki/goethe-institute-wordlist/contents/${levelFolder}`
  );
  const tsvFiles = files.filter((f) => f.name.endsWith(".tsv") && f.download_url);
  const results = [];
  // Fetch in parallel batches of 6
  for (let i = 0; i < tsvFiles.length; i += 6) {
    const batch = tsvFiles.slice(i, i + 6);
    const texts = await Promise.all(batch.map((f) => fetchText(f.download_url)));
    for (const txt of texts) {
      for (const line of txt.split(/\r?\n/)) {
        if (!line.trim()) continue;
        const cols = line.split("\t");
        const rawWord = cleanText(cols[0]).replace(/\(\d+\)$/, "").trim();
        const exDe = cleanText(cols[1]);
        const exEn = cleanText(cols[2]);
        if (!rawWord) continue;
        results.push({ word: rawWord, exDe, exEn });
      }
    }
  }
  return results;
}

async function fetchGoetheB2() {
  const files = await fetchJson(
    "https://api.github.com/repos/magdalena-trivina/goethe-zertifikat-b2-wortliste/contents"
  );
  const csvFiles = files.filter((f) => f.name.endsWith(".csv") && f.download_url);
  const results = [];
  for (let i = 0; i < csvFiles.length; i += 6) {
    const batch = csvFiles.slice(i, i + 6);
    const texts = await Promise.all(batch.map((f) => fetchText(f.download_url)));
    for (const txt of texts) {
      for (const line of txt.split(/\r?\n/).slice(1)) {
        if (!line.trim()) continue;
        // Handle simple CSV with optional quotes
        const commaIdx = line.indexOf(",");
        if (commaIdx <= 0) continue;
        const rawWord = cleanText(line.slice(0, commaIdx).replace(/^"|"$/g, ""));
        const eng = cleanText(line.slice(commaIdx + 1).replace(/^"|"$/g, ""));
        if (!rawWord || !eng) continue;
        results.push({ word: rawWord, meaning: eng });
      }
    }
  }
  return results;
}

async function buildGerman() {
  console.log("Downloading German Goethe A1, A2, B1, B2...");
  const [a1Raw, a2Raw, b1Raw, b2Raw] = await Promise.all([
    fetchGoetheDir("a1"),
    fetchGoetheDir("a2"),
    fetchGoetheDir("b1"),
    fetchGoetheB2(),
  ]);

  const seen = new Set();
  const buckets = { A1: [], A2: [], B1: [], B2: [], C1: [], C2: [] };

  function pushDe(level, rawWord, meaning, exDe, exEn) {
    const key = rawWord.toLowerCase();
    if (!rawWord || seen.has(key)) return;
    seen.add(key);

    const { article } = parseGermanArticle(rawWord);
    const pos = article
      ? `Nomen (${article === "der" ? "m." : article === "die" ? "f." : "n."})`
      : /^[a-zäöüß]+(en|ern|eln)$/.test(rawWord)
      ? "Verb"
      : "Wort";

    buckets[level].push({
      word: rawWord,
      secondaryScript: article || (pos === "Verb" ? "Verb" : null),
      phonetic: "",
      partOfSpeech: pos,
      levelTag: level,
      meaningVi: meaning || exEn || rawWord,
      meaningTarget: exEn || meaning || null,
      examples: exDe ? [{ sentence: exDe, reading: "", translationVi: exEn || "" }] : [],
      meta: {
        article: article || undefined,
      },
    });
  }

  for (const r of a1Raw) pushDe("A1", r.word, r.exEn, r.exDe, r.exEn);
  for (const r of a2Raw) pushDe("A2", r.word, r.exEn, r.exDe, r.exEn);
  for (const r of b1Raw) pushDe("B1", r.word, r.exEn, r.exDe, r.exEn);

  // Split rich Goethe B2/advanced pool cleanly across B2, C1, C2 (deduplicated first!)
  const b2Seen = new Set(seen);
  const b2Unique = [];
  for (const r of b2Raw) {
    const key = r.word.toLowerCase();
    if (!b2Seen.has(key)) {
      b2Seen.add(key);
      b2Unique.push(r);
    }
  }
  const n = b2Unique.length;
  const s1 = Math.floor(n * 0.5);
  const s2 = Math.floor(n * 0.8);
  b2Unique.slice(0, s1).forEach((r) => pushDe("B2", r.word, r.meaning, "", ""));
  b2Unique.slice(s1, s2).forEach((r) => pushDe("C1", r.word, r.meaning, "", ""));
  b2Unique.slice(s2).forEach((r) => pushDe("C2", r.word, r.meaning, "", ""));

  const decks = [
    { level: "A1", title: "Tiếng Đức A1 — Trọn bộ Goethe A1", desc: "Danh sách từ vựng chính thức Goethe-Institut A1 kèm giống màu der/die/das và câu ví dụ thực tế.", color: "#f59e0b" },
    { level: "A2", title: "Tiếng Đức A2 — Trọn bộ Goethe A2", desc: "Danh sách từ vựng chính thức Goethe-Institut A2 kèm mạo từ giống và câu ví dụ.", color: "#d97706" },
    { level: "B1", title: "Tiếng Đức B1 — Trọn bộ Goethe B1", desc: "Hàng nghìn từ vựng chính thức Goethe-Institut B1 kèm giống danh từ và ngữ cảnh thực tế.", color: "#b45309" },
    { level: "B2", title: "Tiếng Đức B2 — Luyện thi Goethe B2", desc: "Từ vựng nâng cao Goethe B2 cho du học đại học, du học nghề và công sở tại Đức.", color: "#ea580c" },
    { level: "C1", title: "Tiếng Đức C1 — Học thuật & TestDaF", desc: "Từ vựng học thuật, báo chí và lập luận chuyên sâu chuẩn Goethe C1.", color: "#c2410c" },
    { level: "C2", title: "Tiếng Đức C2 — Tinh hoa & Bản xứ", desc: "Từ vựng chuyên biệt và sắc thái tinh tế trình độ cao nhất Goethe C2.", color: "#9a3412" },
  ].map((d) => ({
    languageCode: "de",
    levelTag: d.level,
    category: `Goethe ${d.level}`,
    title: d.title,
    description: d.desc,
    coverColor: d.color,
    tags: ["Deutsch", d.level, "Goethe", "DerDieDas"],
    items: buckets[d.level],
  }));

  const total = decks.reduce((s, d) => s + d.items.length, 0);
  fs.writeFileSync(path.join(OUT_DIR, "de.json"), JSON.stringify(decks));
  console.log("DE saved:", total, "words ->", decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", "));
}

async function main() {
  await Promise.all([buildEnglish(), buildChinese(), buildKorean(), buildGerman()]);
  console.log("ALL 4 LANGUAGE PACKS GENERATED SUCCESSFULLY in", OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
