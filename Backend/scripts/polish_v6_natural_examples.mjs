import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildWordMatchedExample, cleanVietnameseGloss } from "./v5_pipeline/example_builder.mjs";
import { DICT_DIR, cleanMeaningVi } from "./v5_pipeline/dict_parsers.mjs";
import { DE_GOETHE_MEANINGS } from "./v5_pipeline/de_goethe_meanings.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACK_DIR = path.resolve(__dirname, "..", "src", "DVocab.Api", "SeedPacks");

// Load German->Vietnamese dictionary map so EVERY "Nomen (f.): Gesundheit" placeholder gets its real Vietnamese meaning!
function loadDucVietMap() {
  const map = new Map();
  const idxPath = path.join(DICT_DIR, "ducviet.idx");
  const dictPath = path.join(DICT_DIR, "ducviet.dict");
  if (!fs.existsSync(idxPath) || !fs.existsSync(dictPath)) return map;
  const idx = fs.readFileSync(idxPath);
  const dict = fs.readFileSync(dictPath);
  let pos = 0;
  while (pos < idx.length) {
    const z = idx.indexOf(0, pos);
    if (z < 0 || z + 9 > idx.length) break;
    const rawWord = idx.subarray(pos, z).toString("utf8").trim();
    const off = idx.readUInt32BE(z + 1);
    const len = idx.readUInt32BE(z + 5);
    pos = z + 9;
    const key = rawWord.toLowerCase();
    if (map.has(key)) continue;
    const body = dict.subarray(off, off + len).toString("utf8");
    const senses = [];
    for (const line of body.split(/\r?\n/)) {
      const t = line.trim();
      if (t.startsWith("-")) {
        const txt = t.slice(1).trim();
        if (txt) senses.push(txt);
      }
    }
    const vi = cleanMeaningVi(senses.slice(0, 3).join("; "), 82);
    if (vi && vi.length >= 2) map.set(key, vi);
  }
  return map;
}

const ducVietMap = loadDucVietMap();

// Catch ALL old v3/v4/v5 clunky/meta/awkward templates + lesson-role & how-to-use templates
const CLUNKY_TR_REGEX = new RegExp(
  [
    "giúp làm sáng tỏ toàn bộ chủ đề",
    "đóng vai trò rất quan trọng trong đời sống hằng ngày",
    "đóng vai trò rất quan trọng trong ngữ cảnh này",
    "đóng một vai trò quan trọng trong bài học này",
    "dùng trong câu như thế nào",
    "trong bài học này",
    "trong ngữ cảnh này",
    "một cách cẩn thận trong dự án này",
    "cách tiếp cận này có vẻ rất",
    "phương án này vô cùng",
    "tập trung học cách diễn đạt liên quan đến",
    "hội thoại và báo chí thực tế",
    "thường được dùng rất nhiều trong giao tiếp hằng ngày",
    "mang lại cảm giác thật sự",
    "đều đặn vì mục tiêu",
    "đề xuất này trông thật sự rất",
    "xử lý tình huống một cách",
    "thường xuyên .* trong công việc và đời sống",
    "thường xuyên .* trong cuộc sống hằng ngày",
    "cố gắng .* trong cuộc sống hằng ngày",
    "hôm nay chúng tôi muốn cùng nhau",
    "trước khi đến hạn chót",
    "kết quả trông thật sự .* đối với mọi người ở đây",
    "trong đời sống, chúng ta thường dùng đến",
    "trong khóa học (?:A1|A2|B1|B2|C1|C2|HSK|TOPIK)",
    "thầy cô thường dùng câu .* để khích lệ mọi người",
    "trong bức ảnh này,",
    "nhìn vào bức ảnh là có thể nhận ra",
    "chăm sóc sức khỏe cho",
    "quá trình cùng nhau (?:sự|tình|tính|việc|cái|con|người)",
    "cô ấy đã (?:sự|tình|tính|việc|cái|con|người)",
    "chúng tôi đã (?:con |cái |sự |việc )",
    "từ “cổ” giúp nối các câu",
    "nomen:",
    "\\(from\\)",
    "^\\s*\\((?:Anh|Mỹ|dùng sau|từ lóng|số nhiều|thông tục|cổ|xem|như)",
  ].join("|"),
  "i"
);

const CLUNKY_SENT_REGEX =
  /은\/는|在生活中，我们常用到|在句子里怎么用|plays an important role in this lesson|The result looks really .* to everyone here|spielt im Alltag eine wichtige Rolle|ist im Alltag sehr wichtig|Understanding the .* helps clarify|They plan to .* carefully in this project|Wir möchten heute zusammen|Wir wollen heute gemeinsam|今天我们重点学习关于.*的表达|大家觉得这个方案非常|평소에 .* 건강을 잘 챙기는|이 사진 속에서|Auf dem Foto erkennt man|Das Wort „alt“ verbindet/i;

// Curated fixes for prominent core words whose dictionary glosses were noisy/archaic
const MANUAL_CORRECTIONS = {
  en: {
    sustainable: {
      meaningVi: "Bền vững; có thể duy trì lâu dài",
      example: {
        sentence: "Cities are investing heavily in sustainable public transport.",
        reading: "",
        translationVi: "Các thành phố đang đầu tư mạnh vào giao thông công cộng bền vững.",
      },
    },
    negotiate: {
      meaningVi: "Đàm phán; thương lượng",
      example: {
        sentence: "Both sides met yesterday to negotiate a fair contract.",
        reading: "",
        translationVi: "Cả hai bên đã gặp nhau hôm qua để đàm phán một bản hợp đồng công bằng.",
      },
    },
    flew: {
      partOfSpeech: "verb (past of fly)",
      meaningVi: "Đã bay (quá khứ của fly)",
      example: {
        sentence: "We flew directly from Hanoi to Tokyo last spring.",
        reading: "",
        translationVi: "Mùa xuân năm ngoái chúng tôi đã bay thẳng từ Hà Nội sang Tokyo.",
      },
    },
    hung: {
      partOfSpeech: "verb (past of hang)",
      meaningVi: "Đã treo; móc lên (quá khứ của hang)",
      example: {
        sentence: "She hung her favorite painting above the study desk.",
        reading: "",
        translationVi: "Cô ấy đã treo bức tranh yêu thích phía trên bàn học.",
      },
    },
    meant: {
      partOfSpeech: "verb (past of mean)",
      meaningVi: "Có nghĩa là; đã định (quá khứ của mean)",
      example: {
        sentence: "I meant to call you last night, but my phone ran out of battery.",
        reading: "",
        translationVi: "Tối qua tôi định gọi cho bạn nhưng điện thoại bị hết pin.",
      },
    },
    brought: {
      partOfSpeech: "verb (past of bring)",
      meaningVi: "Đã mang theo; đem lại (quá khứ của bring)",
      example: {
        sentence: "He brought fresh coffee and pastries for the whole team.",
        reading: "",
        translationVi: "Anh ấy đã mang cà phê nóng và bánh ngọt đến cho cả nhóm.",
      },
    },
    sat: {
      partOfSpeech: "verb (past of sit)",
      meaningVi: "Đã ngồi (quá khứ của sit)",
      example: {
        sentence: "We sat near the window and talked for two hours.",
        reading: "",
        translationVi: "Chúng tôi đã ngồi cạnh cửa sổ và trò chuyện suốt hai tiếng.",
      },
    },
    duck: {
      meaningVi: "Con vịt",
      example: {
        sentence: "A white duck was swimming peacefully across the pond.",
        reading: "",
        translationVi: "Một chú vịt trắng đang thong thả bơi ngang qua mặt hồ.",
      },
    },
  },
  zh: {
    咖啡: {
      meaningVi: "Cà phê",
      example: {
        sentence: "每天早上我都习惯喝一杯热咖啡。",
        reading: "Měitiān zǎoshang wǒ dōu xíguàn hē yì bēi rè kāfēi.",
        translationVi: "Mỗi sáng tôi đều có thói quen uống một tách cà phê nóng.",
      },
    },
    一下: {
      partOfSpeech: "数量词 (Bổ ngữ động lượng)",
      meaningVi: "Một chút; thử xem (làm hành động nhẹ nhàng)",
      example: {
        sentence: "请稍等一下，我马上就把资料发给你。",
        reading: "Qǐng shāoděng yíxià, wǒ mǎshàng jiù bǎ zīliào fā gěi nǐ.",
        translationVi: "Xin vui lòng đợi một chút, tôi gửi tài liệu cho bạn ngay bây giờ.",
      },
    },
    一家: {
      meaningVi: "Cả gia đình; một nhà",
      example: {
        sentence: "春节的时候，我们一家人聚在一起吃年夜饭。",
        reading: "Chūnjié de shíhou, wǒmen yìjiārén jù zài yìqǐ chī niányèfàn.",
        translationVi: "Vào dịp Tết, cả gia đình chúng tôi quây quần bên nhau ăn bữa cơm tất niên.",
      },
    },
  },
  ko: {
    사랑: {
      meaningVi: "Tình yêu; sự yêu thương",
      example: {
        sentence: "가족의 따뜻한 사랑 덕분에 힘든 시기를 이겨냈어요.",
        reading: "Gajogui ttatteutan sarang deokbune himdeun sigireul igyeonaesseoyo.",
        translationVi: "Nhờ tình yêu thương ấm áp của gia đình mà tôi đã vượt qua giai đoạn khó khăn.",
      },
    },
    행복: {
      meaningVi: "Hạnh phúc; niềm vui trọn vẹn",
      example: {
        sentence: "작은 일상 속에서도 소소한 행복을 찾을 수 있어요.",
        reading: "Jageun ilsang sogeseodo sosohan haengbogeul chajeul su isseoyo.",
        translationVi: "Ngay trong nhịp sống thường ngày, ta cũng có thể tìm thấy những niềm hạnh phúc nhỏ bé.",
      },
    },
    가족: {
      meaningVi: "Gia đình; người thân",
      example: {
        sentence: "주말마다 가족과 함께 맛있는 저녁을 먹어요.",
        reading: "Jumalmada gajokgwa hamkke masinneun jeonyeogeul meogeoyo.",
        translationVi: "Mỗi cuối tuần tôi đều ăn bữa tối ngon miệng cùng gia đình.",
      },
    },
    간호사: {
      meaningVi: "Y tá; điều dưỡng",
      example: {
        sentence: "친절한 간호사 선생님께서 환자를 정성껏 돌봐 주셨어요.",
        reading: "Chinjeolhan ganhosa seonsaengnimkkeseo hwanjareul jeongseongkkeot dolbwa jusyeosseoyo.",
        translationVi: "Cô y tá tận tình đã chăm sóc bệnh nhân vô cùng chu đáo.",
      },
    },
    가구: {
      meaningVi: "Đồ nội thất; gia cụ",
      example: {
        sentence: "새 아파트로 이사하면서 원목 가구를 몇 개 샀어요.",
        reading: "Sae apateuro isahamyeonseo wonmok gagureul myeot gae sasseoyo.",
        translationVi: "Khi chuyển sang căn hộ mới, tôi đã mua thêm vài món đồ nội thất bằng gỗ.",
      },
    },
    낮: {
      meaningVi: "Ban ngày; buổi trưa",
      example: {
        sentence: "여름에는 낮이 길고 밤이 짧아요.",
        reading: "Yeoreumeneun naji gilgo bami jjalbayo.",
        translationVi: "Vào mùa hè, ban ngày dài còn ban đêm thì ngắn.",
      },
    },
  },
  de: {
    "Grad (Celsius)": {
      meaningVi: "Độ C (nhiệt độ)",
      meaningTarget: "degree Celsius",
      example: {
        sentence: "Heute haben wir dreißig Grad Celsius.",
        reading: "",
        translationVi: "Hôm nay nhiệt độ là ba mươi độ C.",
      },
    },
    aber: {
      partOfSpeech: "Konjunktion",
      meaningVi: "Nhưng; tuy nhiên",
      example: {
        sentence: "Das Buch ist kurz, aber sehr spannend geschrieben.",
        reading: "",
        translationVi: "Cuốn sách tuy ngắn nhưng được viết vô cùng lôi cuốn.",
      },
    },
    alt: {
      partOfSpeech: "Adjektiv",
      meaningVi: "Cũ; già; lâu đời",
      example: {
        sentence: "In der Altstadt stehen viele wunderschöne alte Häuser.",
        reading: "",
        translationVi: "Trong khu phố cổ có rất nhiều ngôi nhà cổ tuyệt đẹp.",
      },
    },
    abholen: {
      partOfSpeech: "Trennbares Verb",
      meaningVi: "Đón (ai đó); đến lấy (đồ)",
      example: {
        sentence: "Ich hole dich morgen um fünf Uhr am Bahnhof ab.",
        reading: "",
        translationVi: "Ngày mai lúc năm giờ tôi sẽ ra nhà ga đón bạn.",
      },
    },
    "die Adresse,-en": {
      meaningVi: "Địa chỉ",
      example: {
        sentence: "Bitte schreiben Sie Ihre aktuelle Adresse auf das Formular.",
        reading: "",
        translationVi: "Vui lòng ghi địa chỉ hiện tại của bạn vào biểu mẫu.",
      },
    },
    Gesundheit: {
      meaningVi: "Sức khỏe",
      example: {
        sentence: "Ausreichend Schlaf ist sehr wichtig für unsere Gesundheit.",
        reading: "",
        translationVi: "Ngủ đủ giấc rất quan trọng đối với sức khỏe của chúng ta.",
      },
    },
    "der Bahnhof": {
      meaningVi: "Nhà ga tàu hỏa",
      example: {
        sentence: "Der Hauptbahnhof liegt nur zehn Minuten zu Fuß vom Hotel entfernt.",
        reading: "",
        translationVi: "Nhà ga trung tâm chỉ cách khách sạn mười phút đi bộ.",
      },
    },
    "die Gesundheit (Sg.)": {
      meaningVi: "Sức khỏe",
      example: {
        sentence: "Ausreichend Schlaf und Bewegung stärken die Gesundheit.",
        reading: "",
        translationVi: "Ngủ đủ giấc và vận động đều đặn giúp tăng cường sức khỏe.",
      },
    },
    "die Gesundheit": {
      meaningVi: "Sức khỏe",
      example: {
        sentence: "Ausreichend Schlaf und Bewegung stärken die Gesundheit.",
        reading: "",
        translationVi: "Ngủ đủ giấc và vận động đều đặn giúp tăng cường sức khỏe.",
      },
    },
    "die Straße, -n": {
      meaningVi: "Con đường; đường phố",
      example: {
        sentence: "Die Straße zum Bahnhof ist am Morgen sehr belebt.",
        reading: "",
        translationVi: "Con đường dẫn ra nhà ga rất nhộn nhịp vào buổi sáng.",
      },
    },
  },
};

function sanitizeMeaningVi(meaningVi) {
  if (!meaningVi) return meaningVi;
  return String(meaningVi).replace(/\s*;\s*/g, "; ").replace(/\s+/g, " ").trim();
}

const DE_FALLBACK_MEANINGS = {
  arbeit: "Công việc; lao động",
  auge: "Mắt; đôi mắt",
  bahn: "Đường sắt; tàu hỏa",
  bauch: "Bụng",
  beruf: "Nghề nghiệp",
  bett: "Cái giường",
  blick: "Ánh nhìn; tầm nhìn",
  blume: "Bông hoa",
  brot: "Bánh mì",
  café: "Quán cà phê",
  cafe: "Quán cà phê",
  anschluss: "Chuyến nối; kết nối",
  appetit: "Cảm giác ngon miệng",
  gesundheit: "Sức khỏe",
  straße: "Con đường; đường phố",
  bahnhof: "Nhà ga tàu hỏa",
  hauptbahnhof: "Nhà ga trung tâm",
};

function resolveGermanPlaceholderMeaning(item) {
  const m = item.meaningVi || "";
  if (!/^(?:Nomen|Verb|Adjektiv|Adverb|Wort)\s*(?:\([^)]*\))?\s*:/i.test(m)) return false;
  const bare = (item.word || "")
    .split(",")[0]
    .replace(/\([^)]*\)/g, "")
    .replace(/^(der\/die|der|die|das)\s+/i, "")
    .trim()
    .toLowerCase();
  const bareNoParen = bare.replace(/\s*\(.*$/, "").trim();
  const hit =
    DE_GOETHE_MEANINGS[bare] ||
    DE_GOETHE_MEANINGS[bareNoParen] ||
    DE_FALLBACK_MEANINGS[bare] ||
    ducVietMap.get(bare);
  if (hit) {
    item.meaningVi = hit;
    return true;
  }
  return false;
}

for (const lang of ["en", "zh", "ko", "de"]) {
  const filePath = path.join(PACK_DIR, `${lang}.json`);
  const decks = JSON.parse(fs.readFileSync(filePath, "utf8"));

  let total = 0;
  let upgraded = 0;
  let keptNatural = 0;
  let manualFixed = 0;
  let dePlaceholdersResolved = 0;

  for (const deck of decks) {
    if (Array.isArray(deck.tags)) {
      deck.tags = deck.tags.filter((t) => !/^v[56]-50k/.test(t));
      deck.tags.push("v6-50k-r2");
    }

    for (const item of deck.items || []) {
      total++;
      item.meaningVi = sanitizeMeaningVi(item.meaningVi);

      const fix = MANUAL_CORRECTIONS[lang]?.[item.word];
      if (fix) {
        if (fix.meaningVi) item.meaningVi = fix.meaningVi;
        if (fix.partOfSpeech) item.partOfSpeech = fix.partOfSpeech;
        if (fix.meaningTarget) item.meaningTarget = fix.meaningTarget;
        if (fix.example) item.examples = [fix.example];
        manualFixed++;
        upgraded++;
        continue;
      }

      let placeholderFixed = false;
      if (lang === "de") {
        placeholderFixed = resolveGermanPlaceholderMeaning(item);
        if (placeholderFixed) dePlaceholdersResolved++;
      }

      const ex0 = item.examples && item.examples[0];
      const sent = ex0?.sentence || "";
      const tr = ex0?.translationVi || "";

      const needsUpgrade =
        placeholderFixed ||
        !ex0 ||
        !sent.trim() ||
        !tr.trim() ||
        CLUNKY_TR_REGEX.test(tr) ||
        CLUNKY_SENT_REGEX.test(sent) ||
        /,\s*-[a-zäöü]+/i.test(sent);

      if (needsUpgrade) {
        const fresh = buildWordMatchedExample(lang, item);
        item.examples = [fresh];
        upgraded++;
      } else if (/^\s*\((?:Anh|Mỹ|từ|xem|như|số nhiều)/i.test(tr)) {
        ex0.translationVi = cleanVietnameseGloss(tr);
        upgraded++;
      } else {
        keptNatural++;
      }
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(decks, null, 2), "utf8");
  console.log(
    `[${lang.toUpperCase()}] total=${total} | upgraded_natural=${upgraded} (manual=${manualFixed}, dePlaceholders=${dePlaceholdersResolved}) | kept_handwritten=${keptNatural}`
  );
}
