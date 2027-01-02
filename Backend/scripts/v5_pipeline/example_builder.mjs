const EN_IRREGULAR_PAST = new Set([
  "arose", "ate", "awoke", "began", "bent", "bet", "bit", "bled", "blew", "broke",
  "brought", "built", "burnt", "bought", "caught", "chose", "came", "crept", "dealt",
  "dug", "did", "drew", "dreamt", "drank", "drove", "fell", "fed", "felt", "fought",
  "found", "fled", "flew", "forbade", "forgot", "forgave", "froze", "got", "gave",
  "went", "grew", "hung", "had", "heard", "hid", "held", "kept", "knelt", "knew",
  "laid", "led", "leant", "leapt", "learnt", "left", "lent", "lit", "lost", "made",
  "meant", "met", "paid", "rang", "rose", "ran", "said", "saw", "sold", "sent",
  "shook", "shone", "shot", "showed", "shrank", "sang", "sank", "sat", "slept",
  "slid", "smelt", "spoke", "sped", "spent", "spilt", "spun", "spit", "spoilt",
  "sprang", "stood", "stole", "stuck", "stung", "stank", "struck", "swore", "swept",
  "swam", "swung", "took", "taught", "tore", "told", "thought", "threw", "understood",
  "woke", "wore", "wept", "won", "wound", "wrote", "been", "done", "gone", "seen",
  "taken", "given", "written", "spoken", "broken", "chosen", "driven", "eaten", "fallen",
  "forgotten", "frozen", "hidden", "known", "ridden", "risen", "shaken", "shown", "stolen",
  "sworn", "thrown", "worn", "woven",
]);

const EN_PLURAL_NOUNS = new Set([
  "feet", "teeth", "men", "women", "children", "mice", "geese", "people", "oxen",
  "scissors", "trousers", "pants", "glasses", "clothes", "jeans", "shorts", "headphones",
]);

const DE_FUNCTION_WORDS = new Set([
  "aber", "oder", "und", "denn", "weil", "dass", "wenn", "obwohl", "sondern", "doch",
  "sehr", "auch", "noch", "schon", "immer", "oft", "nie", "hier", "dort", "heute",
  "morgen", "gestern", "jetzt", "bald", "dann", "deshalb", "trotzdem", "vielleicht",
  "leider", "gern", "gerne", "bitte", "danke", "hallo", "tschüss", "ja", "nein",
  "mit", "für", "ohne", "gegen", "durch", "über", "unter", "vor", "hinter", "neben",
  "zwischen", "seit", "während", "wegen", "trotz",
]);

const DE_COMMON_ADJS = new Set([
  "alt", "neu", "gut", "schlecht", "groß", "klein", "lang", "kurz", "warm", "kalt",
  "schnell", "langsam", "leicht", "schwer", "schön", "hell", "dunkel", "jung", "stark",
  "schwach", "hoch", "tief", "teuer", "billig", "wichtig", "richtig", "falsch", "ruhig",
  "laut", "leise", "sauber", "voll", "leer", "frei", "nah", "weit", "gesund", "krank",
]);

function stableHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pickVariant(word, arr) {
  return arr[stableHash(word || "") % arr.length];
}

export function cleanVietnameseGloss(meaningVi) {
  if (!meaningVi) return "";
  const parts = String(meaningVi)
    .split(/[;,/|]/)
    .map((raw) => {
      let s = raw.trim();
      while (/^\([^)]*\)/.test(s)) {
        s = s.replace(/^\([^)]*\)\s*/, "").trim();
      }
      s = s.replace(/\s*\([^)]*\)/g, "").trim();
      s = s.replace(/^[-–—:"'“”‘’]+/, "").replace(/[-–—:"'“”‘’]+$/, "").trim();
      return s;
    })
    .filter(
      (s) =>
        s.length > 0 &&
        !/^(xem|như|dạng|số nhiều của|quá khứ của|phân từ của|from\b|to\b)/i.test(s)
    );

  if (parts.length === 0) {
    return (
      String(meaningVi).replace(/\([^)]*\)/g, "").split(/[;,]/)[0].trim() ||
      String(meaningVi).trim()
    );
  }

  // Prefer natural concise Vietnamese gloss without English artifacts
  const natural = parts.find((p) => p.length >= 2 && p.length <= 32 && !/[a-z]{4,}/i.test(p.replace(/[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/gi, "X")));
  return natural || parts.find((p) => p.length >= 2 && p.length <= 34) || parts[0];
}

function lowerFirstVi(s) {
  if (!s) return "";
  if (/^[A-Z]{2,}/.test(s)) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function looksLikeViNounGloss(glossLow) {
  return /^(sự |việc |tình |tính |người |cái |con |chiếc |bộ |cách |lòng |nỗi |niềm |loại |món |chất |số |hệ |điều |khoảng |đoạn |câu |từ |bài |ngày |tháng |năm |giờ |mùa |nơi |chỗ |vùng |khu )/.test(
    glossLow
  );
}

function koHasBatchim(word) {
  const clean = (word || "").replace(/[^가-힣]/g, "");
  if (!clean) return false;
  const code = clean.charCodeAt(clean.length - 1);
  if (code < 0xac00 || code > 0xd7a3) return false;
  return (code - 0xac00) % 28 !== 0;
}

function koTopicParticle(w) {
  return koHasBatchim(w) ? "은" : "는";
}
function koObjectParticle(w) {
  return koHasBatchim(w) ? "을" : "를";
}

function koVerbNeunStem(verb) {
  const stem = verb.endsWith("다") ? verb.slice(0, -1) : verb;
  if (!stem) return verb;
  const last = stem.charCodeAt(stem.length - 1);
  if (last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 === 8) {
    return stem.slice(0, -1) + String.fromCharCode(last - 8);
  }
  return stem;
}

function cleanGermanWord(raw) {
  let w = (raw || "").trim();
  if (w.includes(",")) w = w.split(",")[0].trim();
  w = w.replace(/\s*\([^)]*\)/g, "").trim();
  return w;
}

function germanToAkkusativ(word) {
  const w = cleanGermanWord(word);
  if (/^der\s+/i.test(w)) return w.replace(/^der\s+/i, "den ");
  if (/^ein\s+/i.test(w)) return w.replace(/^ein\s+/i, "einen ");
  return w;
}

function enIndefiniteArticle(word) {
  const clean = (word || "").trim().toLowerCase();
  if (!clean) return "a ";
  if (/^(honest|hour|heir|honor|honour)/.test(clean)) return "an ";
  if (/^(uni|use|user|useful|euro|one|once)/.test(clean)) return "a ";
  return /^[aeiou]/.test(clean) ? "an " : "a ";
}

function resolveTopicDomain(topicId) {
  const t = (topicId || "").toLowerCase();
  if (/biz|toeic|econ|finance|shopping|trade|mkt/.test(t)) return "business";
  if (/med|health|psych/.test(t)) return "medical";
  if (/tech|sci|stem/.test(t)) return "tech";
  if (/env|eco|nature|weather/.test(t)) return "env";
  if (/law|pol|soc|world|gov/.test(t)) return "law";
  if (/edu|school|thpt|ielts-edu|research|acad/.test(t)) return "edu";
  if (/travel|city|culture|arts|cult|food|hobbies/.test(t)) return "culture";
  return "general";
}

function buildEnglishExample(item, glossLow) {
  const w = (item.word || "").trim();
  const wLow = w.toLowerCase();
  const pos = (item.partOfSpeech || "").toLowerCase();
  const nounGloss = looksLikeViNounGloss(glossLow);
  const domain = resolveTopicDomain(item.meta?.topicId);

  // Irregular past-tense verb ONLY when gloss is actually verbal (not a noun gloss!)
  if (EN_IRREGULAR_PAST.has(wLow) && !w.includes(" ") && !nounGloss) {
    const cleanPast = glossLow.replace(/^đã\s+/i, "");
    const v = pickVariant(w, [
      {
        sentence: `Earlier today, she ${wLow} without any hesitation.`,
        translationVi: `Sáng nay, cô ấy đã ${cleanPast} mà không chút do dự.`,
      },
      {
        sentence: `Yesterday afternoon, they ${wLow} right before the rain started.`,
        translationVi: `Chiều hôm qua, họ đã ${cleanPast} ngay trước khi trời đổ mưa.`,
      },
    ]);
    return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
  }

  if (pos.includes("phrasal") && !nounGloss) {
    const v = pickVariant(w, [
      {
        sentence: `Remember to ${w} before you leave the office today.`,
        translationVi: `Hãy nhớ ${glossLow} trước khi rời văn phòng hôm nay nhé.`,
      },
      {
        sentence: `We can ${w} together so everything goes smoothly.`,
        translationVi: `Chúng ta có thể cùng nhau ${glossLow} để mọi việc diễn ra suôn sẻ.`,
      },
      {
        sentence: `During the meeting, the team agreed to ${w} right away.`,
        translationVi: `Trong cuộc họp, cả nhóm đã thống nhất sẽ ${glossLow} ngay lập tức.`,
      },
    ]);
    return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
  }

  if (pos.includes("verb") && !nounGloss) {
    const verbPoolByDomain = {
      business: [
        { sentence: `Our department plans to ${w} before the quarterly review.`, translationVi: `Phòng ban của chúng tôi dự định sẽ ${glossLow} trước kỳ đánh giá quý.` },
        { sentence: `Good managers know when to ${w} to keep projects on track.`, translationVi: `Những nhà quản lý giỏi biết lúc nào cần ${glossLow} để giữ dự án đúng tiến độ.` },
      ],
      medical: [
        { sentence: `Doctors advise patients to ${w} carefully during recovery.`, translationVi: `Bác sĩ khuyên bệnh nhân nên cẩn trọng ${glossLow} trong giai đoạn hồi phục.` },
      ],
      tech: [
        { sentence: `Engineers designed this system to ${w} with high precision.`, translationVi: `Các kỹ sư đã thiết kế hệ thống này để ${glossLow} với độ chính xác cao.` },
      ],
      env: [
        { sentence: `Local communities are working together to ${w} more responsibly.`, translationVi: `Cộng đồng địa phương đang chung tay ${glossLow} một cách có trách nhiệm hơn.` },
      ],
      law: [
        { sentence: `Public institutions have a duty to ${w} fairly and transparently.`, translationVi: `Các cơ quan công quyền có trách nhiệm ${glossLow} một cách công bằng và minh bạch.` },
      ],
      edu: [
        { sentence: `Students are encouraged to ${w} thoughtfully during class discussions.`, translationVi: `Học sinh được khuyến khích ${glossLow} một cách sâu sắc trong các buổi thảo luận.` },
      ],
      culture: [
        { sentence: `Visitors love to ${w} whenever they explore a new neighborhood.`, translationVi: `Du khách rất thích ${glossLow} mỗi khi khám phá một khu phố mới.` },
      ],
      general: [
        { sentence: `In this context, it is important to understand how people ${w}.`, translationVi: `Trong ngữ cảnh này, điều quan trọng là hiểu rõ cách người ta ${glossLow}.` },
        { sentence: `The article explains the main reasons why someone might ${w}.`, translationVi: `Bài viết giải thích những lý do chính khiến ai đó có thể ${glossLow}.` },
        { sentence: `During the seminar, we discussed what happens when people ${w}.`, translationVi: `Trong buổi hội thảo, chúng tôi đã thảo luận điều gì xảy ra khi người ta ${glossLow}.` },
      ],
    };
    const pool = [...(verbPoolByDomain[domain] || []), ...verbPoolByDomain.general];
    const v = pickVariant(w, pool);
    return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
  }

  if (pos.includes("adj") && !nounGloss) {
    const adjPoolByDomain = {
      business: [
        { sentence: `The new business proposal looks remarkably ${w} for our clients.`, translationVi: `Đề xuất kinh doanh mới trông thật sự ${glossLow} đối với khách hàng.` },
      ],
      tech: [
        { sentence: `This updated software solution is far more ${w} than the previous version.`, translationVi: `Giải pháp phần mềm mới cập nhật này ${glossLow} hơn hẳn phiên bản trước.` },
      ],
      env: [
        { sentence: `Experts warned that the regional climate has become increasingly ${w}.`, translationVi: `Các chuyên gia cảnh báo khí hậu khu vực đang ngày càng trở nên ${glossLow}.` },
      ],
      general: [
        { sentence: `Everyone agreed that the whole experience felt truly ${w}.`, translationVi: `Mọi người đều đồng ý rằng trải nghiệm lần này thật sự ${glossLow}.` },
        { sentence: `At first glance, the idea seemed remarkably ${w}.`, translationVi: `Thoạt nhìn, ý tưởng này có vẻ ${glossLow} đến bất ngờ.` },
        { sentence: `She described the atmosphere there as calm and ${w}.`, translationVi: `Cô ấy miêu tả bầu không khí ở đó rất dịu nhẹ và ${glossLow}.` },
      ],
    };
    const pool = [...(adjPoolByDomain[domain] || []), ...adjPoolByDomain.general];
    const v = pickVariant(w, pool);
    return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
  }

  if (pos.includes("adv") && !nounGloss) {
    const v = pickVariant(w, [
      {
        sentence: `He explained every step ${w} so everyone could follow.`,
        translationVi: `Anh ấy giải thích từng bước thật ${glossLow} để ai cũng theo kịp.`,
      },
      {
        sentence: `They completed the task ${w} ahead of schedule.`,
        translationVi: `Họ đã hoàn thành công việc thật ${glossLow} trước thời hạn.`,
      },
    ]);
    return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
  }

  if (pos.includes("conj") || pos.includes("prep") || pos.includes("interj") || pos.includes("excl") || pos.includes("pron")) {
    return {
      sentence: `Pay attention to how "${w}" links ideas naturally in English.`,
      reading: "",
      translationVi: `Hãy để ý cách từ "${glossLow}" giúp liên kết ý thật tự nhiên trong tiếng Anh.`,
    };
  }

  const isPlural =
    EN_PLURAL_NOUNS.has(wLow) ||
    (wLow.endsWith("s") && !wLow.endsWith("ss") && !wLow.endsWith("us") && !wLow.endsWith("is"));
  const art = isPlural || /^[A-Z]/.test(w) ? "" : enIndefiniteArticle(w);

  const nounPoolByDomain = {
    business: [
      { sentence: `During the quarterly briefing, the team reviewed the ${w} in detail.`, translationVi: `Trong buổi họp giao ban quý, cả nhóm đã xem xét kỹ lưỡng về ${glossLow}.` },
      { sentence: `Understanding ${art}${w} helps companies make smarter decisions.`, translationVi: `Hiểu rõ về ${glossLow} giúp doanh nghiệp đưa ra quyết định sáng suốt hơn.` },
    ],
    medical: [
      { sentence: `The specialist explained the role of ${art}${w} during the health seminar.`, translationVi: `Bác sĩ chuyên khoa đã giải thích vai trò của ${glossLow} trong buổi hội thảo y tế.` },
      { sentence: `Medical researchers are studying how ${art}${w} affects long-term well-being.`, translationVi: `Các nhà nghiên cứu y học đang tìm hiểu ${glossLow} ảnh hưởng thế nào đến sức khỏe lâu dài.` },
    ],
    tech: [
      { sentence: `Modern engineers rely heavily on ${art}${w} to improve system reliability.`, translationVi: `Các kỹ sư hiện đại phụ thuộc rất nhiều vào ${glossLow} để nâng cao độ ổn định của hệ thống.` },
      { sentence: `The laboratory just published new findings regarding the ${w}.`, translationVi: `Phòng thí nghiệm vừa công bố phát hiện mới liên quan đến ${glossLow}.` },
    ],
    env: [
      { sentence: `Environmental reports often highlight the impact of the ${w} on ecosystems.`, translationVi: `Các báo cáo môi trường thường nhấn mạnh tác động của ${glossLow} lên hệ sinh thái.` },
      { sentence: `Protecting local biodiversity requires close attention to ${art}${w}.`, translationVi: `Bảo vệ đa dạng sinh học địa phương đòi hỏi sự quan tâm sát sao tới ${glossLow}.` },
    ],
    law: [
      { sentence: `The committee carefully reviewed public policies related to the ${w}.`, translationVi: `Ủy ban đã rà soát kỹ các chính sách công liên quan đến ${glossLow}.` },
      { sentence: `Citizens debated the fairness of the new rules on ${art}${w}.`, translationVi: `Người dân đã thảo luận sôi nổi về tính công bằng của quy định mới đối với ${glossLow}.` },
    ],
    edu: [
      { sentence: `Our professor gave a clear lecture on ${art}${w} this morning.`, translationVi: `Sáng nay giáo sư của chúng tôi đã có bài giảng rất dễ hiểu về ${glossLow}.` },
      { sentence: `Students analyzed real-world examples of the ${w} for their essay.`, translationVi: `Sinh viên đã phân tích các ví dụ thực tế về ${glossLow} cho bài tiểu luận của mình.` },
    ],
    culture: [
      { sentence: `Travelers visiting the region are often fascinated by the local ${w}.`, translationVi: `Du khách ghé thăm vùng này thường rất ấn tượng với ${glossLow} của địa phương.` },
      { sentence: `The cultural exhibition featured a fascinating section about ${art}${w}.`, translationVi: `Triển lãm văn hóa có hẳn một khu vực rất cuốn hút giới thiệu về ${glossLow}.` },
    ],
    general: [
      { sentence: `I read an interesting article about ${art}${w} this morning.`, translationVi: `Sáng nay tôi vừa đọc một bài viết rất thú vị về ${glossLow}.` },
      { sentence: `Could you share a little more about the ${w}?`, translationVi: `Bạn có thể chia sẻ thêm một chút về ${glossLow} được không?` },
      { sentence: `During our conversation, she mentioned the ${w} right away.`, translationVi: `Trong lúc trò chuyện, cô ấy đã nhắc ngay tới ${glossLow}.` },
    ],
  };

  const pool = nounPoolByDomain[domain] || nounPoolByDomain.general;
  const v = pickVariant(w, pool);
  return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
}

function buildChineseExample(item, glossLow) {
  const w = (item.word || "").trim();
  const py = (item.phonetic || "").trim();
  const pos = (item.partOfSpeech || "").toLowerCase();
  const nounGloss = looksLikeViNounGloss(glossLow);
  const tid = (item.meta?.topicId || "").toLowerCase();
  const domain = resolveTopicDomain(tid);

  if (pos.includes("成语") || pos.includes("idiom")) {
    if (tid === "zh-id-effort") {
      return pickVariant(w, [
        {
          sentence: `老师常用“${w}”来鼓励大家在学习中保持恒心。`,
          reading: py ? `Lǎoshī cháng yòng "${py}" lái gǔlì dàjiā zài xuéxí zhōng bǎochí héngxīn.` : "",
          translationVi: `Thầy cô thường dùng thành ngữ “${glossLow}” để khích lệ mọi người giữ vững kiên trì trong học tập.`,
        },
        {
          sentence: `只要秉持“${w}”的精神，再难的目标也能逐步实现。`,
          reading: py ? `Zhǐyào bǐngchí "${py}" de jīngshén, zài nán de mùbiāo yě néng zhúbù shíxiàn.` : "",
          translationVi: `Chỉ cần giữ vững tinh thần “${glossLow}”, mục tiêu khó đến đâu cũng có thể từng bước đạt được.`,
        },
      ]);
    }
    if (tid === "zh-id-wisdom") {
      return pickVariant(w, [
        {
          sentence: `面对复杂的局面，古人留下的“${w}”依然发人深省。`,
          reading: py ? `Miànduì fùzá de júmiàn, gǔrén liúxià de "${py}" yīrán fārén shēnxǐng.` : "",
          translationVi: `Trước tình thế phức tạp, câu thành ngữ “${glossLow}” người xưa để lại vẫn vô cùng sâu sắc.`,
        },
        {
          sentence: `他在演讲中巧妙引用了“${w}”，赢得了全场掌声。`,
          reading: py ? `Tā zài yǎnjiǎng zhōng qiǎomiào yǐnyòngle "${py}", yíngdéle quánchǎng zhǎngshēng.` : "",
          translationVi: `Anh ấy đã khéo léo trích dẫn câu “${glossLow}” trong bài diễn thuyết và nhận được tràng pháo tay vang dội.`,
        },
      ]);
    }
    if (tid === "zh-id-nature") {
      return pickVariant(w, [
        {
          sentence: `站在这里远眺眼前的景色，让人不由得想起“${w}”。`,
          reading: py ? `Zhàn zài zhèlǐ yuǎntiào yǎnqián de jǐngsè, ràng rén bùyóude xiǎngqǐ "${py}".` : "",
          translationVi: `Đứng đây phóng tầm mắt nhìn cảnh sắc trước mặt, ai cũng bất giác nghĩ ngay đến câu “${glossLow}”.`,
        },
        {
          sentence: `作家在游记里用“${w}”生动描绘了大自然的魅力。`,
          reading: py ? `Zuòjiā zài yóujì lǐ yòng "${py}" shēngdòng miáohuìle dàzìrán de mèilì.` : "",
          translationVi: `Nhà văn đã dùng cụm “${glossLow}” trong bài ký sự để khắc họa sống động vẻ đẹp thiên nhiên.`,
        },
      ]);
    }
    return pickVariant(w, [
      {
        sentence: `老师在成语课上生动讲解了“${w}”的典故与用法。`,
        reading: py ? `Lǎoshī zài chéngyǔ kè shàng shēngdòng jiǎngjiěle "${py}" de diǎngù yǔ yòngfǎ.` : "",
        translationVi: `Trong tiết học thành ngữ, thầy cô đã giảng giải sinh động điển cố và cách dùng của thành ngữ “${glossLow}”.`,
      },
      {
        sentence: `读完这篇故事，我终于明白了“${w}”所表达的含义。`,
        reading: py ? `Dúwán zhè piān gùshi, wǒ zhōngyú míngbaile "${py}" suǒ biǎodá de hányì.` : "",
        translationVi: `Đọc xong câu chuyện này, tôi cuối cùng cũng hiểu rõ ý nghĩa sâu xa của thành ngữ “${glossLow}”.`,
      },
      {
        sentence: `用“${w}”来概括这种现象既贴切又生动。`,
        reading: py ? `Yòng "${py}" lái gàikuò zhè zhǒng xiànxiàng jì tiēqiè yòu shēngdòng.` : "",
        translationVi: `Dùng thành ngữ “${glossLow}” để khái quát hiện tượng này vừa sát nghĩa vừa sinh động.`,
      },
    ]);
  }

  if ((pos.includes("动词") || pos.includes("verb")) && !nounGloss) {
    const zhVerbPool = {
      business: [
        { sentence: `为了提高工作效率，团队决定提前${w}。`, reading: py ? `Wèile tígāo gōngzuò xiàolǜ, tuánduì juédìng tíqián ${py}.` : "", translationVi: `Để nâng cao hiệu suất công việc, cả nhóm quyết định sớm ${glossLow}.` },
      ],
      tech: [
        { sentence: `技术人员正在测试新系统是否能够稳定${w}。`, reading: py ? `Jìshù rényuán zhèngzài cèshì xīn xìtǒng shìfǒu nénggòu wěndìng ${py}.` : "", translationVi: `Đội ngũ kỹ thuật đang kiểm tra xem hệ thống mới có thể ${glossLow} ổn định hay không.` },
      ],
      general: [
        { sentence: `只要每天坚持${w}，很快就能看到明显的变化。`, reading: py ? `Zhǐyào měitiān jiānchí ${py}, hěn kuài jiù néng kàndào míngxiǎn de biànhuà.` : "", translationVi: `Chỉ cần kiên trì ${glossLow} mỗi ngày, bạn sẽ sớm thấy thay đổi rõ rệt.` },
        { sentence: `周末有空的时候，我们打算一起${w}。`, reading: py ? `Zhōumò yǒukòng de shíhou, wǒmen dǎsuàn yìqǐ ${py}.` : "", translationVi: `Cuối tuần lúc rảnh rỗi, chúng tôi định sẽ cùng nhau ${glossLow}.` },
        { sentence: `她正在一步一步地学习如何更好地${w}。`, reading: py ? `Tā zhèngzài yíbù yíbù de xuéxí rúhé gèng hǎo de ${py}.` : "", translationVi: `Cô ấy đang từng bước học cách ${glossLow} sao cho tốt hơn.` },
      ],
    };
    return pickVariant(w, [...(zhVerbPool[domain] || []), ...zhVerbPool.general]);
  }

  if ((pos.includes("形容词") || pos.includes("adj")) && !nounGloss) {
    return pickVariant(w, [
      {
        sentence: `刚来到这里，我就觉得周围的气氛非常${w}。`,
        reading: py ? `Gāng láidào zhèlǐ, wǒ jiù juéde zhōuwéi de qìfēn fēicháng ${py}.` : "",
        translationVi: `Vừa tới đây, tôi đã cảm thấy bầu không khí xung quanh thật sự rất ${glossLow}.`,
      },
      {
        sentence: `听完大家的分享，我觉得这件事比想象中更${w}。`,
        reading: py ? `Tīngwán dàjiā de fēnxiǎng, wǒ juéde zhè jiàn shì bǐ xiǎngxiàng zhōng gèng ${py}.` : "",
        translationVi: `Nghe xong chia sẻ của mọi người, tôi thấy việc này còn ${glossLow} hơn mình tưởng.`,
      },
    ]);
  }

  const zhNounPool = {
    business: [
      { sentence: `在季度商业会议上，团队详细讨论了关于${w}的方案。`, reading: py ? `Zài jìdù shāngyè huìyì shàng, tuánduì xiángxì tǎolùnle guānyú ${py} de fāng'àn.` : "", translationVi: `Trong cuộc họp kinh doanh quý, đội ngũ đã thảo luận chi tiết phương án về ${glossLow}.` },
      { sentence: `这份年度市场报告重点分析了${w}的发展趋势。`, reading: py ? `Zhè fèn niándù shìchǎng bàogào zhòngdiǎn fēnxīle ${py} de fāzhǎn qūshì.` : "", translationVi: `Bản báo cáo thị trường năm nay tập trung phân tích xu hướng phát triển của ${glossLow}.` },
    ],
    medical: [
      { sentence: `医生耐心地向患者讲解了与${w}相关的健康知识。`, reading: py ? `Yīshēng nàixīn de xiàng huànzhě jiǎngjiěle yǔ ${py} xiāngguān de jiànkāng zhīshi.` : "", translationVi: `Bác sĩ kiên nhẫn giải thích cho bệnh nhân các kiến thức sức khỏe liên quan tới ${glossLow}.` },
      { sentence: `现代医学对${w}的研究近年来取得了重要进展。`, reading: py ? `Xiàndài yīxué duì ${py} de yánjiū jìnnián lái qǔdéle zhòngyào jìnzhǎn.` : "", translationVi: `Những năm gần đây, y học hiện đại đã đạt nhiều tiến bộ quan trọng trong nghiên cứu về ${glossLow}.` },
    ],
    tech: [
      { sentence: `科研团队今年发表了一份深入研究${w}的最新报告。`, reading: py ? `Kēyán tuánduì jīnnián fābiǎole yí fèn shēnrù yánjiū ${py} de zuìxīn bàogào.` : "", translationVi: `Nhóm nghiên cứu khoa học năm nay đã công bố báo cáo mới nhất đi sâu tìm hiểu về ${glossLow}.` },
      { sentence: `随着科技进步，${w}在日常生活中的应用越来越广泛。`, reading: py ? `Suízhe kējì jìnbù, ${py} zài rìcháng shēnghuó zhōng de yìngyòng yuèláiyuè guǎngfàn.` : "", translationVi: `Cùng với tiến bộ công nghệ, ứng dụng của ${glossLow} trong đời sống ngày càng rộng rãi.` },
    ],
    env: [
      { sentence: `环保专家在讲座中特别强调了保护${w}的重要性。`, reading: py ? `Huánbǎo zhuānjiā zài jiǎngzuò zhōng tèbié qiángdiàole bǎohù ${py} de zhòngyàoxìng.` : "", translationVi: `Chuyên gia môi trường đặc biệt nhấn mạnh tầm quan trọng của ${glossLow} trong buổi tọa đàm.` },
    ],
    law: [
      { sentence: `今天的新闻报道详细解读了关于${w}的新政策。`, reading: py ? `Jīntiān de xīnwén bàodào xiángxì jiědúle guānyú ${py} de xīn zhèngcè.` : "", translationVi: `Bản tin thời sự hôm nay đã phân tích chi tiết chính sách mới liên quan đến ${glossLow}.` },
      { sentence: `相关部门正在认真完善有关${w}的管理规定。`, reading: py ? `Xiāngguān bùmén zhèngzài rènzhēn wánshàn yǒuguān ${py} de guǎnlǐ guīdìng.` : "", translationVi: `Các cơ quan liên quan đang nghiêm túc hoàn thiện quy định quản lý về ${glossLow}.` },
    ],
    culture: [
      { sentence: `去当地旅行时，游客们常常会对那里的${w}留下深刻印象。`, reading: py ? `Qù dāngdì lǚxíng shí, yóukèmen chángcháng huì duì nàlǐ de ${py} liúxià shēnkè yìnxiàng.` : "", translationVi: `Khi đi du lịch tại địa phương, du khách thường rất ấn tượng với ${glossLow} ở nơi đó.` },
      { sentence: `博物馆里的专题展厅生动介绍了${w}的历史渊源。`, reading: py ? `Bówùguǎn lǐ de zhuāntí zhǎntīng shēngdòng jièshàole ${py} de lìshǐ yuānyuán.` : "", translationVi: `Phòng trưng bày chuyên đề trong bảo tàng giới thiệu sinh động nguồn gốc lịch sử của ${glossLow}.` },
    ],
    general: [
      { sentence: `我在刚才读的文章里看到了关于${w}的详细介绍。`, reading: py ? `Wǒ zài gāngcái dú de wénzhāng lǐ kàndàole guānyú ${py} de xiángxì jièshào.` : "", translationVi: `Trong bài viết vừa đọc, tôi thấy phần giới thiệu khá chi tiết về ${glossLow}.` },
      { sentence: `大家一起聊天的时候，正好提到了${w}。`, reading: py ? `Dàjiā yìqǐ liáotiān de shíhou, zhènghǎo tídàole ${py}.` : "", translationVi: `Lúc mọi người trò chuyện cùng nhau vừa hay có nhắc đến ${glossLow}.` },
      { sentence: `这次交流让我对${w}有了更清晰的认识。`, reading: py ? `Zhè cì jiāoliú ràng wǒ duì ${py} yǒule gèng qīngxī de rènshi.` : "", translationVi: `Buổi trao đổi lần này giúp tôi hiểu rõ ràng hơn nhiều về ${glossLow}.` },
    ],
  };

  return pickVariant(w, zhNounPool[domain] || zhNounPool.general);
}

function buildKoreanExample(item, glossLow) {
  const w = (item.word || "").trim();
  const rom = (item.phonetic || "").trim();
  const pos = (item.partOfSpeech || "").toLowerCase();
  const nounGloss = looksLikeViNounGloss(glossLow);

  if ((pos.includes("형용사") || pos.includes("adj")) && w.endsWith("다") && !nounGloss) {
    const stem = w.slice(0, -1);
    const v = pickVariant(w, [
      {
        sentence: `직접 경험해 보니 생각보다 훨씬 ${stem}다고 느꼈어요.`,
        reading: rom ? `Jikjeop gyeongheomhae boni saenggakboda hwolssin (${rom}) neukkyeosseoyo.` : "",
        translationVi: `Tự mình trải nghiệm rồi mới thấy điều này thật sự ${glossLow} hơn mình nghĩ.`,
      },
      {
        sentence: `주변 친구들도 이곳이 참 ${stem}다고 이야기해요.`,
        reading: rom ? `Jubyeon chingudeuldo igosi cham (${rom}) iyagihaeyo.` : "",
        translationVi: `Bạn bè xung quanh cũng hay nhận xét rằng nơi này rất ${glossLow}.`,
      },
    ]);
    return v;
  }

  if (
    !nounGloss &&
    (pos.includes("동사") || pos.includes("verb") || (w.endsWith("다") && w.length >= 2 && !pos.includes("noun") && !pos.includes("명사")))
  ) {
    const neunStem = koVerbNeunStem(w);
    const stem = w.endsWith("다") ? w.slice(0, -1) : w;
    const v = pickVariant(w, [
      {
        sentence: `매일 조금씩 ${neunStem}는 습관을 들이면 큰 도움이 돼요.`,
        reading: rom ? `Maeil jogeumssik (${rom}) seupgwaneul deurimyeon keun doumi dwaeyo.` : "",
        translationVi: `Rèn thói quen ${glossLow} một chút mỗi ngày sẽ mang lại hiệu quả rất lớn.`,
      },
      {
        sentence: `이번 주말에는 시간을 내서 차분하게 ${stem}기 위해 노력할 거예요.`,
        reading: rom ? `Ibeon jumareneun siganeul naeseo chabunhage (${rom}) noryeokhal geoyeyo.` : "",
        translationVi: `Cuối tuần này tôi sẽ dành thời gian thong thả để cố gắng ${glossLow}.`,
      },
      {
        sentence: `함께 ${neunStem}는 시간이 생각보다 훨씬 즐거웠어요.`,
        reading: rom ? `Hamkke (${rom}) sigani saenggakboda hwolssin jeulgeowosseoyo.` : "",
        translationVi: `Khoảng thời gian cùng nhau ${glossLow} thú vị hơn nhiều so với mình tưởng.`,
      },
    ]);
    return v;
  }

  const pTopic = koTopicParticle(w);
  const pObj = koObjectParticle(w);

  const v = pickVariant(w, [
    {
      sentence: `오늘 읽은 기사에서 ${w}에 관한 흥미로운 이야기를 보았어요.`,
      reading: rom ? `Oneul ilgeun gisaeseo ${rom}-e gwanhan heungmiroun iyagireul boasseoyo.` : "",
      translationVi: `Trong bài báo đọc hôm nay, tôi thấy một thông tin rất thú vị về ${glossLow}.`,
    },
    {
      sentence: `친구와 카페에서 대화하다가 ${w} 이야기가 자연스럽게 나왔어요.`,
      reading: rom ? `Chinguwa kape-eseo daehwahadaga ${rom} iyagiga jayeonseureopge nawasseoyo.` : "",
      translationVi: `Lúc trò chuyện với bạn ở quán cà phê, chúng tôi tình cờ nhắc đến ${glossLow}.`,
    },
    {
      sentence: `수업 시간에 ${w}${pTopic} 어떤 의미가 있는지 함께 알아보았어요.`,
      reading: rom ? `Sueop sigane ${rom} eotteon uimiga inneunji hamkke araboasseoyo.` : "",
      translationVi: `Trong giờ học, cả lớp đã cùng nhau tìm hiểu kỹ hơn về ${glossLow}.`,
    },
    {
      sentence: `평소에 ${w}${pObj} 떠올릴 때마다 새로운 생각이 들어요.`,
      reading: rom ? `Pyeongsoe ${rom} tteoollil ttaemada saeroun saenggagi deureoyo.` : "",
      translationVi: `Mỗi khi nghĩ đến ${glossLow}, tôi lại nảy ra thêm nhiều suy nghĩ mới.`,
    },
  ]);
  return v;
}

function buildGermanExample(item, glossLow) {
  const rawW = (item.word || "").trim();
  const cleanW = cleanGermanWord(rawW);
  const bareDe = cleanW.replace(/^(der\/die|der|die|das|ein|eine)\s+/i, "").trim();
  const bareLow = bareDe.toLowerCase();
  const pos = (item.partOfSpeech || "").toLowerCase();
  const nounGloss = looksLikeViNounGloss(glossLow);

  const isLowercase =
    bareDe.length > 0 && bareDe[0] === bareDe[0].toLowerCase() && bareDe[0] !== bareDe[0].toUpperCase();

  // Common German adjectives FIRST (alt, neu, gut, groß...)
  if (
    !nounGloss &&
    (DE_COMMON_ADJS.has(bareLow) ||
      pos.includes("adj") ||
      pos.includes("adv") ||
      (isLowercase && !DE_FUNCTION_WORDS.has(bareLow) && !/(?:en|eln|ern)$/.test(bareLow)))
  ) {
    const v = pickVariant(bareDe, [
      {
        sentence: `Auf den ersten Blick wirkt das Ganze wirklich ${bareDe}.`,
        translationVi: `Ngay từ cái nhìn đầu tiên, mọi thứ trông thật sự rất ${glossLow}.`,
      },
      {
        sentence: `Nach dem Gespräch fanden alle die Idee erstaunlich ${bareDe}.`,
        translationVi: `Sau cuộc trao đổi, mọi người đều thấy ý tưởng đó ${glossLow} đến bất ngờ.`,
      },
    ]);
    return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
  }

  // Function words (conjunctions, prepositions, particles)
  if (DE_FUNCTION_WORDS.has(bareLow) || pos.includes("conj") || pos.includes("prep") || pos.includes("konj") || pos.includes("präp")) {
    return {
      sentence: `Das Wort „${bareDe}“ verbindet deutsche Sätze besonders flüssig.`,
      reading: "",
      translationVi: `Từ “${glossLow}” giúp nối các câu tiếng Đức lại với nhau thật trôi chảy.`,
    };
  }

  // Verbs (both regular & separable work cleanly with Modal + Infinitiv!)
  const looksLikeVerb =
    !nounGloss &&
    (pos.includes("trennbares") ||
      pos.includes("verb") ||
      (isLowercase && /(?:en|eln|ern)$/.test(bareLow)));

  if (looksLikeVerb) {
    const v = pickVariant(bareDe, [
      {
        sentence: `In dieser Situation kann man ganz entspannt ${bareDe}.`,
        translationVi: `Trong tình huống này, bạn có thể hoàn toàn thoải mái ${glossLow}.`,
      },
      {
        sentence: `Am Wochenende möchten wir uns endlich Zeit nehmen und ${bareDe}.`,
        translationVi: `Cuối tuần này chúng tôi muốn dành thời gian để ${glossLow}.`,
      },
      {
        sentence: `Mit etwas Geduld kann jeder Schritt für Schritt ${bareDe}.`,
        translationVi: `Chỉ cần thêm chút kiên nhẫn, ai cũng có thể từng bước ${glossLow}.`,
      },
    ]);
    return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
  }

  // Nouns (clean Akkusativ handling!)
  const hasArt = /^(der|die|das)\s+/i.test(cleanW);
  const akk = hasArt ? germanToAkkusativ(cleanW) : bareDe;

  const v = pickVariant(bareDe, [
    {
      sentence: `In dem neuen Artikel geht es ausführlich um ${akk}.`,
      translationVi: `Bài viết mới này đề cập rất chi tiết về ${glossLow}.`,
    },
    {
      sentence: `Heute Nachmittag haben wir im Kurs kurz über ${akk} gesprochen.`,
      translationVi: `Chiều nay trên lớp, chúng tôi đã trao đổi ngắn gọn về ${glossLow}.`,
    },
    {
      sentence: `Während unseres Gesprächs kamen wir zufällig auf ${akk} zu sprechen.`,
      translationVi: `Trong lúc trò chuyện, chúng tôi tình cờ nhắc đến ${glossLow}.`,
    },
    {
      sentence: `Sie hat sich eine kleine Notiz über ${akk} aufgeschrieben.`,
      translationVi: `Cô ấy đã ghi chú ngắn gọn về ${glossLow} vào sổ tay.`,
    },
  ]);
  return { sentence: v.sentence, reading: "", translationVi: v.translationVi };
}

export function buildWordMatchedExample(lang, item) {
  const gloss = cleanVietnameseGloss(item.meaningVi);
  const glossLow = lowerFirstVi(gloss);

  if (lang === "en") return buildEnglishExample(item, glossLow);
  if (lang === "zh") return buildChineseExample(item, glossLow);
  if (lang === "ko") return buildKoreanExample(item, glossLow);
  return buildGermanExample(item, glossLow);
}
