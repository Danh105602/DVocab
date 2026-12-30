import type { LanguageCode } from "@/lib/types";
import { EN_TYPING_UNITS_EXTRA } from "@/data/typing/en";
import { ZH_TYPING_UNITS_EXTRA } from "@/data/typing/zh";
import { KO_TYPING_UNITS_EXTRA } from "@/data/typing/ko";
import { DE_TYPING_UNITS_EXTRA } from "@/data/typing/de";

export type TypingPosTag =
  | "pronoun"
  | "verb"
  | "article"
  | "noun"
  | "adj"
  | "adv"
  | "prep"
  | "conj"
  | "particle"
  | "num";

export interface TypingToken {
  text: string;
  phonetic: string;
  pos: TypingPosTag;
  meaning: string;
}

export interface TypingStep {
  id: string;
  stage: "word" | "phrase" | "sentence";
  promptVi: string;
  target: string;
  punctuation?: string;
  tokens: TypingToken[];
  grammarNote?: string;
}

export interface TypingUnit {
  id: string;
  languageCode: LanguageCode;
  levelTag: string;
  title: string;
  subtitle: string;
  steps: TypingStep[];
}

export const POS_BADGE_META: Record<
  TypingPosTag,
  { label: string; bg: string; border: string; text: string }
> = {
  pronoun: { label: "Đại", bg: "bg-purple-500/15", border: "border-purple-400/45", text: "text-purple-300" },
  verb: { label: "Động", bg: "bg-emerald-500/15", border: "border-emerald-400/45", text: "text-emerald-300" },
  article: { label: "Mạo", bg: "bg-amber-500/15", border: "border-amber-400/45", text: "text-amber-300" },
  noun: { label: "Danh", bg: "bg-blue-500/15", border: "border-blue-400/45", text: "text-blue-300" },
  adj: { label: "Tính", bg: "bg-pink-500/15", border: "border-pink-400/45", text: "text-pink-300" },
  adv: { label: "Trạng", bg: "bg-teal-500/15", border: "border-teal-400/45", text: "text-teal-300" },
  prep: { label: "Giới", bg: "bg-orange-500/15", border: "border-orange-400/45", text: "text-orange-300" },
  conj: { label: "Liên", bg: "bg-violet-500/15", border: "border-violet-400/45", text: "text-violet-300" },
  particle: { label: "Trợ", bg: "bg-cyan-500/15", border: "border-cyan-400/45", text: "text-cyan-300" },
  num: { label: "Số", bg: "bg-rose-500/15", border: "border-rose-400/45", text: "text-rose-300" },
};

const BASE_SENTENCE_TYPING_UNITS: TypingUnit[] = [
  // ==================== ENGLISH ====================
  {
    id: "en-a1-u1",
    languageCode: "en",
    levelTag: "A1",
    title: "Unit 1 · Nền tảng A1 — Sở hữu & Mạo từ a / an",
    subtitle: "Xếp tầng 3 bước: Từ đơn → Cụm từ → Câu hoàn chỉnh với động từ have",
    steps: [
      {
        id: "en-1-1",
        stage: "word",
        promptVi: "tôi",
        target: "I",
        tokens: [{ text: "I", phonetic: "aɪ", pos: "pronoun", meaning: "tôi" }],
      },
      {
        id: "en-1-2",
        stage: "word",
        promptVi: "có",
        target: "have",
        tokens: [{ text: "have", phonetic: "hæv", pos: "verb", meaning: "có" }],
      },
      {
        id: "en-1-3",
        stage: "phrase",
        promptVi: "một cây bút",
        target: "a pen",
        tokens: [
          { text: "a", phonetic: "ə", pos: "article", meaning: "một" },
          { text: "pen", phonetic: "pen", pos: "noun", meaning: "cây bút" },
        ],
        grammarNote: "Dùng mạo từ 'a' trước danh từ số ít bắt đầu bằng âm phụ âm (/p/ trong pen).",
      },
      {
        id: "en-1-4",
        stage: "sentence",
        promptVi: "Tôi có một cây bút.",
        target: "I have a pen",
        punctuation: ".",
        tokens: [
          { text: "I", phonetic: "aɪ", pos: "pronoun", meaning: "tôi" },
          { text: "have", phonetic: "hæv", pos: "verb", meaning: "có" },
          { text: "a", phonetic: "ə", pos: "article", meaning: "một" },
          { text: "pen", phonetic: "pen", pos: "noun", meaning: "cây bút" },
        ],
        grammarNote: "Thì hiện tại đơn: chủ ngữ 'I' đi với động từ nguyên thể 'have' (không chia thành 'has').",
      },
      {
        id: "en-1-5",
        stage: "phrase",
        promptVi: "một quả táo",
        target: "an apple",
        tokens: [
          { text: "an", phonetic: "ən", pos: "article", meaning: "một" },
          { text: "apple", phonetic: "ˈæpl", pos: "noun", meaning: "quả táo" },
        ],
        grammarNote: "Dùng 'an' trước danh từ số ít bắt đầu bằng âm nguyên âm (a, e, i, o, u → /æ/ trong apple).",
      },
      {
        id: "en-1-6",
        stage: "sentence",
        promptVi: "Tôi có một quả táo và một cây bút.",
        target: "I have an apple and a pen",
        punctuation: ".",
        tokens: [
          { text: "I", phonetic: "aɪ", pos: "pronoun", meaning: "tôi" },
          { text: "have", phonetic: "hæv", pos: "verb", meaning: "có" },
          { text: "an", phonetic: "ən", pos: "article", meaning: "một" },
          { text: "apple", phonetic: "ˈæpl", pos: "noun", meaning: "quả táo" },
          { text: "and", phonetic: "ænd", pos: "conj", meaning: "và" },
          { text: "a", phonetic: "ə", pos: "article", meaning: "một" },
          { text: "pen", phonetic: "pen", pos: "noun", meaning: "cây bút" },
        ],
        grammarNote: "Liên từ 'and' nối hai cụm danh từ song song: 'an apple' + 'a pen'.",
      },
    ],
  },
  {
    id: "en-a2-u2",
    languageCode: "en",
    levelTag: "A2",
    title: "Unit 2 · Giao tiếp A2 — Thói quen & Lịch trình hằng ngày",
    subtitle: "Luyện trạng từ tần suất, giới từ thời gian và câu giao tiếp tự nhiên",
    steps: [
      {
        id: "en-2-1",
        stage: "word",
        promptVi: "luôn luôn",
        target: "always",
        tokens: [{ text: "always", phonetic: "ˈɔːlweɪz", pos: "adv", meaning: "luôn luôn" }],
      },
      {
        id: "en-2-2",
        stage: "phrase",
        promptVi: "uống cà phê nóng",
        target: "drink hot coffee",
        tokens: [
          { text: "drink", phonetic: "drɪŋk", pos: "verb", meaning: "uống" },
          { text: "hot", phonetic: "hɒt", pos: "adj", meaning: "nóng" },
          { text: "coffee", phonetic: "ˈkɒfi", pos: "noun", meaning: "cà phê" },
        ],
        grammarNote: "Tính từ 'hot' luôn đứng TRƯỚC danh từ 'coffee' trong tiếng Anh.",
      },
      {
        id: "en-2-3",
        stage: "sentence",
        promptVi: "Cô ấy luôn uống cà phê nóng vào buổi sáng.",
        target: "She always drinks hot coffee in the morning",
        punctuation: ".",
        tokens: [
          { text: "She", phonetic: "ʃiː", pos: "pronoun", meaning: "cô ấy" },
          { text: "always", phonetic: "ˈɔːlweɪz", pos: "adv", meaning: "luôn luôn" },
          { text: "drinks", phonetic: "drɪŋks", pos: "verb", meaning: "uống" },
          { text: "hot", phonetic: "hɒt", pos: "adj", meaning: "nóng" },
          { text: "coffee", phonetic: "ˈkɒfi", pos: "noun", meaning: "cà phê" },
          { text: "in", phonetic: "ɪn", pos: "prep", meaning: "vào" },
          { text: "the", phonetic: "ðə", pos: "article", meaning: "(mạo từ)" },
          { text: "morning", phonetic: "ˈmɔːrnɪŋ", pos: "noun", meaning: "buổi sáng" },
        ],
        grammarNote: "Chủ ngữ ngôi 3 số ít ('She') thêm '-s' vào động từ ('drinks'). Trạng từ 'always' đứng trước động từ thường.",
      },
      {
        id: "en-2-4",
        stage: "sentence",
        promptVi: "Chúng tôi đi làm bằng tàu điện ngầm mỗi ngày.",
        target: "We go to work by subway every day",
        punctuation: ".",
        tokens: [
          { text: "We", phonetic: "wiː", pos: "pronoun", meaning: "chúng tôi" },
          { text: "go", phonetic: "ɡoʊ", pos: "verb", meaning: "đi" },
          { text: "to", phonetic: "tuː", pos: "prep", meaning: "tới" },
          { text: "work", phonetic: "wɜːrk", pos: "noun", meaning: "chỗ làm" },
          { text: "by", phonetic: "baɪ", pos: "prep", meaning: "bằng" },
          { text: "subway", phonetic: "ˈsʌbweɪ", pos: "noun", meaning: "tàu điện ngầm" },
          { text: "every", phonetic: "ˈevri", pos: "adj", meaning: "mỗi" },
          { text: "day", phonetic: "deɪ", pos: "noun", meaning: "ngày" },
        ],
        grammarNote: "Dùng 'by + phương tiện' (không dùng mạo từ a/the ở giữa: by subway, by bus).",
      },
    ],
  },
  {
    id: "en-b1-u3",
    languageCode: "en",
    levelTag: "B1",
    title: "Unit 3 · Trung cấp B1 — Học thuật & Công sở",
    subtitle: "Luyện cấu trúc câu ghép, mệnh đề mục đích và từ vựng B1–IELTS",
    steps: [
      {
        id: "en-3-1",
        stage: "phrase",
        promptVi: "cải thiện kỹ năng tiếng Anh của tôi",
        target: "improve my English skills",
        tokens: [
          { text: "improve", phonetic: "ɪmˈpruːv", pos: "verb", meaning: "cải thiện" },
          { text: "my", phonetic: "maɪ", pos: "pronoun", meaning: "của tôi" },
          { text: "English", phonetic: "ˈɪŋɡlɪʃ", pos: "adj", meaning: "tiếng Anh" },
          { text: "skills", phonetic: "skɪlz", pos: "noun", meaning: "các kỹ năng" },
        ],
      },
      {
        id: "en-3-2",
        stage: "sentence",
        promptVi: "Tôi luyện tập mỗi ngày để cải thiện kỹ năng tiếng Anh của mình.",
        target: "I practice every day to improve my English skills",
        punctuation: ".",
        tokens: [
          { text: "I", phonetic: "aɪ", pos: "pronoun", meaning: "tôi" },
          { text: "practice", phonetic: "ˈpræktɪs", pos: "verb", meaning: "luyện tập" },
          { text: "every", phonetic: "ˈevri", pos: "adj", meaning: "mỗi" },
          { text: "day", phonetic: "deɪ", pos: "noun", meaning: "ngày" },
          { text: "to", phonetic: "tuː", pos: "prep", meaning: "để" },
          { text: "improve", phonetic: "ɪmˈpruːv", pos: "verb", meaning: "cải thiện" },
          { text: "my", phonetic: "maɪ", pos: "pronoun", meaning: "của mình" },
          { text: "English", phonetic: "ˈɪŋɡlɪʃ", pos: "adj", meaning: "tiếng Anh" },
          { text: "skills", phonetic: "skɪlz", pos: "noun", meaning: "kỹ năng" },
        ],
        grammarNote: "Cấu trúc 'to + V-nguyên thể' diễn đạt mục đích ('để cải thiện').",
      },
      {
        id: "en-3-3",
        stage: "sentence",
        promptVi: "Mặc dù dự án khó, cả nhóm đã hoàn thành đúng hạn.",
        target: "Although the project was hard the team finished on time",
        punctuation: ".",
        tokens: [
          { text: "Although", phonetic: "ɔːlˈðoʊ", pos: "conj", meaning: "mặc dù" },
          { text: "the", phonetic: "ðə", pos: "article", meaning: "(mạo từ)" },
          { text: "project", phonetic: "ˈprɒdʒekt", pos: "noun", meaning: "dự án" },
          { text: "was", phonetic: "wɒz", pos: "verb", meaning: "đã là" },
          { text: "hard", phonetic: "hɑːrd", pos: "adj", meaning: "khó" },
          { text: "the", phonetic: "ðə", pos: "article", meaning: "(mạo từ)" },
          { text: "team", phonetic: "tiːm", pos: "noun", meaning: "nhóm" },
          { text: "finished", phonetic: "ˈfɪnɪʃt", pos: "verb", meaning: "đã hoàn thành" },
          { text: "on", phonetic: "ɒn", pos: "prep", meaning: "đúng" },
          { text: "time", phonetic: "taɪm", pos: "noun", meaning: "thời hạn" },
        ],
        grammarNote: "Trong tiếng Anh khi đã dùng 'Although' thì KHÔNG dùng thêm 'but' ở vế sau.",
      },
    ],
  },

  // ==================== CHINESE ====================
  {
    id: "zh-hsk1-u1",
    languageCode: "zh",
    levelTag: "HSK 1",
    title: "Unit 1 · HSK 1 — Sở hữu (有) & Lượng từ cơ bản",
    subtitle: "Xếp tầng 3 bước tiếng Trung: Hán tự + Pinyin + phân tích từ loại",
    steps: [
      {
        id: "zh-1-1",
        stage: "word",
        promptVi: "tôi",
        target: "我",
        tokens: [{ text: "我", phonetic: "wǒ", pos: "pronoun", meaning: "tôi" }],
      },
      {
        id: "zh-1-2",
        stage: "word",
        promptVi: "có",
        target: "有",
        tokens: [{ text: "有", phonetic: "yǒu", pos: "verb", meaning: "có" }],
      },
      {
        id: "zh-1-3",
        stage: "phrase",
        promptVi: "một quả táo",
        target: "一个苹果",
        tokens: [
          { text: "一个", phonetic: "yí gè", pos: "num", meaning: "một quả (số từ + lượng từ)" },
          { text: "苹果", phonetic: "píngguǒ", pos: "noun", meaning: "táo" },
        ],
        grammarNote: "Tiếng Trung bắt buộc có lượng từ giữa số từ và danh từ: 一 (một) + 个 (quả/cái) + 苹果 (táo).",
      },
      {
        id: "zh-1-4",
        stage: "sentence",
        promptVi: "Tôi có một quả táo.",
        target: "我有一个苹果",
        punctuation: "。",
        tokens: [
          { text: "我", phonetic: "wǒ", pos: "pronoun", meaning: "tôi" },
          { text: "有", phonetic: "yǒu", pos: "verb", meaning: "có" },
          { text: "一个", phonetic: "yí gè", pos: "num", meaning: "một quả" },
          { text: "苹果", phonetic: "píngguǒ", pos: "noun", meaning: "táo" },
        ],
        grammarNote: "Cấu trúc S + 有 + Số từ + Lượng từ + Danh từ. Chú ý biến điệu: 一 đứng trước thanh 4 đọc thành yí.",
      },
      {
        id: "zh-1-5",
        stage: "sentence",
        promptVi: "Tôi thích học tiếng Trung mỗi ngày.",
        target: "我每天喜欢学汉语",
        punctuation: "。",
        tokens: [
          { text: "我", phonetic: "wǒ", pos: "pronoun", meaning: "tôi" },
          { text: "每天", phonetic: "měitiān", pos: "adv", meaning: "mỗi ngày" },
          { text: "喜欢", phonetic: "xǐhuan", pos: "verb", meaning: "thích" },
          { text: "学", phonetic: "xué", pos: "verb", meaning: "học" },
          { text: "汉语", phonetic: "Hànyǔ", pos: "noun", meaning: "tiếng Trung" },
        ],
        grammarNote: "Trạng ngữ chỉ thời gian ('每天' — mỗi ngày) luôn đứng TRƯỚC động từ chính ('喜欢').",
      },
    ],
  },
  {
    id: "zh-hsk2-u2",
    languageCode: "zh",
    levelTag: "HSK 2",
    title: "Unit 2 · HSK 2 — Gọi đồ ăn & Cấu trúc 虽然…但是…",
    subtitle: "Luyện đặt món và câu phức giao tiếp thông dụng tiếng Trung",
    steps: [
      {
        id: "zh-2-1",
        stage: "phrase",
        promptVi: "một ly cà phê nóng",
        target: "一杯热咖啡",
        tokens: [
          { text: "一杯", phonetic: "yì bēi", pos: "num", meaning: "một ly" },
          { text: "热", phonetic: "rè", pos: "adj", meaning: "nóng" },
          { text: "咖啡", phonetic: "kāfēi", pos: "noun", meaning: "cà phê" },
        ],
        grammarNote: "Lượng từ cho đồ uống trong cốc/ly là 杯 (bēi). Tính từ đơn âm tiết 热 đứng trực tiếp trước danh từ.",
      },
      {
        id: "zh-2-2",
        stage: "sentence",
        promptVi: "Tôi muốn một ly cà phê nóng.",
        target: "我要一杯热咖啡",
        punctuation: "。",
        tokens: [
          { text: "我", phonetic: "wǒ", pos: "pronoun", meaning: "tôi" },
          { text: "要", phonetic: "yào", pos: "verb", meaning: "muốn / gọi" },
          { text: "一杯", phonetic: "yì bēi", pos: "num", meaning: "một ly" },
          { text: "热", phonetic: "rè", pos: "adj", meaning: "nóng" },
          { text: "咖啡", phonetic: "kāfēi", pos: "noun", meaning: "cà phê" },
        ],
        grammarNote: "Trong quán ăn/cà phê, dùng '我要...' (Wǒ yào...) là cách gọi món tự nhiên và ngắn gọn nhất.",
      },
      {
        id: "zh-2-3",
        stage: "sentence",
        promptVi: "Tuy chữ Hán hơi khó nhưng rất thú vị.",
        target: "虽然汉字有点难但是很有意思",
        punctuation: "。",
        tokens: [
          { text: "虽然", phonetic: "suīrán", pos: "conj", meaning: "tuy rằng" },
          { text: "汉字", phonetic: "Hànzì", pos: "noun", meaning: "chữ Hán" },
          { text: "有点", phonetic: "yǒudiǎn", pos: "adv", meaning: "hơi" },
          { text: "难", phonetic: "nán", pos: "adj", meaning: "khó" },
          { text: "但是", phonetic: "dànshì", pos: "conj", meaning: "nhưng" },
          { text: "很", phonetic: "hěn", pos: "adv", meaning: "rất" },
          { text: "有意思", phonetic: "yǒuyìsi", pos: "adj", meaning: "thú vị" },
        ],
        grammarNote: "Khác với tiếng Anh, tiếng Trung dùng cặp '虽然...但是...' đi cùng nhau trong cùng một câu!",
      },
    ],
  },

  // ==================== KOREAN ====================
  {
    id: "ko-topik1-u1",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    title: "Unit 1 · TOPIK 1 — Giới thiệu & Cấu trúc -이/가 있어요",
    subtitle: "Xếp tầng 3 bước tiếng Hàn: Hangul + Romanization + tiểu từ chủ ngữ",
    steps: [
      {
        id: "ko-1-1",
        stage: "word",
        promptVi: "tôi (kính ngữ)",
        target: "저는",
        tokens: [{ text: "저는", phonetic: "jeo-neun", pos: "pronoun", meaning: "tôi (+ tiểu từ chủ đề 는)" }],
      },
      {
        id: "ko-1-2",
        stage: "word",
        promptVi: "quả táo",
        target: "사과",
        tokens: [{ text: "사과", phonetic: "sa-gwa", pos: "noun", meaning: "quả táo" }],
      },
      {
        id: "ko-1-3",
        stage: "phrase",
        promptVi: "có quả táo",
        target: "사과가 있어요",
        tokens: [
          { text: "사과가", phonetic: "sa-gwa-ga", pos: "noun", meaning: "quả táo (+ 가)" },
          { text: "있어요", phonetic: "i-sseo-yo", pos: "verb", meaning: "có" },
        ],
        grammarNote: "사과 không có phụ âm cuối (batchim) nên gắn tiểu từ -가 trước 있어요.",
      },
      {
        id: "ko-1-4",
        stage: "sentence",
        promptVi: "Tôi có một quả táo.",
        target: "저는 사과가 있어요",
        punctuation: ".",
        tokens: [
          { text: "저는", phonetic: "jeo-neun", pos: "pronoun", meaning: "tôi" },
          { text: "사과가", phonetic: "sa-gwa-ga", pos: "noun", meaning: "quả táo" },
          { text: "있어요", phonetic: "i-sseo-yo", pos: "verb", meaning: "có" },
        ],
        grammarNote: "Trật tự câu tiếng Hàn là S + O + V (Động từ 있어요 luôn đứng cuối câu).",
      },
      {
        id: "ko-1-5",
        stage: "sentence",
        promptVi: "Tôi học tiếng Hàn mỗi ngày.",
        target: "저는 매일 한국어를 공부해요",
        punctuation: ".",
        tokens: [
          { text: "저는", phonetic: "jeo-neun", pos: "pronoun", meaning: "tôi" },
          { text: "매일", phonetic: "mae-il", pos: "adv", meaning: "mỗi ngày" },
          { text: "한국어를", phonetic: "han-gu-geo-reul", pos: "noun", meaning: "tiếng Hàn (+ 를)" },
          { text: "공부해요", phonetic: "gong-bu-hae-yo", pos: "verb", meaning: "học" },
        ],
        grammarNote: "Tân ngữ 한국어 không có batchim nên gắn tiểu từ tân ngữ -를 trước động từ 공부해요.",
      },
    ],
  },
  {
    id: "ko-topik2-u2",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    title: "Unit 2 · TOPIK 2 — Quán cà phê & Lịch hẹn cuối tuần",
    subtitle: "Luyện cấu trúc gọi món (-주세요) và kế hoạch (-(으)ㄹ 거예요)",
    steps: [
      {
        id: "ko-2-1",
        stage: "phrase",
        promptVi: "cho tôi một ly cà phê đá",
        target: "아이스 커피 한 잔 주세요",
        tokens: [
          { text: "아이스", phonetic: "a-i-seu", pos: "adj", meaning: "đá / lạnh" },
          { text: "커피", phonetic: "keo-pi", pos: "noun", meaning: "cà phê" },
          { text: "한", phonetic: "han", pos: "num", meaning: "một" },
          { text: "잔", phonetic: "jan", pos: "particle", meaning: "ly / tách" },
          { text: "주세요", phonetic: "ju-se-yo", pos: "verb", meaning: "làm ơn cho tôi" },
        ],
        grammarNote: "Số thuần Hàn 하나 đứng trước danh từ chỉ đơn vị 잔 (ly) rút gọn thành 한.",
      },
      {
        id: "ko-2-2",
        stage: "sentence",
        promptVi: "Cuối tuần này tôi sẽ gặp bạn ở Seoul.",
        target: "이번 주말에 서울에서 친구를 만날 거예요",
        punctuation: ".",
        tokens: [
          { text: "이번", phonetic: "i-beon", pos: "adj", meaning: "lần này" },
          { text: "주말에", phonetic: "ju-ma-re", pos: "noun", meaning: "vào cuối tuần" },
          { text: "서울에서", phonetic: "seo-u-re-seo", pos: "noun", meaning: "tại Seoul" },
          { text: "친구를", phonetic: "chin-gu-reul", pos: "noun", meaning: "bạn" },
          { text: "만날", phonetic: "man-nal", pos: "verb", meaning: "gặp (+ ㄹ)" },
          { text: "거예요", phonetic: "geo-ye-yo", pos: "particle", meaning: "sẽ (dự định)" },
        ],
        grammarNote: "Dùng -에서 sau địa điểm khi diễn tả hành động xảy ra tại đó ('gặp bạn TẠI Seoul').",
      },
    ],
  },

  // ==================== GERMAN ====================
  {
    id: "de-a1-u1",
    languageCode: "de",
    levelTag: "A1",
    title: "Unit 1 · Goethe A1 — Động từ haben & Cách Akkusativ",
    subtitle: "Xếp tầng 3 bước tiếng Đức: Nắm chắc mạo từ einen / eine / ein và IPA",
    steps: [
      {
        id: "de-1-1",
        stage: "word",
        promptVi: "tôi",
        target: "Ich",
        tokens: [{ text: "Ich", phonetic: "ɪç", pos: "pronoun", meaning: "tôi" }],
      },
      {
        id: "de-1-2",
        stage: "word",
        promptVi: "có (chia ngôi ich)",
        target: "habe",
        tokens: [{ text: "habe", phonetic: "ˈhaːbə", pos: "verb", meaning: "có" }],
      },
      {
        id: "de-1-3",
        stage: "phrase",
        promptVi: "một quả táo (Akkusativ)",
        target: "einen Apfel",
        tokens: [
          { text: "einen", phonetic: "ˈaɪ̯nən", pos: "article", meaning: "một (giống đực Akk)" },
          { text: "Apfel", phonetic: "ˈap͡fl̩", pos: "noun", meaning: "quả táo (der Apfel)" },
        ],
        grammarNote: "der Apfel là danh từ giống đực; làm tân ngữ trực tiếp (Akkusativ) nên 'ein' biến thành 'einen', và danh từ luôn viết hoa!",
      },
      {
        id: "de-1-4",
        stage: "sentence",
        promptVi: "Tôi có một quả táo.",
        target: "Ich habe einen Apfel",
        punctuation: ".",
        tokens: [
          { text: "Ich", phonetic: "ɪç", pos: "pronoun", meaning: "tôi" },
          { text: "habe", phonetic: "ˈhaːbə", pos: "verb", meaning: "có" },
          { text: "einen", phonetic: "ˈaɪ̯nən", pos: "article", meaning: "một" },
          { text: "Apfel", phonetic: "ˈap͡fl̩", pos: "noun", meaning: "quả táo" },
        ],
        grammarNote: "Trong câu trần thuật tiếng Đức, động từ chia ('habe') luôn đứng ở vị trí số 2.",
      },
      {
        id: "de-1-5",
        stage: "sentence",
        promptVi: "Tôi học tiếng Đức mỗi ngày ở nhà.",
        target: "Ich lerne jeden Tag zu Hause Deutsch",
        punctuation: ".",
        tokens: [
          { text: "Ich", phonetic: "ɪç", pos: "pronoun", meaning: "tôi" },
          { text: "lerne", phonetic: "ˈlɛʁnə", pos: "verb", meaning: "học" },
          { text: "jeden", phonetic: "ˈjeːdn̩", pos: "adj", meaning: "mỗi" },
          { text: "Tag", phonetic: "taːk", pos: "noun", meaning: "ngày" },
          { text: "zu", phonetic: "t͡suː", pos: "prep", meaning: "ở" },
          { text: "Hause", phonetic: "ˈhaʊ̯zə", pos: "noun", meaning: "nhà" },
          { text: "Deutsch", phonetic: "dɔɪ̯t͡ʃ", pos: "noun", meaning: "tiếng Đức" },
        ],
        grammarNote: "Quy tắc TeKaMoLo: Thời gian ('jeden Tag') đứng trước Địa điểm ('zu Hause').",
      },
    ],
  },
  {
    id: "de-a2-u2",
    languageCode: "de",
    levelTag: "A2",
    title: "Unit 2 · Goethe A2 — Động từ tách & Gọi món lịch sự",
    subtitle: "Luyện vị trí tiền tố động từ tách đứng cuối câu và mẫu câu 'Ich hätte gern'",
    steps: [
      {
        id: "de-2-1",
        stage: "sentence",
        promptVi: "Tôi thức dậy lúc bảy giờ mỗi sáng.",
        target: "Ich stehe jeden Morgen um sieben Uhr auf",
        punctuation: ".",
        tokens: [
          { text: "Ich", phonetic: "ɪç", pos: "pronoun", meaning: "tôi" },
          { text: "stehe", phonetic: "ˈʃteːə", pos: "verb", meaning: "đứng / thức (từ aufstehen)" },
          { text: "jeden", phonetic: "ˈjeːdn̩", pos: "adj", meaning: "mỗi" },
          { text: "Morgen", phonetic: "ˈmɔʁɡn̩", pos: "noun", meaning: "buổi sáng" },
          { text: "um", phonetic: "ʊm", pos: "prep", meaning: "vào lúc" },
          { text: "sieben", phonetic: "ˈziːbn̩", pos: "num", meaning: "bảy" },
          { text: "Uhr", phonetic: "uːɐ̯", pos: "noun", meaning: "giờ" },
          { text: "auf", phonetic: "aʊ̯f", pos: "particle", meaning: "(tiền tố tách của aufstehen)" },
        ],
        grammarNote: "Động từ tách 'aufstehen': thân 'stehe' đứng vị trí số 2, tiền tố 'auf' bị đẩy xuống tận cuối câu!",
      },
      {
        id: "de-2-2",
        stage: "sentence",
        promptVi: "Cho tôi gọi một ly cà phê làm ơn.",
        target: "Ich hätte gern einen Kaffee bitte",
        punctuation: ".",
        tokens: [
          { text: "Ich", phonetic: "ɪç", pos: "pronoun", meaning: "tôi" },
          { text: "hätte", phonetic: "ˈhɛtə", pos: "verb", meaning: "muốn có (Konjunktiv II)" },
          { text: "gern", phonetic: "ɡɛʁn", pos: "adv", meaning: "rất muốn" },
          { text: "einen", phonetic: "ˈaɪ̯nən", pos: "article", meaning: "một (Akk)" },
          { text: "Kaffee", phonetic: "ˈkafe", pos: "noun", meaning: "cà phê" },
          { text: "bitte", phonetic: "ˈbɪtə", pos: "adv", meaning: "làm ơn" },
        ],
        grammarNote: "'Ich hätte gern + Akkusativ' là cách gọi món lịch sự chuẩn nhất tại Đức và Áo.",
      },
    ],
  },
];

export const SENTENCE_TYPING_UNITS: TypingUnit[] = [
  ...BASE_SENTENCE_TYPING_UNITS.filter((u) => u.languageCode === "en"),
  ...EN_TYPING_UNITS_EXTRA,
  ...BASE_SENTENCE_TYPING_UNITS.filter((u) => u.languageCode === "zh"),
  ...ZH_TYPING_UNITS_EXTRA,
  ...BASE_SENTENCE_TYPING_UNITS.filter((u) => u.languageCode === "ko"),
  ...KO_TYPING_UNITS_EXTRA,
  ...BASE_SENTENCE_TYPING_UNITS.filter((u) => u.languageCode === "de"),
  ...DE_TYPING_UNITS_EXTRA,
];
