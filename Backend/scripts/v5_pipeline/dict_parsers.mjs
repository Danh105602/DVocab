import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

export const DICT_DIR =
  process.env.DVOCAB_DICT_DIR ||
  "C:/Users/Asus Tuf Gaming/.gemini/antigravity/brain/cc8dd744-cb6f-41b5-bcf8-6ff4f643bfdf/scratch/dicts";

export function hasVietnamese(s) {
  return /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(s || "");
}

export function capitalize(s) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function cleanMeaningVi(raw, maxLen = 84) {
  if (!raw) return "";
  let s = raw
    .replace(/\{[^}]*\}/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/『[^』]*』/g, " ")
    .replace(/\(\([^)]*\)\)/g, " ")
    .replace(
      /\((?:Tech|Econ|Med|Bio|Chem|Phys|Math|Law|Mil|Bot|Zool|Arch|Mus|Lit|Ling|Geog|Geol|Astr|Elec|Mech|Comp|Fin|Com|Pol|Rel|Phil|nghĩa bóng|nghĩa đen|số nhiều|từ Mỹ|từ cổ|thông tục|viết tắt|thường|cũng|xem|như|thân mật|hài hước|mỉa mai|ít dùng|khẩu ngữ|văn học|kỹ thuật|y học|toán học|hóa học|sinh vật học|địa lý|luật|quân sự|thể thao|âm nhạc|kiến trúc|hàng hải|thương mại|tài chính|tôn giáo|triết học|ngôn ngữ học|từ hiếm|cũ|lóng|địa phương)[^)]*\)/gi,
      " "
    )
    .replace(/\bCL:[^;/.]*/gi, "")
    .replace(/\bLT:[^;/.]*/gi, "")
    .replace(/\([^)]*$/g, "")
    .replace(/^[^(]*\)/g, "")
    .replace(/\(\s*\)/g, "")
    .replace(/^[-•ㆍ*+:\s\d.)]+/, "")
    .replace(/\s+/g, " ")
    .trim();

  // Strip leading English dictionary glosses left in HanViet-Ko (e.g. "(a) criticism sự phê bình")
  s = s.replace(/^(?:\([a-z]+\)\s*)?(?:to\s+)?[a-z][a-z\s'-]{1,28}\s+(?=[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ])/i, "");
  s = s.replace(/^(?:a|an|the|to|be|in|of|for)\s+[a-z][a-z'-]{1,22}\s+(?=[a-zà-ỹđ])/i, "");

  const parts = [];
  const seen = new Set();
  for (const seg of s.split(/[;,]/)) {
    const cleanSeg = seg
      .replace(/\([^)]*$/g, "")
      .replace(/^[^(]*\)/g, "")
      .replace(/^[-•ㆍ*+:\s\d.]+/, "")
      .replace(/[.,;:\s]+$/, "")
      .trim();
    if (!cleanSeg || cleanSeg.length < 2 || cleanSeg.length > 56) continue;
    if (/^(xem|như|viết tắt|biến thể|dị thể|cũng viết|số nhiều của|quá khứ của|dạng|chuyên ngành)/i.test(cleanSeg))
      continue;
    if (!hasVietnamese(cleanSeg) && /^[a-z0-9\s'/-]+$/i.test(cleanSeg) && cleanSeg.split(" ").length >= 2)
      continue;
    const norm = cleanSeg.toLowerCase();
    if (seen.has(norm)) continue;
    seen.add(norm);
    parts.push(cleanSeg);
    if (parts.join("; ").length >= maxLen || parts.length >= 3) break;
  }

  const out = parts.join("; ").slice(0, maxLen).replace(/[;,\s]+$/, "").trim();
  return hasVietnamese(out) ? capitalize(out) : "";
}

/* ==================== PINYIN TONE CONVERTER (jia4 cha1 -> jià chā) ==================== */
const TONE_MAP = {
  a: ["ā", "á", "ǎ", "à", "a"],
  e: ["ē", "é", "ě", "è", "e"],
  i: ["ī", "í", "ǐ", "ì", "i"],
  o: ["ō", "ó", "ǒ", "ò", "o"],
  u: ["ū", "ú", "ǔ", "ù", "u"],
  ü: ["ǖ", "ǘ", "ǚ", "ǜ", "ü"],
};

export function numberPinyinToMarks(input) {
  if (!input) return "";
  return input
    .replace(/u:/g, "ü")
    .replace(/v/g, "ü")
    .split(/\s+/)
    .map((syl) => {
      const m = syl.match(/^([a-zA-ZüÜ]+)([1-5])$/);
      if (!m) return syl;
      const base = m[1].toLowerCase();
      const tone = Number(m[2]) - 1;
      if (tone === 4) return base;
      // Pinyin tone placement rule: a/e always takes tone; ou -> o; otherwise last vowel
      for (const v of ["a", "e"]) {
        if (base.includes(v)) return base.replace(v, TONE_MAP[v][tone]);
      }
      if (base.includes("ou")) return base.replace("o", TONE_MAP.o[tone]);
      for (let i = base.length - 1; i >= 0; i--) {
        const ch = base[i];
        if (TONE_MAP[ch]) return base.slice(0, i) + TONE_MAP[ch][tone] + base.slice(i + 1);
      }
      return base;
    })
    .join(" ");
}

/* ==================== KOREAN REVISED ROMANIZATION ==================== */
const KO_INI = ["g","kk","n","d","tt","r","m","b","pp","s","ss","","j","jj","ch","k","t","p","h"];
const KO_MED = ["a","ae","ya","yae","eo","e","yeo","ye","o","wa","wae","oe","yo","u","wo","we","wi","yu","eu","ui","i"];
const KO_FIN = ["","k","k","k","n","n","n","t","l","l","l","l","l","l","l","l","m","p","p","t","t","ng","t","t","k","t","p","t"];

export function romanizeKorean(hangul) {
  let out = [];
  for (const ch of hangul || "") {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const s = code - 0xac00;
      const ini = Math.floor(s / 588);
      const med = Math.floor((s % 588) / 28);
      const fin = s % 28;
      out.push(KO_INI[ini] + KO_MED[med] + KO_FIN[fin]);
    } else if (ch === " ") {
      out.push(" ");
    }
  }
  return out.join("-").replace(/- -/g, " ").replace(/^-|-$/g, "");
}

/* ==================== HAN-VIET CHAR MAP ==================== */
export function loadHanVietMap() {
  const map = new Map();
  const p = path.join(DICT_DIR, "hanviet.csv");
  if (!fs.existsSync(p)) return map;
  const lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
  for (const l of lines) {
    const parts = l.split(/[,|\t]/);
    if (parts.length >= 2 && parts[0].trim().length === 1) {
      const hv = parts[1].trim().split(/[;,/]/)[0].trim();
      if (hv) map.set(parts[0].trim(), hv.toUpperCase());
    }
  }
  return map;
}

export function toHanViet(hanzi, hvMap) {
  const out = [];
  for (const ch of hanzi || "") {
    const v = hvMap.get(ch);
    if (v) out.push(v);
  }
  return out.length === (hanzi || "").length ? out.join(" ") : null;
}

/* ==================== GERMAN IPA MAP ==================== */
export function loadGermanIpaMap() {
  const map = new Map();
  const p = path.join(DICT_DIR, "de_ipa.txt");
  if (!fs.existsSync(p)) return map;
  const lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
  for (const l of lines) {
    const tab = l.indexOf("\t");
    if (tab <= 0) continue;
    const w = l.slice(0, tab).trim();
    const ipaRaw = l.slice(tab + 1).trim().split(",")[0].trim();
    if (!w || !ipaRaw) continue;
    const key = w.toLowerCase();
    if (!map.has(key)) {
      map.set(key, ipaRaw.startsWith("/") ? ipaRaw : `/${ipaRaw}/`);
    }
  }
  return map;
}

/* ==================== 1. PARSE ANH-VIET STARDICT ==================== */
export function mineEnglishCandidates() {
  const idx = fs.readFileSync(path.join(DICT_DIR, "anhviet.idx"));
  const dict = zlib.gunzipSync(fs.readFileSync(path.join(DICT_DIR, "anhviet.dict.dz")));
  const candidates = [];
  let pos = 0;

  while (pos < idx.length) {
    const z = idx.indexOf(0, pos);
    if (z < 0 || z + 9 > idx.length) break;
    const rawWord = idx.subarray(pos, z).toString("utf8").trim();
    const off = idx.readUInt32BE(z + 1);
    const len = idx.readUInt32BE(z + 5);
    pos = z + 9;

    // Clean English single word or common 2-word phrasal/compound expression
    if (!/^[a-z][a-z -]{2,26}$/.test(rawWord)) continue;
    if (rawWord.includes("  ") || rawWord.endsWith("-")) continue;
    const wordParts = rawWord.split(" ");
    if (wordParts.length > 3) continue;

    const body = dict.subarray(off, off + len).toString("utf8");
    const isPhrasalCandidate =
      wordParts.length >= 2 &&
      /^(up|down|out|in|on|off|away|back|over|through|into|after|for|with|about|around|across|along|by|to)$/.test(
        wordParts[wordParts.length - 1]
      );
    const ipaM = body.match(/\/([^/\r\n]{2,40})\//);
    if (!ipaM && !isPhrasalCandidate) continue;
    const ipa = ipaM ? `/${ipaM[1].trim()}/` : "";

    const lines = body.split(/\r?\n/);
    let posTag = "";
    const senses = [];
    const examples = [];
    let score = 0;

    for (const line of lines) {
      const t = line.trim();
      if (!t) continue;
      if (t.startsWith("@Chuyên ngành")) break;
      if (t.startsWith("*")) {
        const low = t.toLowerCase();
        if (!posTag) {
          if (low.includes("động từ")) posTag = wordParts.length >= 2 ? "phrasal verb" : "verb";
          else if (low.includes("tính từ")) posTag = "adjective";
          else if (low.includes("trạng từ") || low.includes("phó từ")) posTag = "adverb";
          else if (low.includes("giới từ")) posTag = "preposition";
          else if (low.includes("liên từ")) posTag = "conjunction";
          else if (low.includes("danh từ")) posTag = "noun";
        }
        score += 2;
      } else if (t.startsWith("-")) {
        const txt = t.slice(1).trim();
        if (txt) {
          senses.push(txt);
          score += 1;
        }
      } else if (t.startsWith("=") && examples.length < 1) {
        const b = t.slice(1).trim();
        const plus = b.indexOf("+");
        if (plus > 3) {
          const enEx = b.slice(0, plus).replace(/\s+/g, " ").trim();
          const viEx = cleanMeaningVi(b.slice(plus + 1), 130);
          if (
            enEx.length >= 10 &&
            enEx.length <= 115 &&
            enEx.toLowerCase().includes(wordParts[0].toLowerCase()) &&
            viEx &&
            viEx.length >= 6
          ) {
            examples.push({
              sentence: capitalize(enEx) + (/[.!?]$/.test(enEx) ? "" : "."),
              reading: "",
              translationVi: capitalize(viEx) + (/[.!?]$/.test(viEx) ? "" : "."),
            });
            score += 8;
          }
        }
      }
    }

    const meaningVi = cleanMeaningVi(senses.slice(0, 4).join("; "), 84);
    if (!meaningVi || meaningVi.length < 3) continue;
    // Filter overly obscure chemical/taxonomy/archaic suffixes if no example
    if (examples.length === 0 && /(?:aceae|idae|ology|ism|ness|isation|ization)$/i.test(rawWord) && rawWord.length > 14)
      continue;

    const isPhrasal =
      wordParts.length >= 2 &&
      /^(up|down|out|in|on|off|away|back|over|through|into|after|for|with|about|around|across|along|by|to)$/.test(
        wordParts[wordParts.length - 1]
      );

    candidates.push({
      word: rawWord,
      phonetic: ipa,
      partOfSpeech: posTag || (isPhrasal ? "phrasal verb" : "noun"),
      meaningVi,
      meaningTarget: rawWord,
      examples,
      score: score + (rawWord.length <= 10 ? 3 : 0) + (wordParts.length === 1 ? 2 : 0),
      isPhrasal,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates;
}

/* ==================== 2. PARSE CVDICT (ZH-VI) ==================== */
export function mineChineseCandidates(hvMap) {
  const lines = fs.readFileSync(path.join(DICT_DIR, "cvdict.u8"), "utf8").split(/\r?\n/);
  const candidates = [];
  const seen = new Set();

  for (const line of lines) {
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+\/(.+)\/$/);
    if (!m) continue;
    const trad = m[1].trim();
    const simp = m[2].trim();
    if (!/^[\u4e00-\u9fff]{1,4}$/.test(simp)) continue;
    if (seen.has(simp)) continue;

    // Skip capitalized proper nouns in Pinyin (city names, people, dynasties)
    const rawPy = m[3].trim();
    if (/^[A-Z]/.test(rawPy)) continue;

    const rawSenses = m[4]
      .split("/")
      .map((x) => x.trim())
      .filter(
        (x) =>
          x &&
          hasVietnamese(x) &&
          !/\[[a-z]+\d\]/i.test(x) &&
          !/^(họ |tên |viết tắt|xem |cũng viết|dị thể|biến thể|thành phố |tỉnh |huyện |quận |xã |sông |núi |nhà |triều |đời |lượng từ|CL:)/i.test(
            x
          )
      );

    if (rawSenses.length === 0) continue;
    const meaningVi = cleanMeaningVi(rawSenses.slice(0, 3).join("; "), 82);
    if (!meaningVi || meaningVi.length < 3) continue;

    seen.add(simp);
    const py = numberPinyinToMarks(rawPy);
    const isIdiom = simp.length === 4 && (m[4].toLowerCase().includes("thành ngữ") || rawSenses.length >= 1);
    const explicitIdiom = simp.length === 4 && /thành ngữ/i.test(m[4]);

    let pos = "名词";
    if (
      !/^(học giả|học sinh|học viện|học bổng|học phí|học thuyết|học vị|học phần|nhà |người |sự |việc |cái |con |máy |bộ |khu |trung tâm)/i.test(
        meaningVi
      ) &&
      /^(làm |đi |ăn |uống |nói |xem |mua |bán |học tập|học hỏi|viết |đọc |chạy |mở |đóng |dùng |tạo |giữ |mang |gửi |nhận |thay |tăng |giảm |bảo vệ|chống |phát triển|xây dựng|sửa |tìm |chọn |giải quyết|trả lời|hỏi |nghe |hiểu |nghĩ |tin tưởng|biết |muốn |cần )/i.test(
        meaningVi
      )
    ) {
      pos = "动词";
    } else if (
      /^(rất |cực |vô cùng |thật |đẹp|xấu|tốt|nhanh|chậm|cao|thấp|lớn|nhỏ|mới|cũ|dễ|khó|rõ|mạnh|yếu|sâu|nông|rộng|hẹp|sạch|bẩn|nóng|lạnh|ấm|mát|ngọt|cay|chua|đắng|vui|buồn|giàu|nghèo|khỏe|thông minh|cẩn thận|nghiêm túc|tích cực|tiêu cực|quan trọng|cần thiết|hiện đại|truyền thống|tự nhiên|đặc biệt|phổ biến)/i.test(
        meaningVi
      )
    ) {
      pos = "形容词";
    } else if (explicitIdiom) {
      pos = "成语";
    }

    const score =
      (simp.length === 2 ? 10 : simp.length === 1 ? 8 : simp.length === 3 ? 5 : 4) +
      Math.min(rawSenses.length, 4) * 2 +
      (explicitIdiom ? 6 : 0);

    candidates.push({
      word: simp,
      secondaryScript: trad !== simp ? trad : null,
      phonetic: py,
      partOfSpeech: pos,
      meaningVi,
      meaningTarget: simp,
      hanVietOrRoot: toHanViet(simp, hvMap),
      examples: [],
      score,
      explicitIdiom,
      isIdiom,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates;
}

/* ==================== 3. PARSE HANVIET-KO STARDICT ==================== */
export function mineKoreanCandidates() {
  const idx = fs.readFileSync(path.join(DICT_DIR, "hanviet_ko.idx"));
  const dict = fs.readFileSync(path.join(DICT_DIR, "hanviet_ko.dict"));
  const candidates = [];
  let pos = 0;

  while (pos < idx.length) {
    const z = idx.indexOf(0, pos);
    if (z < 0 || z + 9 > idx.length) break;
    const rawWord = idx.subarray(pos, z).toString("utf8").trim();
    const off = idx.readUInt32BE(z + 1);
    const len = idx.readUInt32BE(z + 5);
    pos = z + 9;

    if (!/^[가-힣]{2,7}$/.test(rawWord)) continue;
    const body = dict.subarray(off, off + len).toString("utf8");
    const lines = body.split(/\r?\n/);

    const senses = [];
    const examples = [];
    let hanja = null;

    for (const line of lines) {
      const t = line.trim();
      if (!t) continue;
      if (!hanja) {
        const hm = t.match(/\[([\u4e00-\u9fff]{1,6})\]/);
        if (hm) hanja = hm[1];
      }
      if (t.includes("▷") && examples.length < 1) {
        const exBody = t.slice(t.indexOf("▷") + 1).trim();
        // Extract Korean sentence + Vietnamese part if present
        const m = exBody.match(/^([가-힣0-9\s,.?!'"~-]{6,70})\s+(.+)$/);
        if (m && m[1].includes(rawWord.slice(0, Math.min(2, rawWord.length)))) {
          const viEx = cleanMeaningVi(m[2], 110);
          if (viEx && viEx.length >= 6) {
            examples.push({
              sentence: m[1].trim(),
              reading: romanizeKorean(m[1].trim()),
              translationVi: viEx,
            });
          }
        }
      } else if (t.startsWith("-")) {
        const stripped = t
          .slice(1)
          .replace(/[가-힣]+/g, " ")
          .replace(/『[^』]*』/g, " ")
          .replace(/\[[^\]]*\]/g, " ")
          .replace(/\{[^}]*\}/g, " ")
          .replace(/<[^>]*>/g, " ")
          .trim();
        if (hasVietnamese(stripped) && stripped.length >= 3) {
          senses.push(stripped);
        }
      }
    }

    const meaningVi = cleanMeaningVi(senses.slice(0, 3).join("; "), 82);
    if (!meaningVi || meaningVi.length < 3) continue;

    let posTag = "명사 (danh từ)";
    if (rawWord.endsWith("하다") || rawWord.endsWith("되다") || rawWord.endsWith("다")) {
      posTag = /tính|đẹp|tốt|xấu|nhanh|chậm|cao|thấp|lớn|nhỏ|vui|buồn|nóng|lạnh|khó|dễ/i.test(meaningVi)
        ? "형용사 (tính từ)"
        : "동사 (động từ)";
    }

    const score =
      (rawWord.length <= 4 ? 8 : 4) +
      Math.min(senses.length, 4) * 2 +
      (examples.length > 0 ? 7 : 0) +
      (hanja ? 3 : 0);

    candidates.push({
      word: rawWord,
      secondaryScript: hanja,
      phonetic: romanizeKorean(rawWord),
      partOfSpeech: posTag,
      meaningVi,
      meaningTarget: rawWord,
      examples,
      score,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates;
}

/* ==================== 4. PARSE DUC-VIET STARDICT + DE_IPA ==================== */
const DE_SEP_PREFIXES = /^(ab|an|auf|aus|bei|ein|fern|fest|fort|her|hin|los|mit|nach|vor|weg|weiter|zu|zurück|zusammen)[a-zäöüß]{3,}en$/;

export function mineGermanCandidates(deIpaMap) {
  const idx = fs.readFileSync(path.join(DICT_DIR, "ducviet.idx"));
  const dict = fs.readFileSync(path.join(DICT_DIR, "ducviet.dict"));
  const candidates = [];
  let pos = 0;

  while (pos < idx.length) {
    const z = idx.indexOf(0, pos);
    if (z < 0 || z + 9 > idx.length) break;
    const rawWord = idx.subarray(pos, z).toString("utf8").trim();
    const off = idx.readUInt32BE(z + 1);
    const len = idx.readUInt32BE(z + 5);
    pos = z + 9;

    if (!/^[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß-]{2,24}$/.test(rawWord)) continue;
    const body = dict.subarray(off, off + len).toString("utf8");
    const lines = body.split(/\r?\n/);

    let article = "";
    const senses = [];

    for (const line of lines) {
      const t = line.trim();
      if (!t) continue;
      if (t.startsWith("@") && !article) {
        const am = t.match(/^@(der|die|das)\s+/i);
        if (am) article = am[1].toLowerCase();
      } else if (t.startsWith("-")) {
        const txt = t.slice(1).trim();
        if (txt) senses.push(txt);
      }
    }

    const meaningVi = cleanMeaningVi(senses.slice(0, 4).join("; "), 82);
    if (!meaningVi || meaningVi.length < 3) continue;

    const isUpper = /^[A-ZÄÖÜ]/.test(rawWord);
    const isVerb = !isUpper && /(?:en|ern|eln)$/.test(rawWord);
    const isSepVerb = isVerb && DE_SEP_PREFIXES.test(rawWord);
    const displayWord = isUpper && article ? `${article} ${rawWord}` : rawWord;
    const ipa = deIpaMap.get(rawWord.toLowerCase()) || "";

    let posTag = "Nomen";
    if (isSepVerb) posTag = "trennbares Verb";
    else if (isVerb) posTag = "Verb";
    else if (!isUpper) posTag = "Adjektiv";

    const score =
      (ipa ? 6 : 0) +
      (article ? 4 : 0) +
      (rawWord.length <= 12 ? 4 : 1) +
      Math.min(senses.length, 4) * 2;

    candidates.push({
      word: displayWord,
      bareKey: rawWord.toLowerCase(),
      phonetic: ipa,
      partOfSpeech: posTag,
      meaningVi,
      meaningTarget: rawWord,
      examples: [],
      score,
      isSepVerb,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates;
}
