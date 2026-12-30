import fs from "node:fs";
import path from "node:path";
import {
  cleanMeaningVi,
  loadGermanIpaMap,
  loadHanVietMap,
  mineChineseCandidates,
  mineEnglishCandidates,
  mineGermanCandidates,
  mineKoreanCandidates,
} from "./v5_pipeline/dict_parsers.mjs";
import {
  classifyIeltsTopic,
  classifyToeicTopic,
  classifyTopicForTier,
} from "./v5_pipeline/topic_classifier.mjs";
import { buildWordMatchedExample } from "./v5_pipeline/example_builder.mjs";

const PACK_DIR = "D:/N4K1/DVocab/Backend/src/DVocab.Api/SeedPacks";

function canonicalKey(lang, word) {
  const w = (word || "").trim();
  if (lang === "de") {
    return w
      .replace(/^(der|die|das)\s+/i, "")
      .replace(/,\s*-[a-zäöüß,\s]+$/i, "")
      .replace(/\s*\(pl\.\)$/i, "")
      .trim()
      .toLowerCase();
  }
  return w.toLowerCase();
}

function resolveTier(levelTag) {
  const t = (levelTag || "").toUpperCase();
  if (t.includes("A1") || t.includes("HSK 1") || t.includes("TOPIK 1")) return 1;
  if (t.includes("A2") || t.includes("HSK 2") || t.includes("TOPIK 2")) return 2;
  if (t.includes("B1") || t.includes("HSK 3") || t.includes("TOPIK 3")) return 3;
  if (t.includes("B2") || t.includes("HSK 4") || t.includes("TOPIK 4")) return 4;
  if (t.includes("C1") || t.includes("HSK 5") || t.includes("TOPIK 5")) return 5;
  return 6;
}

function isSpecialDeck(levelTag) {
  return [
    "IELTS Core",
    "IELTS Colloc",
    "TOEIC",
    "Giao tiếp",
    "Phrasal",
    "Lượng từ",
    "Thành ngữ",
    "K-Drama",
    "Động từ tách",
  ].includes(levelTag);
}

function makePackItem(lang, cand, levelTag, topicId) {
  const base = {
    word: cand.word,
    secondaryScript: cand.secondaryScript ?? null,
    phonetic: cand.phonetic || "",
    partOfSpeech: cand.partOfSpeech || "",
    levelTag,
    meaningVi: cand.meaningVi,
    meaningTarget: cand.meaningTarget || cand.word,
    hanVietOrRoot: cand.hanVietOrRoot ?? null,
    mnemonic: null,
    examples:
      cand.examples && cand.examples.length > 0
        ? cand.examples
        : [buildWordMatchedExample(lang, cand)],
    meta: { topicId },
  };
  return base;
}

// Strict global deduplication pass over existing decks (keeps first occurrence in lowest level/special deck)
function loadAndGlobalDedupe(lang) {
  const filePath = path.join(PACK_DIR, `${lang}.json`);
  const decks = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const globalSeen = new Set();
  let removedDupes = 0;

  for (const deck of decks) {
    const cleanItems = [];
    const special = isSpecialDeck(deck.levelTag);
    const tier = resolveTier(deck.levelTag);

    for (const it of deck.items || []) {
      const key = canonicalKey(lang, it.word);
      if (!key || globalSeen.has(key)) {
        removedDupes++;
        continue;
      }
      globalSeen.add(key);

      // Clean any legacy dirty markers in meaningVi + re-verify IELTS/ZH POS/topicId
      let meaningVi = (it.meaningVi || "").replace(/\{[^}]*\}/g, " ").replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
      if (/^(Wort|Verb|Nomen|Adj|Từ vựng):/i.test(meaningVi)) {
        meaningVi = meaningVi.replace(/^(Wort|Verb|Nomen|Adj|Từ vựng):\s*/i, "").trim();
      }
      if (!meaningVi || meaningVi.length < 2) {
        removedDupes++;
        continue;
      }

      let pos = it.partOfSpeech || "";
      if (lang === "zh" && pos === "动词" && /^(học giả|học sinh|học viện|học bổng|học phí|học thuyết|nhà |người |sự |việc )/i.test(meaningVi)) {
        pos = "名词";
      }

      // Ensure topicId is set and clean
      const meta = { ...(it.meta || {}) };
      if (deck.levelTag === "IELTS Core" && !["ielts-env", "ielts-edu", "ielts-tech", "ielts-soc", "ielts-econ"].includes(meta.topicId)) {
        meta.topicId = classifyIeltsTopic({ word: it.word, meaningVi });
      } else if (!special && (!meta.topicId || (lang === "zh" && pos === "名词" && meta.topicId === "verbs"))) {
        meta.topicId = classifyTopicForTier({ ...it, partOfSpeech: pos, meaningVi }, tier);
      }

      const cleanedItem = { ...it, partOfSpeech: pos, meaningVi, meta };
      if (lang === "zh" && pos === "名词" && cleanedItem.examples?.[0]?.sentence?.includes("经常" + it.word)) {
        cleanedItem.examples = [buildWordMatchedExample("zh", cleanedItem)];
      }
      cleanItems.push(cleanedItem);
    }
    deck.items = cleanItems;
  }

  return { filePath, decks, globalSeen, removedDupes };
}

/* ==================== 1. TRAIN ENGLISH -> 13,000+ UNIQUE WORDS ==================== */
function trainEnglish() {
  console.log("\n[1/4] Mining & training English (EN)...");
  const { filePath, decks, globalSeen, removedDupes } = loadAndGlobalDedupe("en");
  const candidates = mineEnglishCandidates();
  console.log(`  Existing unique: ${globalSeen.size} (removed ${removedDupes} cross-deck dupes) | Candidates: ${candidates.length}`);

  const byTag = new Map(decks.map((d) => [d.levelTag, d]));
  const targets = {
    A2: 1200,
    B1: 1650,
    B2: 2300,
    C1: 2350,
    C2: 2200,
    "IELTS Core": 1100,
    TOEIC: 1100,
    Phrasal: 450,
  };

  // Phase A: Fill Phrasal Verbs first from real phrasal candidates
  const phrasalDeck = byTag.get("Phrasal");
  for (const c of candidates) {
    if (phrasalDeck.items.length >= targets.Phrasal) break;
    if (!c.isPhrasal) continue;
    const key = canonicalKey("en", c.word);
    if (globalSeen.has(key)) continue;
    globalSeen.add(key);
    const tid = /business|work|report|plan|research|manage|office|company|study/i.test(c.meaningVi)
      ? "pv-work"
      : "pv-daily";
    phrasalDeck.items.push(makePackItem("en", c, "Phrasal", tid));
  }

  // Phase B: Fill TOEIC & IELTS Core with strong domain-matched single words
  const toeicDeck = byTag.get("TOEIC");
  const ieltsDeck = byTag.get("IELTS Core");

  for (const c of candidates) {
    if (c.word.includes(" ")) continue;
    const key = canonicalKey("en", c.word);
    if (globalSeen.has(key)) continue;

    if (
      toeicDeck.items.length < targets.TOEIC &&
      /(kinh doanh|thương mại|hợp đồng|tài chính|kế toán|ngân hàng|doanh nghiệp|công ty|nhân sự|tuyển dụng|hóa đơn|lợi nhuận|thuế|vận chuyển|kho hàng|tiếp thị|khách hàng|văn phòng|quản lý|giám đốc|bán lẻ|thị trường|bảo hiểm|đầu tư|sản xuất|xuất khẩu|nhập khẩu|dịch vụ|thanh toán|ngân sách|lương|cổ phiếu|công nghiệp|giao dịch|đại lý|chi nhánh|hội nghị|đơn hàng|báo cáo|chứng khoán|tín dụng)/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(key);
      toeicDeck.items.push(makePackItem("en", c, "TOEIC", classifyToeicTopic(c)));
      continue;
    }

    if (
      ieltsDeck.items.length < targets["IELTS Core"] &&
      c.word.length >= 6 &&
      /(môi trường|khí hậu|sinh thái|giáo dục|nghiên cứu|học thuật|công nghệ|khoa học|xã hội|chính phủ|pháp luật|dân số|y tế|tâm lý|kinh tế|chính sách|bền vững|đô thị|toàn cầu|phát triển|truyền thông|năng lượng|ô nhiễm|phân tích|chứng minh|nguyên nhân|hậu quả|ảnh hưởng|văn hóa|lịch sử|kiến trúc|chính trị|quốc tế|cộng đồng|nghệ thuật|tài nguyên|dinh dưỡng|bệnh|nhân loại|tiến bộ|hiện đại|truyền thống|tư duy|luận|giả thuyết|hệ thống|cải cách)/i.test(
        c.meaningVi
      )
    ) {
      globalSeen.add(key);
      ieltsDeck.items.push(makePackItem("en", c, "IELTS Core", classifyIeltsTopic(c)));
    }
  }

  // Phase C: Fill CEFR A2 -> B1 -> B2 -> C1 -> C2 cleanly by word richness & length
  const cefrOrder = [
    ["A2", 2, (c) => c.word.length <= 8 && !c.word.includes(" ")],
    ["B1", 3, (c) => c.word.length <= 10 && !c.word.includes(" ")],
    ["B2", 4, (c) => c.word.length <= 12 && !c.word.includes(" ")],
    ["C1", 5, (c) => !c.word.includes(" ")],
    ["C2", 6, (c) => !c.word.includes(" ")],
  ];

  for (const [tag, tier, pred] of cefrOrder) {
    const deck = byTag.get(tag);
    for (const c of candidates) {
      if (deck.items.length >= targets[tag]) break;
      if (!pred(c)) continue;
      const key = canonicalKey("en", c.word);
      if (globalSeen.has(key)) continue;
      globalSeen.add(key);
      const tid = classifyTopicForTier(c, tier);
      deck.items.push(makePackItem("en", c, tag, tid));
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(decks), "utf8");
  const total = decks.reduce((s, d) => s + d.items.length, 0);
  console.log(`  [EN DONE] ${decks.length} decks -> ${total} unique words (${decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", ")})`);
}

/* ==================== 2. TRAIN CHINESE -> 12,500+ UNIQUE WORDS (WITH HSK 7-9!) ==================== */
function trainChinese() {
  console.log("\n[2/4] Mining & training Chinese (ZH)...");
  const hvMap = loadHanVietMap();
  const { filePath, decks, globalSeen, removedDupes } = loadAndGlobalDedupe("zh");
  const candidates = mineChineseCandidates(hvMap);
  console.log(`  Existing unique: ${globalSeen.size} (removed ${removedDupes} cross-deck dupes) | Candidates: ${candidates.length}`);

  // Add HSK 7-9 (3.0) deck just like GVocab if not yet present!
  let hsk79 = decks.find((d) => d.levelTag === "HSK 7-9");
  if (!hsk79) {
    hsk79 = {
      languageCode: "zh",
      levelTag: "HSK 7-9",
      category: "Luyện thi HSK 3.0",
      title: "Tiếng Trung HSK 7–9 (3.0) — Cao cấp & Chuyên sâu",
      description: "Kho từ vựng nâng cao chuẩn HSK 3.0 bậc 7–9 dùng trong học thuật, kinh tế, báo chí và dịch thuật.",
      coverColor: "#b91c1c",
      tags: ["HSK 7-9", "HSK 3.0", "Advanced"],
      items: [],
    };
    const hsk6Idx = decks.findIndex((d) => d.levelTag === "HSK 6");
    decks.splice(hsk6Idx >= 0 ? hsk6Idx + 1 : 6, 0, hsk79);
  }

  const byTag = new Map(decks.map((d) => [d.levelTag, d]));
  const targets = {
    "HSK 2": 320,
    "HSK 3": 620,
    "HSK 4": 1200,
    "HSK 5": 1900,
    "HSK 6": 2700,
    "HSK 7-9": 5200,
    "Thành ngữ": 450,
  };

  // Phase 0: Restore full 30+ Chinese classifiers in "Lượng từ" using unique "一 + 量词" teaching form (zero overlap with HSK 1-6!)
  const clDeck = byTag.get("Lượng từ");
  const extraClassifiers = [
    ["一个", "yí gè", "Một cái / một người (lượng từ thông dụng nhất)", "我有两个很好的中国朋友。", "Wǒ yǒu liǎng gè hěn hǎo de Zhōngguó péngyou.", "Tôi có hai người bạn Trung Quốc rất tốt.", "zh-cl-common", "NHẤT CÁ"],
    ["一位", "yí wèi", "Một vị (dùng cho người với sắc thái kính trọng)", "这位是我们的汉语老师。", "Zhè wèi shì wǒmen de Hànyǔ lǎoshī.", "Vị này là giáo viên tiếng Trung của chúng tôi.", "zh-cl-common", "NHẤT VỊ"],
    ["一本", "yì běn", "Một quyển / cuốn (sách, vở, từ điển)", "我刚买了一本中文小说。", "Wǒ gāng mǎi le yì běn Zhōngwén xiǎoshuō.", "Tôi vừa mua một cuốn tiểu thuyết tiếng Trung.", "zh-cl-common", "NHẤT BẢN"],
    ["一张", "yì zhāng", "Một tờ / tấm / chiếc (giấy, bàn, vé, ảnh)", "请给我一张去上海的火车票。", "Qǐng gěi wǒ yì zhāng qù Shànghǎi de huǒchēpiào.", "Làm ơn cho tôi một tấm vé tàu đi Thượng Hải.", "zh-cl-common", "NHẤT TRƯƠNG"],
    ["一把", "yì bǎ", "Một chiếc có tay cầm (ghế, ô, dao, chìa khóa)", "下雨了，别忘了带一把伞。", "Xiàyǔ le, bié wàng le dài yì bǎ sǎn.", "Trời mưa rồi, đừng quên mang một chiếc ô.", "zh-cl-common", "NHẤT BẢ"],
    ["一件", "yí jiàn", "Một chiếc áo / một sự việc / một kiện hành lý", "这件白色衬衫非常适合你。", "Zhè jiàn báisè chènshān fēicháng shìhé nǐ.", "Chiếc áo sơ mi trắng này rất hợp với bạn.", "zh-cl-common", "NHẤT KIỆN"],
    ["一条", "yì tiáo", "Một con đường / dòng sông / chiếc quần / con cá", "这条街上有许多特色小吃店。", "Zhè tiáo jiē shàng yǒu xǔduō tèsè xiǎochīdiàn.", "Trên con phố này có nhiều quán ăn vặt đặc sản.", "zh-cl-common", "NHẤT ĐIỀU"],
    ["一支", "yì zhī", "Một cây bút / một đội ngũ / một ca khúc", "能借我一支黑色圆珠笔吗？", "Néng jiè wǒ yì zhī hēisè yuánzhūbǐ ma?", "Có thể cho tôi mượn một cây bút bi đen không?", "zh-cl-common", "NHẤT CHI"],
    ["一台", "yì tái", "Một chiếc máy (máy tính, TV, thiết bị)", "办公室新买了一台笔记本电脑。", "Bàngōngshì xīn mǎi le yì tái bǐjìběn diànnǎo.", "Văn phòng vừa mua mới một chiếc máy tính xách tay.", "zh-cl-common", "NHẤT ĐÀI"],
    ["一封", "yì fēng", "Một bức thư / một email", "我早上给你发了一封电子邮件。", "Wǒ zǎoshang gěi nǐ fā le yì fēng diànzǐ yóujiàn.", "Sáng nay tôi đã gửi cho bạn một bức email.", "zh-cl-common", "NHẤT PHONG"],
    ["一杯", "yì bēi", "Một ly / cốc / tách (trà, cà phê, nước)", "我要一杯热拿铁，少糖。", "Wǒ yào yì bēi rè nátiě, shǎo táng.", "Tôi muốn một ly latte nóng, ít đường.", "zh-cl-food", "NHẤT BÔI"],
    ["一碗", "yì wǎn", "Một bát / tô (cơm, mì, canh)", "天冷的时候吃一碗热牛肉面真舒服。", "Tiān lěng de shíhou chī yì wǎn rè niúròumiàn zhēn shūfu.", "Trời lạnh ăn một tô mì bò nóng thật dễ chịu.", "zh-cl-food", "NHẤT OẢN"],
    ["一瓶", "yì píng", "Một chai / lọ / bình", "请帮我拿一瓶矿泉水。", "Qǐng bāng wǒ ná yì píng kuàngquánshuǐ.", "Làm ơn lấy giúp tôi một chai nước khoáng.", "zh-cl-food", "NHẤT BÌNH"],
    ["一盘", "yì pán", "Một đĩa (thức ăn, trái cây)", "我们点了一盘炒青菜和一盘饺子。", "Wǒmen diǎn le yì pán chǎo qīngcài hé yì pán jiǎozi.", "Chúng tôi gọi một đĩa rau xào và một đĩa sủi cảo.", "zh-cl-food", "NHẤT BÀN"],
    ["一块", "yí kuài", "Một miếng / cục (bánh, thịt, xà phòng)", "桌子上还剩一块巧克力蛋糕。", "Zhuōzi shàng hái shèng yí kuài qiǎokèlì dàngāo.", "Trên bàn vẫn còn một miếng bánh sô-cô-la.", "zh-cl-food", "NHẤT KHỐI"],
    ["一顿", "yí dùn", "Một bữa ăn", "周末我们一起去吃一顿火锅吧。", "Zhōumò wǒmen yìqǐ qù chī yí dùn huǒguō ba.", "Cuối tuần chúng ta cùng đi ăn một bữa lẩu nhé.", "zh-cl-food", "NHẤT ĐỐN"],
    ["一颗", "yì kē", "Một hạt / viên / ngôi sao", "夜空中有一颗特别亮的星星。", "Yèkōng zhōng yǒu yì kē tèbié liàng de xīngxing.", "Trên bầu trời đêm có một ngôi sao đặc biệt sáng.", "zh-cl-food", "NHẤT KHỎA"],
    ["一份", "yí fèn", "Một phần / suất ăn / bản tài liệu", "老板，来一份蛋炒饭。", "Lǎobǎn, lái yí fèn dànchǎofàn.", "Ông chủ ơi, cho một suất cơm chiên trứng.", "zh-cl-food", "NHẤT PHẦN"],
    ["一只", "yì zhī", "Một con (động vật nhỏ: mèo, chim)", "她家里养了一只非常可爱的橘猫。", "Tā jiālǐ yǎng le yì zhī fēicháng kě'ài de júmāo.", "Nhà cô ấy nuôi một chú mèo mướp rất dễ thương.", "zh-cl-nature", "NHẤT CHÍCH"],
    ["一辆", "yí liàng", "Một chiếc xe (ô tô, xe đạp, xe buýt)", "楼下停着一辆红色的电动车。", "Lóuxià tíng zhe yí liàng hóngsè de diàndòngchē.", "Dưới lầu đang đỗ một chiếc xe điện màu đỏ.", "zh-cl-nature", "NHẤT LƯỢNG"],
    ["一架", "yí jià", "Một chiếc máy bay / đàn piano", "一架客机刚刚从跑道起飞。", "Yí jià kèjī gānggāng cóng pǎodào qǐfēi.", "Một chiếc máy bay chở khách vừa cất cánh khỏi đường băng.", "zh-cl-nature", "NHẤT GIÁ"],
    ["一棵", "yì kē", "Một cái cây (thực vật, cây cối)", "校园门口种着一棵高大的银杏树。", "Xiàoyuán ménkǒu zhòng zhe yì kē gāodà de yínxìngshù.", "Cổng trường trồng một cây bạch quả cao lớn.", "zh-cl-nature", "NHẤT KHỎA"],
    ["一朵", "yì duǒ", "Một bông hoa / một đám mây", "他送给妈妈一朵漂亮的康乃馨。", "Tā sòng gěi māma yì duǒ piàoliang de kāngnǎixīn.", "Anh ấy tặng mẹ một bông hoa cẩm chướng xinh đẹp.", "zh-cl-nature", "NHẤT ĐÓA"],
    ["一座", "yí zuò", "Một ngọn núi / cây cầu / tòa kiến trúc lớn", "这座城市有一座历史悠久的古桥。", "Zhè zuò chéngshì yǒu yí zuò lìshǐ yōujiǔ de gǔqiáo.", "Thành phố này có một cây cầu cổ lâu đời.", "zh-cl-nature", "NHẤT TỌA"],
    ["一次", "yí cì", "Một lần (số lần thực hiện hành động)", "这是我第一次来北京旅游。", "Zhè shì wǒ dì yí cì lái Běijīng lǚyóu.", "Đây là lần đầu tiên tôi đến Bắc Kinh du lịch.", "zh-cl-events", "NHẤT THỨ"],
    ["一遍", "yí biàn", "Một lượt (từ đầu đến cuối)", "这篇课文我反复读了一遍又一遍。", "Zhè piān kèwén wǒ fǎnfù dú le yí biàn yòu yí biàn.", "Bài khóa này tôi đã đọc đi đọc lại hết lượt này đến lượt khác.", "zh-cl-events", "NHẤT BIẾN"],
    ["一场", "yì chǎng", "Một trận (mưa, thi đấu, phim, buổi diễn)", "昨晚下了一场很大的春雨。", "Zuówǎn xià le yì chǎng hěn dà de chūnyǔ.", "Tối qua đã rơi một trận mưa xuân rất lớn.", "zh-cl-events", "NHẤT TRƯỜNG"],
    ["一双", "yì shuāng", "Một đôi (giày, tất, đũa, tay, mắt)", "我需要买一双舒服的跑步鞋。", "Wǒ xūyào mǎi yì shuāng shūfu de pǎobùxié.", "Tôi cần mua một đôi giày chạy bộ êm ái.", "zh-cl-events", "NHẤT SONG"],
    ["一套", "yí tào", "Một bộ (sách, quần áo, căn hộ, phần mềm)", "这套汉语教材配有完整的录音。", "Zhè tào Hànyǔ jiàocái pèiyǒu wánzhěng de lùyīn.", "Bộ giáo trình tiếng Trung này kèm theo đầy đủ file nghe.", "zh-cl-events", "NHẤT SÁO"],
    ["一篇", "yì piān", "Một bài (văn, báo, luận văn)", "她写了一篇关于环保的短文。", "Tā xiě le yì piān guānyú huánbǎo de duǎnwén.", "Cô ấy đã viết một bài văn ngắn về bảo vệ môi trường.", "zh-cl-events", "NHẤT THIÊN"],
  ];
  for (const [w, py, vi, ex, exR, exV, tid, hv] of extraClassifiers) {
    const key = canonicalKey("zh", w);
    if (globalSeen.has(key)) continue;
    globalSeen.add(key);
    clDeck.items.push({
      word: w,
      secondaryScript: null,
      phonetic: py,
      partOfSpeech: "量词 (lượng từ)",
      levelTag: "Lượng từ",
      meaningVi: vi,
      meaningTarget: w,
      hanVietOrRoot: hv,
      mnemonic: null,
      examples: [{ sentence: ex, reading: exR, translationVi: exV }],
      meta: { topicId: tid },
    });
  }

  // Phase A: Enrich Thành ngữ (成语) with real 4-character idioms
  const idiomDeck = byTag.get("Thành ngữ");
  for (const c of candidates) {
    if (idiomDeck.items.length >= targets["Thành ngữ"]) break;
    if (!c.explicitIdiom) continue;
    const key = canonicalKey("zh", c.word);
    if (globalSeen.has(key)) continue;
    globalSeen.add(key);
    const tid = /học|nỗ lực|kiên trì|siêng|cần cù|rèn luyện|thành công|tiến bộ/i.test(c.meaningVi)
      ? "zh-id-effort"
      : "zh-id-life";
    idiomDeck.items.push(makePackItem("zh", { ...c, partOfSpeech: "成语" }, "Thành ngữ", tid));
  }

  // Phase B: Fill HSK 2 -> HSK 7-9 cleanly (prefer 1-2 char words for lower HSK, 2-4 char words for higher)
  const hskOrder = [
    ["HSK 2", 2, (c) => c.word.length <= 2],
    ["HSK 3", 3, (c) => c.word.length <= 2],
    ["HSK 4", 4, (c) => c.word.length <= 2],
    ["HSK 5", 5, (c) => c.word.length <= 3],
    ["HSK 6", 6, (c) => c.word.length <= 3],
    ["HSK 7-9", 6, (c) => c.word.length <= 4],
  ];

  for (const [tag, tier, pred] of hskOrder) {
    const deck = byTag.get(tag);
    for (const c of candidates) {
      if (deck.items.length >= targets[tag]) break;
      if (!pred(c)) continue;
      const key = canonicalKey("zh", c.word);
      if (globalSeen.has(key)) continue;
      globalSeen.add(key);
      const tid = classifyTopicForTier(c, tier);
      deck.items.push(makePackItem("zh", c, tag, tid));
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(decks), "utf8");
  const total = decks.reduce((s, d) => s + d.items.length, 0);
  console.log(`  [ZH DONE] ${decks.length} decks -> ${total} unique words (${decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", ")})`);
}

/* ==================== 3. TRAIN KOREAN -> 12,500+ UNIQUE WORDS ==================== */
function trainKorean() {
  console.log("\n[3/4] Mining & training Korean (KO)...");
  const { filePath, decks, globalSeen, removedDupes } = loadAndGlobalDedupe("ko");
  const candidates = mineKoreanCandidates();
  console.log(`  Existing unique: ${globalSeen.size} (removed ${removedDupes} cross-deck dupes) | Candidates: ${candidates.length}`);

  const byTag = new Map(decks.map((d) => [d.levelTag, d]));
  const targets = {
    "TOPIK 2": 1200,
    "TOPIK 3": 1900,
    "TOPIK 4": 2400,
    "TOPIK 5": 2900,
    "TOPIK 6": 3200,
  };

  const topikOrder = [
    ["TOPIK 2", 2, (c) => c.word.length <= 3],
    ["TOPIK 3", 3, (c) => c.word.length <= 4],
    ["TOPIK 4", 4, (c) => c.word.length <= 4],
    ["TOPIK 5", 5, (c) => c.word.length <= 5],
    ["TOPIK 6", 6, (c) => c.word.length <= 7],
  ];

  for (const [tag, tier, pred] of topikOrder) {
    const deck = byTag.get(tag);
    for (const c of candidates) {
      if (deck.items.length >= targets[tag]) break;
      if (!pred(c)) continue;
      const key = canonicalKey("ko", c.word);
      if (globalSeen.has(key)) continue;
      globalSeen.add(key);
      const tid = classifyTopicForTier(c, tier);
      deck.items.push(makePackItem("ko", c, tag, tid));
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(decks), "utf8");
  const total = decks.reduce((s, d) => s + d.items.length, 0);
  console.log(`  [KO DONE] ${decks.length} decks -> ${total} unique words (${decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", ")})`);
}

/* ==================== 4. TRAIN GERMAN -> 12,500+ UNIQUE WORDS ==================== */
function trainGerman() {
  console.log("\n[4/4] Mining & training German (DE)...");
  const deIpaMap = loadGermanIpaMap();
  console.log(`  Loaded de_ipa entries: ${deIpaMap.size}`);
  const { filePath, decks, globalSeen, removedDupes } = loadAndGlobalDedupe("de");
  const candidates = mineGermanCandidates(deIpaMap);
  console.log(`  Existing unique: ${globalSeen.size} (removed ${removedDupes} cross-deck dupes) | Candidates: ${candidates.length}`);

  const byTag = new Map(decks.map((d) => [d.levelTag, d]));
  const targets = {
    A2: 1300,
    B1: 2400,
    B2: 2600,
    C1: 2650,
    C2: 2650,
    "Động từ tách": 240,
  };

  // Phase A: Enrich Động từ tách with real separable verbs from Duc-Viet
  const sepDeck = byTag.get("Động từ tách");
  for (const c of candidates) {
    if (sepDeck.items.length >= targets["Động từ tách"]) break;
    if (!c.isSepVerb) continue;
    const key = canonicalKey("de", c.word);
    if (globalSeen.has(key)) continue;
    globalSeen.add(key);
    const tid = /công việc|học|báo cáo|chuẩn bị|tổ chức|kế hoạch|dự án|bắt đầu|kết thúc|tham gia/i.test(c.meaningVi)
      ? "de-sep-work"
      : "de-sep-daily";
    sepDeck.items.push(makePackItem("de", c, "Động từ tách", tid));
  }

  // Phase B: Fill Goethe CEFR A2 -> C2 cleanly
  const deOrder = [
    ["A2", 2, (c) => c.bareKey.length <= 9],
    ["B1", 3, (c) => c.bareKey.length <= 11],
    ["B2", 4, (c) => c.bareKey.length <= 13],
    ["C1", 5, (c) => c.bareKey.length <= 16],
    ["C2", 6, () => true],
  ];

  for (const [tag, tier, pred] of deOrder) {
    const deck = byTag.get(tag);
    for (const c of candidates) {
      if (deck.items.length >= targets[tag]) break;
      if (!pred(c)) continue;
      const key = canonicalKey("de", c.word);
      if (globalSeen.has(key)) continue;
      globalSeen.add(key);
      const tid = classifyTopicForTier(c, tier);
      deck.items.push(makePackItem("de", c, tag, tid));
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(decks), "utf8");
  const total = decks.reduce((s, d) => s + d.items.length, 0);
  console.log(`  [DE DONE] ${decks.length} decks -> ${total} unique words (${decks.map((d) => `${d.levelTag}:${d.items.length}`).join(", ")})`);
}

trainEnglish();
trainChinese();
trainKorean();
trainGerman();
console.log("\n=== V5 50K+ ZERO-DUPLICATE TRAINING COMPLETE ===");
