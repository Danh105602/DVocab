"use client";

import { useMemo, useState } from "react";
import {
  BadgeCheck,
  BookOpen,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Clock,
  Sparkles,
  SpellCheck,
  Award,
  PenTool,
  ClipboardCheck,
  Layers,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import type { ArenaMode } from "@/components/StudyArena";
import type {
  LanguageCode,
  SrsDashboardDto,
  VocabularyDeckSummaryDto,
} from "@/lib/types";

interface Props {
  initialLanguage?: LanguageCode;
  allDecks: VocabularyDeckSummaryDto[];
  srsDashboard: SrsDashboardDto | null;
  onOpenDeck: (deckId: string, startMode?: ArenaMode | null) => void;
  onOpenReading: (lang: LanguageCode) => void;
  onOpenExams: (lang: LanguageCode) => void;
  onOpenGrammar?: (lang: LanguageCode, level?: string) => void;
  onStartGlobalSrs: () => void;
}

interface TierMeta {
  levelTag: string;
  shortBadge: string;
  title: string;
  subtitle: string;
  certLabel: string;
  badgeBg: string;
  badgeText: string;
  grammarLessons: number;
  grammarPoints: number;
  topics: string[];
}

const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; native: string }[] = [
  { code: "en", label: "English", native: "Tiếng Anh · CEFR A1–C2" },
  { code: "zh", label: "中文 (Tiếng Trung)", native: "Chuẩn HSK 1–6" },
  { code: "ko", label: "한국어 (Tiếng Hàn)", native: "Chuẩn TOPIK I & II" },
  { code: "de", label: "Deutsch (Tiếng Đức)", native: "Chuẩn Goethe A1–C2" },
];

const TIER_COLORS = [
  { bg: "#f3c969", text: "#1f1807" }, // Tier 1 - Warm Gold (exact reference match!)
  { bg: "#6ee7b7", text: "#052e16" }, // Tier 2 - Mint Emerald
  { bg: "#7dd3fc", text: "#082f49" }, // Tier 3 - Sky Blue
  { bg: "#a5b4fc", text: "#1e1b4b" }, // Tier 4 - Indigo
  { bg: "#c4b5fd", text: "#2e1065" }, // Tier 5 - Violet
  { bg: "#fda4af", text: "#4c0519" }, // Tier 6 - Rose
];

const ROADMAP_TIERS: Record<LanguageCode, TierMeta[]> = {
  en: [
    {
      levelTag: "A1",
      shortBadge: "A1",
      title: "Người mới bắt đầu",
      subtitle: "Từ vựng và giao tiếp thiết yếu hàng ngày",
      certLabel: "Cambridge A1",
      badgeBg: TIER_COLORS[0].bg,
      badgeText: TIER_COLORS[0].text,
      grammarLessons: 36,
      grammarPoints: 180,
      topics: ["Thì hiện tại đơn & tiếp diễn", "Mạo từ a/an/the", "Giới từ thời gian & nơi chốn", "Câu hỏi Wh- & động từ khuyết thiếu can"],
    },
    {
      levelTag: "A2",
      shortBadge: "A2",
      title: "Sơ cấp giao tiếp",
      subtitle: "Hội thoại mua sắm, du lịch, gia đình và công việc",
      certLabel: "Cambridge A2 KET",
      badgeBg: TIER_COLORS[1].bg,
      badgeText: TIER_COLORS[1].text,
      grammarLessons: 42,
      grammarPoints: 215,
      topics: ["Quá khứ đơn & Quá khứ tiếp diễn", "Hiện tại hoàn thành (since/for)", "So sánh hơn & so sánh nhất", "Tương lai will / be going to"],
    },
    {
      levelTag: "B1",
      shortBadge: "B1",
      title: "Trung cấp độc lập",
      subtitle: "Giao tiếp tự tin nơi công sở, học tập và du lịch",
      certLabel: "Cambridge B1 PET",
      badgeBg: TIER_COLORS[2].bg,
      badgeText: TIER_COLORS[2].text,
      grammarLessons: 48,
      grammarPoints: 240,
      topics: ["Câu điều kiện loại 1 & 2", "Câu bị động các thì", "Mệnh đề quan hệ who/which/that", "Câu tường thuật Reported Speech"],
    },
    {
      levelTag: "B2",
      shortBadge: "B2",
      title: "Trung cao cấp & IELTS",
      subtitle: "Đọc báo, tranh luận và luyện thi IELTS 6.5 / FCE",
      certLabel: "IELTS 6.5 / FCE",
      badgeBg: TIER_COLORS[3].bg,
      badgeText: TIER_COLORS[3].text,
      grammarLessons: 50,
      grammarPoints: 260,
      topics: ["Điều kiện loại 3 & hỗn hợp", "Động từ khuyết thiếu suy đoán", "Cụm động từ (Phrasal Verbs)", "Liên từ học thuật & mệnh đề nhượng bộ"],
    },
    {
      levelTag: "C1",
      shortBadge: "C1",
      title: "Cao cấp học thuật",
      subtitle: "Viết luận chuyên sâu, thuyết trình và IELTS 8.0 / CAE",
      certLabel: "IELTS 8.0 / CAE",
      badgeBg: TIER_COLORS[4].bg,
      badgeText: TIER_COLORS[4].text,
      grammarLessons: 46,
      grammarPoints: 230,
      topics: ["Đảo ngữ nâng cao (No sooner... than)", "Mệnh đề phân từ rút gọn", "Ngôn ngữ học thuật (Academic Hedging)", "Câu chẻ nhấn mạnh (Cleft Sentences)"],
    },
    {
      levelTag: "C2",
      shortBadge: "C2",
      title: "Thành thạo bậc thầy",
      subtitle: "Sắc thái tinh tế, thành ngữ và chuẩn bản xứ CPE",
      certLabel: "Cambridge C2 CPE",
      badgeBg: TIER_COLORS[5].bg,
      badgeText: TIER_COLORS[5].text,
      grammarLessons: 40,
      grammarPoints: 200,
      topics: ["Cấu trúc giả định trang trọng", "Thành ngữ & ẩn dụ văn chương", "Tu từ học & sắc thái lập luận", "Đọc hiểu học thuật chuyên ngành"],
    },
  ],
  zh: [
    {
      levelTag: "HSK 1",
      shortBadge: "HSK 1",
      title: "Người mới bắt đầu",
      subtitle: "Pinyin, thanh điệu, bộ thủ và 150 từ HSK 1 cốt lõi",
      certLabel: "Hanban HSK 1",
      badgeBg: TIER_COLORS[0].bg,
      badgeText: TIER_COLORS[0].text,
      grammarLessons: 24,
      grammarPoints: 120,
      topics: ["Câu chữ 是 / 有 / 在", "Trợ từ nghi vấn 吗 / 呢", "Số đếm, ngày tháng & giờ giấc", "Lượng từ cơ bản 个 / 本 / 块"],
    },
    {
      levelTag: "HSK 2",
      shortBadge: "HSK 2",
      title: "Sơ cấp giao tiếp",
      subtitle: "Hội thoại đời sống, mua sắm và miêu tả hoạt động",
      certLabel: "Hanban HSK 2",
      badgeBg: TIER_COLORS[1].bg,
      badgeText: TIER_COLORS[1].text,
      grammarLessons: 30,
      grammarPoints: 155,
      topics: ["Câu so sánh 比", "Trợ từ động thái 了 / 过 / 着", "Bổ ngữ trạng thái 得", "Cấu trúc nhấn mạnh 是……的"],
    },
    {
      levelTag: "HSK 3",
      shortBadge: "HSK 3",
      title: "Trung cấp I",
      subtitle: "Sắp xếp câu (连词成句), kể chuyện và viết đoạn ngắn",
      certLabel: "Hanban HSK 3",
      badgeBg: TIER_COLORS[2].bg,
      badgeText: TIER_COLORS[2].text,
      grammarLessons: 38,
      grammarPoints: 190,
      topics: ["Câu chữ 把 & câu bị động 被", "Bổ ngữ xu hướng 来 / 去 / 起来", "Liên từ 虽然……但是 / 如果……就", "Phân biệt 还是 và 或者"],
    },
    {
      levelTag: "HSK 4",
      shortBadge: "HSK 4",
      title: "Trung cấp II",
      subtitle: "Sắp xếp đoạn văn A-B-C, thảo luận công việc & xã hội",
      certLabel: "Hanban HSK 4",
      badgeBg: TIER_COLORS[3].bg,
      badgeText: TIER_COLORS[3].text,
      grammarLessons: 44,
      grammarPoints: 225,
      topics: ["Cặp liên từ 不仅……而且 / 无论……都", "Giới từ 按照 / 随着 / 通过", "Bổ ngữ khả năng 得 / 不", "Cách dùng phó từ 居然 / 竟然 / 毕竟"],
    },
    {
      levelTag: "HSK 5",
      shortBadge: "HSK 5",
      title: "Cao cấp I",
      subtitle: "Đọc báo, điền từ 完形填空 và viết bài nghị luận",
      certLabel: "Hanban HSK 5",
      badgeBg: TIER_COLORS[4].bg,
      badgeText: TIER_COLORS[4].text,
      grammarLessons: 50,
      grammarPoints: 260,
      topics: ["Phân biệt từ cận nghĩa HSK 5", "Ngôn ngữ viết trang trọng (书面语)", "Thành ngữ 4 chữ thông dụng", "Cấu trúc câu phức đa tầng"],
    },
    {
      levelTag: "HSK 6",
      shortBadge: "HSK 6",
      title: "Bậc thầy Hán ngữ",
      subtitle: "Tìm câu sai ngữ pháp 找语病, thành ngữ & tóm tắt bài",
      certLabel: "Hanban HSK 6",
      badgeBg: TIER_COLORS[5].bg,
      badgeText: TIER_COLORS[5].text,
      grammarLessons: 56,
      grammarPoints: 290,
      topics: ["6 dạng lỗi ngữ pháp 找语病 chuẩn HSK 6", "Kho thành ngữ văn học & lịch sử", "Kết hợp từ chuẩn xác (搭配)", "Đọc nhanh & tóm tắt văn bản 1.000 chữ"],
    },
  ],
  ko: [
    {
      levelTag: "TOPIK 1",
      shortBadge: "Cấp 1",
      title: "Người mới bắt đầu",
      subtitle: "Bảng chữ Hangul, kính ngữ -아요/어요 và giao tiếp nền tảng",
      certLabel: "TOPIK I · Cấp 1",
      badgeBg: TIER_COLORS[0].bg,
      badgeText: TIER_COLORS[0].text,
      grammarLessons: 28,
      grammarPoints: 140,
      topics: ["Tiểu từ chủ ngữ/tân ngữ 은/는, 이/가, 을/를", "Đuôi câu lịch sự -아요/어요 & -(으)ㅂ니다", "Thời gian & nơi chốn 에 / 에서", "Phủ định 안 / -지 않다 & 못"],
    },
    {
      levelTag: "TOPIK 2",
      shortBadge: "Cấp 2",
      title: "Sơ cấp II",
      subtitle: "Đọc hiểu ngắn, nối hội thoại và cuộc sống tại Hàn Quốc",
      certLabel: "TOPIK I · Cấp 2",
      badgeBg: TIER_COLORS[1].bg,
      badgeText: TIER_COLORS[1].text,
      grammarLessons: 34,
      grammarPoints: 175,
      topics: ["Nguyên nhân -아/어서 vs -(으)니까", "Định ngữ động từ/tính từ -(으)ㄴ / -는", "Dự định & hứa hẹn -(으)려고 / -(으)ㄹ게요", "Bất quy tắc ㅂ, ㄷ, ㄹ, ㅡ"],
    },
    {
      levelTag: "TOPIK 3",
      shortBadge: "Cấp 3",
      title: "Trung cấp I",
      subtitle: "Khởi đầu TOPIK II: tin tức, đời sống và viết câu 51–52",
      certLabel: "TOPIK II · Cấp 3",
      badgeBg: TIER_COLORS[2].bg,
      badgeText: TIER_COLORS[2].text,
      grammarLessons: 42,
      grammarPoints: 210,
      topics: ["Câu gián tiếp -다고 / -라고 / -냐고 하다", "Kinh nghiệm & giả định -(으)ㄴ 적이 있다", "Thay đổi trạng thái -아/어지다 & -게 되다", "Tương phản -(으)ㄴ/는데 & -지만"],
    },
    {
      levelTag: "TOPIK 4",
      shortBadge: "Cấp 4",
      title: "Trung cấp II",
      subtitle: "Sắp xếp đoạn (가)(나)(다)(라), tiêu đề báo & biểu đồ câu 53",
      certLabel: "TOPIK II · Cấp 4",
      badgeBg: TIER_COLORS[3].bg,
      badgeText: TIER_COLORS[3].text,
      grammarLessons: 48,
      grammarPoints: 245,
      topics: ["Mẫu câu phân tích biểu đồ TOPIK 53", "Nguyên nhân văn viết -(으)로 인해 / -기 때문에", "Biểu hiện mức độ -(으)ㄹ수록 / -는 편이다", "Bị động & sai khiến -이/히/리/기-"],
    },
    {
      levelTag: "TOPIK 5",
      shortBadge: "Cấp 5",
      title: "Cao cấp I",
      subtitle: "Nghị luận xã hội, kinh tế, văn hóa và viết luận câu 54",
      certLabel: "TOPIK II · Cấp 5",
      badgeBg: TIER_COLORS[4].bg,
      badgeText: TIER_COLORS[4].text,
      grammarLessons: 52,
      grammarPoints: 270,
      topics: ["Ngữ pháp văn viết cao cấp -는 바 / -고자", "Tục ngữ & quán dụng ngữ (관용표현)", "Nhượng bộ nâng cao -더라도 / -(으)ㄹ지라도", "Lập luận 3 đoạn chuẩn câu 54"],
    },
    {
      levelTag: "TOPIK 6",
      shortBadge: "Cấp 6",
      title: "Bậc thầy Hàn ngữ",
      subtitle: "Thành ngữ Hán-Hàn (사자성어), báo chí học thuật & chuyên sâu",
      certLabel: "TOPIK II · Cấp 6",
      badgeBg: TIER_COLORS[5].bg,
      badgeText: TIER_COLORS[5].text,
      grammarLessons: 56,
      grammarPoints: 295,
      topics: ["Tứ tự thành ngữ Hán-Hàn thường thi", "Thái độ & hàm ý tác giả (화자의 태도)", "Ngữ pháp hiếm gặp -(으)ㅁ으로써 / -거니와", "Nghị luận học thuật chuyên ngành"],
    },
  ],
  de: [
    {
      levelTag: "A1",
      shortBadge: "A1",
      title: "Người mới bắt đầu",
      subtitle: "Giống danh từ der/die/das, vị trí động từ V2 & Start Deutsch 1",
      certLabel: "Goethe A1",
      badgeBg: TIER_COLORS[0].bg,
      badgeText: TIER_COLORS[0].text,
      grammarLessons: 32,
      grammarPoints: 165,
      topics: ["Mạo từ der/die/das & Nominativ/Akkusativ", "Chia động từ hiện tại & động từ tách", "Động từ khuyết thiếu können/müssen/wollen", "Quy tắc động từ đứng vị trí số 2 (V2)"],
    },
    {
      levelTag: "A2",
      shortBadge: "A2",
      title: "Sơ cấp giao tiếp",
      subtitle: "Quá khứ Perfekt, cách Dativ và email đời sống chuẩn Goethe A2",
      certLabel: "Goethe A2",
      badgeBg: TIER_COLORS[1].bg,
      badgeText: TIER_COLORS[1].text,
      grammarLessons: 38,
      grammarPoints: 195,
      topics: ["Thì Perfekt với haben & sein", "Cách Dativ & giới từ 2 chiều (Wechselpräpositionen)", "Mệnh đề phụ weil / dass / wenn", "Động từ phản thân (Reflexive Verben)"],
    },
    {
      levelTag: "B1",
      shortBadge: "B1",
      title: "Trung cấp độc lập",
      subtitle: "Chuẩn du học nghề & định cư: Konjunktiv II, Passiv & Relativsatz",
      certLabel: "Goethe B1",
      badgeBg: TIER_COLORS[2].bg,
      badgeText: TIER_COLORS[2].text,
      grammarLessons: 45,
      grammarPoints: 230,
      topics: ["Mệnh đề quan hệ (Relativsätze)", "Câu bị động (Vorgangspassiv)", "Konjunktiv II lịch sự & giả định", "Cấu trúc mục đích um... zu / damit & obwohl"],
    },
    {
      levelTag: "B2",
      shortBadge: "B2",
      title: "Trung cao cấp & Công sở",
      subtitle: "Tranh luận, viết đơn khiếu nại và đọc báo chuẩn Goethe B2",
      certLabel: "Goethe B2",
      badgeBg: TIER_COLORS[3].bg,
      badgeText: TIER_COLORS[3].text,
      grammarLessons: 48,
      grammarPoints: 250,
      topics: ["Danh từ hóa (Nominalisierung) & Genitiv", "Liên từ đôi sowohl... als auch / weder... noch", "Phân từ I & II làm tính từ (Partizipialattribute)", "Nomen-Verb-Verbindungen (cụm cố định)"],
    },
    {
      levelTag: "C1",
      shortBadge: "C1",
      title: "Cao cấp học thuật & TestDaF",
      subtitle: "Konjunktiv I báo chí, Nominalstil và viết luận đại học Đức",
      certLabel: "Goethe C1 / TestDaF",
      badgeBg: TIER_COLORS[4].bg,
      badgeText: TIER_COLORS[4].text,
      grammarLessons: 50,
      grammarPoints: 265,
      topics: ["Konjunktiv I (Lời nói gián tiếp báo chí)", "Phong cách danh từ học thuật (Nominalstil)", "Bị động thay thế (Passiversatzformen)", "Động từ khuyết thiếu mang nghĩa chủ quan"],
    },
    {
      levelTag: "C2",
      shortBadge: "C2",
      title: "Thành thạo bản xứ (GDS)",
      subtitle: "Sắc thái ngôn ngữ, văn học và học thuật đỉnh cao Goethe C2",
      certLabel: "Goethe C2 GDS",
      badgeBg: TIER_COLORS[5].bg,
      badgeText: TIER_COLORS[5].text,
      grammarLessons: 44,
      grammarPoints: 230,
      topics: ["Tiểu từ tình thái (Modalpartikeln: doch, halt, eben)", "Thành ngữ & ẩn dụ báo chí Đức", "Văn phong lập luận & phản biện học thuật", "Phân tích văn bản chuyên sâu C2"],
    },
  ],
};

/* ==================== CUTE FLAT SVG CHARACTER ILLUSTRATIONS ==================== */
function TranslatorMascot() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
      {/* Hair back */}
      <ellipse cx="40" cy="36" rx="19" ry="18" fill="#1e293b" />
      {/* Shoulders / Suit */}
      <path d="M18 72 C18 56 28 52 40 52 C52 52 62 56 62 72 Z" fill="#2563eb" />
      <path d="M34 52 L40 62 L46 52 Z" fill="#ffffff" />
      <path d="M38.5 56 L41.5 56 L41 68 L39 68 Z" fill="#f59e0b" />
      {/* Neck & Face */}
      <rect x="35" y="45" width="10" height="9" rx="4" fill="#fed7aa" />
      <circle cx="40" cy="34" r="14" fill="#fed7aa" />
      {/* Hair bangs */}
      <path d="M26 30 C28 19 52 19 54 30 C49 25 33 25 26 30 Z" fill="#0f172a" />
      {/* Headset */}
      <path d="M25 34 A15 15 0 0 1 55 34" fill="none" stroke="#38bdf8" strokeWidth="3" />
      <rect x="22" y="31" width="5" height="9" rx="2.5" fill="#0284c7" />
      <rect x="53" y="31" width="5" height="9" rx="2.5" fill="#0284c7" />
      <path d="M55 38 Q54 45 45 44" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
      {/* Eyes & Smile */}
      <circle cx="35" cy="34" r="1.8" fill="#0f172a" />
      <circle cx="45" cy="34" r="1.8" fill="#0f172a" />
      <circle cx="31" cy="38" r="2.2" fill="#fda4af" opacity="0.6" />
      <circle cx="49" cy="38" r="2.2" fill="#fda4af" opacity="0.6" />
      <path d="M36 40 Q40 43.5 44 40" fill="none" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
      {/* Waving hand */}
      <circle cx="20" cy="54" r="5" fill="#fed7aa" />
    </svg>
  );
}

function ReaderMascot() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
      {/* Head & Hair */}
      <circle cx="40" cy="31" r="14" fill="#fed7aa" />
      <path d="M26 29 C26 16 54 16 54 29 C50 23 31 23 26 29 Z" fill="#1e293b" />
      {/* Eyes looking down at book */}
      <circle cx="35" cy="33" r="1.8" fill="#0f172a" />
      <circle cx="45" cy="33" r="1.8" fill="#0f172a" />
      <path d="M37 39 Q40 41 43 39" fill="none" stroke="#9a3412" strokeWidth="1.7" strokeLinecap="round" />
      {/* Shirt */}
      <path d="M22 68 C22 52 30 48 40 48 C50 48 58 52 58 68 Z" fill="#6366f1" />
      {/* Open Green Book */}
      <path d="M18 46 L40 51 L40 72 L20 67 Z" fill="#16a34a" stroke="#14532d" strokeWidth="1.5" />
      <path d="M62 46 L40 51 L40 72 L60 67 Z" fill="#22c55e" stroke="#14532d" strokeWidth="1.5" />
      <line x1="24" y1="53" x2="35" y2="55.5" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />
      <line x1="24" y1="59" x2="35" y2="61.5" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />
      <line x1="45" y1="55.5" x2="56" y2="53" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />
      <line x1="45" y1="61.5" x2="56" y2="59" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />
      {/* Hands gripping book */}
      <circle cx="20" cy="57" r="4" fill="#fed7aa" />
      <circle cx="60" cy="57" r="4" fill="#fed7aa" />
    </svg>
  );
}

function ListenerMascot() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
      {/* Sound waves */}
      <path d="M18 28 Q13 35 18 42" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M13 24 Q6 35 13 46" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      {/* Shirt */}
      <path d="M22 72 C22 55 30 51 42 51 C54 51 62 55 62 72 Z" fill="#f43f5e" />
      {/* Face */}
      <circle cx="42" cy="34" r="14" fill="#fed7aa" />
      <path d="M28 31 C29 17 55 17 56 31 C50 25 34 25 28 31 Z" fill="#1e293b" />
      {/* Ear & Hand cupping ear */}
      <circle cx="28" cy="35" r="4" fill="#fdba74" />
      <path d="M24 44 Q21 38 26 35" fill="none" stroke="#fed7aa" strokeWidth="5.5" strokeLinecap="round" />
      {/* Eyes & Curious smile */}
      <circle cx="38" cy="34" r="1.8" fill="#0f172a" />
      <circle cx="48" cy="34" r="1.8" fill="#0f172a" />
      <circle cx="34" cy="38" r="2.2" fill="#fda4af" opacity="0.6" />
      <circle cx="51" cy="38" r="2.2" fill="#fda4af" opacity="0.6" />
      <circle cx="43" cy="41" r="2.4" fill="#9a3412" />
    </svg>
  );
}

function GrammarMascot() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
      {/* Head & Hair */}
      <circle cx="40" cy="30" r="13.5" fill="#fed7aa" />
      <path d="M26 28 C27 15 53 15 54 28 C48 22 33 22 26 28 Z" fill="#0f172a" />
      {/* Focused eyebrows & eyes */}
      <line x1="32" y1="28" x2="37" y2="29.5" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="48" y1="28" x2="43" y2="29.5" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="35" cy="32" r="1.8" fill="#0f172a" />
      <circle cx="45" cy="32" r="1.8" fill="#0f172a" />
      <path d="M37 38 Q40 40 43 38" fill="none" stroke="#9a3412" strokeWidth="1.6" strokeLinecap="round" />
      {/* Blue Sweater */}
      <path d="M21 63 C21 48 30 45 40 45 C50 45 59 48 59 63 Z" fill="#3b82f6" />
      {/* Notebook on desk */}
      <rect x="16" y="59" width="48" height="13" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="40" y1="59" x2="40" y2="72" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="21" y1="64" x2="35" y2="64" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="45" y1="64" x2="58" y2="64" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="45" y1="68" x2="54" y2="68" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
      {/* Pencil */}
      <path d="M51 54 L59 46 L62 49 L54 57 Z" fill="#f59e0b" />
      <circle cx="28" cy="60" r="4" fill="#fed7aa" />
      <circle cx="52" cy="60" r="4" fill="#fed7aa" />
    </svg>
  );
}

function ClimberMascot() {
  return (
    <svg viewBox="0 0 44 48" className="w-10 h-11 drop-shadow" aria-hidden="true">
      {/* Legs */}
      <path d="M18 33 L15 44" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <path d="M26 33 L29 44" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      {/* Green jersey */}
      <rect x="15" y="19" width="14" height="15" rx="5" fill="#22c55e" />
      {/* Arms raised cheering */}
      <path d="M15 22 L8 13" stroke="#fed7aa" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M29 22 L36 13" stroke="#fed7aa" strokeWidth="3.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="22" cy="12" r="7.5" fill="#fed7aa" />
      <path d="M15 11 C16 4 28 4 29 11 C25 8 19 8 15 11 Z" fill="#0f172a" />
      <circle cx="19.5" cy="12.5" r="1.1" fill="#0f172a" />
      <circle cx="24.5" cy="12.5" r="1.1" fill="#0f172a" />
      <path d="M19.5 15.5 Q22 17.5 24.5 15.5" fill="none" stroke="#9a3412" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default function RoadmapHub({
  initialLanguage = "en",
  allDecks,
  srsDashboard,
  onOpenDeck,
  onOpenReading,
  onOpenExams,
  onOpenGrammar,
  onStartGlobalSrs,
}: Props) {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(initialLanguage);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [expandedGrammarTier, setExpandedGrammarTier] = useState<string | null>(null);
  const [showSrsDrawer, setShowSrsDrawer] = useState(false);

  const langDecks = useMemo(
    () => allDecks.filter((d) => d.languageCode === selectedLang),
    [allDecks, selectedLang]
  );

  const deckByLevel = useMemo(() => {
    const m = new Map<string, VocabularyDeckSummaryDto>();
    for (const d of langDecks) {
      if (!m.has(d.levelTag)) m.set(d.levelTag, d);
    }
    return m;
  }, [langDecks]);

  const tiers = ROADMAP_TIERS[selectedLang];

  // Aggregate real lesson counts for the 4 Skill Roadmap Cards
  const skillStats = useMemo(() => {
    const totalWords = langDecks.reduce((s, d) => s + d.wordCount, 0);
    const totalVocabLessons = Math.max(24, Math.ceil(totalWords / 25));
    const totalGrammarLessons = tiers.reduce((s, t) => s + t.grammarLessons, 0);
    return {
      translation: Math.max(48, Math.round(totalVocabLessons * 0.7)),
      reading: Math.max(54, Math.round(totalVocabLessons * 0.85)),
      listening: Math.max(48, Math.round(totalVocabLessons * 0.7)),
      grammar: totalGrammarLessons,
    };
  }, [langDecks, tiers]);

  // Find the first tier that isn't 100% mastered to position the climber mascot
  const activeTierIndex = useMemo(() => {
    const idx = tiers.findIndex((t) => {
      const deck = deckByLevel.get(t.levelTag);
      return !deck || deck.masteredCount < Math.max(1, Math.floor(deck.wordCount * 0.8));
    });
    return idx >= 0 ? idx : 0;
  }, [tiers, deckByLevel]);

  const primaryDeck = deckByLevel.get(tiers[activeTierIndex]?.levelTag) || langDecks[0] || null;
  const activeLangMeta = LANGUAGE_OPTIONS.find((l) => l.code === selectedLang) || LANGUAGE_OPTIONS[0];

  function launchSkill(skill: "translate" | "read" | "listen" | "grammar") {
    if (skill === "read") {
      onOpenReading(selectedLang);
      return;
    }
    if (skill === "grammar") {
      if (onOpenGrammar) {
        onOpenGrammar(selectedLang, tiers[activeTierIndex]?.levelTag);
        return;
      }
      // Expand Tier 1 grammar syllabus smoothly & scroll down
      const firstTag = tiers[activeTierIndex]?.levelTag || tiers[0].levelTag;
      setExpandedGrammarTier(firstTag);
      const el = document.getElementById(`roadmap-tier-${firstTag.replace(/\s+/g, "-")}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!primaryDeck) return;
    if (skill === "translate") {
      onOpenDeck(primaryDeck.id, "writing");
    } else if (skill === "listen") {
      onOpenDeck(primaryDeck.id, "listening");
    }
  }

  return (
    <div className="space-y-8">
      {/* ==================== HEADER & LANGUAGE SELECTOR ==================== */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-[#7aa2f7]">Học theo lộ trình</h1>
            <p className="text-sm text-zinc-400 mt-1">
              Chọn một lộ trình luyện tập, đi từ cơ bản tới nâng cao
            </p>
          </div>

          {/* Language Dropdown matching reference */}
          <div className="relative inline-block">
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              className="min-w-[215px] px-3.5 py-2.5 rounded-xl bg-[#1e1f24] border border-[#2f323c] hover:border-[#4b6cb7] flex items-center justify-between gap-3 text-sm font-semibold text-white cursor-pointer transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <FlagIcon code={selectedLang} className="w-5 h-3.5 rounded-[2px] shrink-0" />
                <span>{activeLangMeta.label}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-zinc-400 transition-transform ${
                  langMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setLangMenuOpen(false)}
                />
                <div className="absolute left-0 mt-2 w-64 rounded-xl bg-[#1e1f24] border border-[#2f323c] shadow-2xl p-1.5 z-30 space-y-1">
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const active = opt.code === selectedLang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          setSelectedLang(opt.code);
                          setExpandedGrammarTier(null);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 rounded-lg flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                          active
                            ? "bg-[#243451] text-[#8ab4f8]"
                            : "text-zinc-200 hover:bg-[#2a2c34]"
                        }`}
                      >
                        <FlagIcon code={opt.code} className="w-5 h-3.5 rounded-[2px] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{opt.label}</div>
                          <div className="text-[10px] text-zinc-400 truncate">{opt.native}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Compact SRS Due Queue Pill (preserves SuperMemo-2 Spaced Repetition cleanly) */}
        {srsDashboard && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSrsDrawer((v) => !v)}
              className="px-3.5 py-2 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] text-xs font-semibold text-zinc-200 flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Lịch ôn SRS ({srsDashboard.dueNowCount} đến hạn)</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${
                  showSrsDrawer ? "rotate-180" : ""
                }`}
              />
            </button>
            {srsDashboard.dueItems.length > 0 && (
              <button
                type="button"
                onClick={onStartGlobalSrs}
                className="px-3.5 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Ôn tập ngay
              </button>
            )}
          </div>
        )}
      </div>

      {/* Expandable SRS SM-2 Forecast Panel */}
      {showSrsDrawer && srsDashboard && (
        <div className="p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Cần ôn ngay", val: srsDashboard.dueNowCount, cls: "text-amber-300" },
              { label: "Đang học", val: srsDashboard.learningCount, cls: "text-[#8ab4f8]" },
              { label: "Đang ôn định kỳ", val: srsDashboard.reviewingCount, cls: "text-sky-300" },
              { label: "Đã thành thạo", val: srsDashboard.masteredCount, cls: "text-emerald-300" },
            ].map((s) => (
              <div key={s.label} className="p-3 rounded-xl bg-[#15161a] border border-[#2a2c34]">
                <div className={`text-xl font-extrabold ${s.cls}`}>{s.val}</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
          <div>
            <div className="text-xs font-semibold text-zinc-400 mb-2">
              Dự báo lịch ôn lặp ngắt quãng (SuperMemo-2) 7 ngày tới
            </div>
            <div className="grid grid-cols-7 gap-2">
              {srsDashboard.next7DaysForecast.map((f) => (
                <div
                  key={f.date}
                  className="p-2.5 rounded-lg bg-[#15161a] border border-[#262830] text-center"
                >
                  <div className="text-[10px] text-zinc-400">{f.date.slice(5)}</div>
                  <div className="text-sm font-bold text-[#8ab4f8] mt-0.5">{f.dueCount}</div>
                  <div className="text-[10px] text-zinc-500">thẻ</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SECTION 1: LỘ TRÌNH THEO KỸ NĂNG ==================== */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-[15px] font-bold text-white">Lộ trình theo kỹ năng</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              id: "translate" as const,
              title: "Luyện dịch",
              lessons: skillStats.translation,
              mascot: <TranslatorMascot />,
              hint: "Luyện viết & dịch câu AI",
            },
            {
              id: "read" as const,
              title: "Luyện đọc",
              lessons: skillStats.reading,
              mascot: <ReaderMascot />,
              hint: "Đọc hiểu song ngữ & câu hỏi",
            },
            {
              id: "listen" as const,
              title: "Luyện nghe",
              lessons: skillStats.listening,
              mascot: <ListenerMascot />,
              hint: "Nghe chép chính tả 3 tốc độ",
            },
            {
              id: "grammar" as const,
              title: "Ngữ pháp",
              lessons: skillStats.grammar,
              mascot: <GrammarMascot />,
              hint: "Chủ điểm & bài tập chuẩn hóa",
            },
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => launchSkill(card.id)}
              title={card.hint}
              className="group p-6 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] flex flex-col items-center justify-center text-center gap-3 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="transition-transform duration-200 group-hover:scale-105">
                {card.mascot}
              </div>
              <div className="font-bold text-white text-[15px] group-hover:text-[#8ab4f8] transition-colors">
                {card.title}
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#272931] border border-[#323542] text-xs font-medium text-zinc-300">
                <BookOpen className="w-3.5 h-3.5 text-zinc-400" />
                <span>{card.lessons} bài học</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== SECTION 2: LỘ TRÌNH CHUẨN DVOCAB (VERTICAL TIMELINE) ==================== */}
      <section className="space-y-4 pt-1">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
            <h2 className="text-[15px] font-bold text-white">Lộ trình chuẩn DVocab</h2>
            <BadgeCheck className="w-4 h-4 text-[#5b8def]" />
          </div>
          <span className="text-xs text-zinc-400">
            6 mức hạng từ cơ bản đến thành thạo · {activeLangMeta.native}
          </span>
        </div>

        <div className="space-y-0">
          {tiers.map((tier, idx) => {
            const deck = deckByLevel.get(tier.levelTag);
            const wordCount = deck?.wordCount ?? 0;
            const masteredCount = deck?.masteredCount ?? 0;
            const vocabLessons = Math.max(12, Math.ceil(wordCount / 25));
            const exerciseLessons = Math.max(24, Math.round(vocabLessons * 1.4));
            const progressPct =
              wordCount > 0 ? Math.min(100, Math.round((masteredCount / wordCount) * 100)) : 0;
            const isActiveTier = idx === activeTierIndex;
            const isLast = idx === tiers.length - 1;
            const isGrammarOpen = expandedGrammarTier === tier.levelTag;

            return (
              <div
                key={tier.levelTag}
                id={`roadmap-tier-${tier.levelTag.replace(/\s+/g, "-")}`}
                className="flex gap-4 sm:gap-5 items-stretch"
              >
                {/* Left Vertical Timeline Rail + Badge + Climber Mascot */}
                <div className="flex flex-col items-center shrink-0 w-14">
                  {/* Climber stands right on top of the active tier badge */}
                  <div className="h-11 flex items-end justify-center">
                    {isActiveTier ? (
                      <ClimberMascot />
                    ) : (
                      idx > 0 && <div className="w-[2px] h-full bg-[#2e313b]" />
                    )}
                  </div>

                  {/* Color-coded Square Level Badge */}
                  <button
                    type="button"
                    onClick={() => deck && onOpenDeck(deck.id, null)}
                    title={`Mở lộ trình ${tier.levelTag}`}
                    className="w-13 h-13 rounded-xl font-extrabold text-sm flex items-center justify-center shadow-md shrink-0 transition-transform hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: tier.badgeBg,
                      color: tier.badgeText,
                    }}
                  >
                    {tier.shortBadge}
                  </button>

                  {/* Connector Line to Next Tier */}
                  {!isLast && <div className="w-[2px] flex-1 min-h-[28px] bg-[#2e313b] mt-1" />}
                </div>

                {/* Right Milestone Card */}
                <div className={`flex-1 min-w-0 ${isActiveTier ? "pt-6" : "pt-3"} pb-5`}>
                  <div
                    className={`rounded-2xl bg-[#1e1f24] border transition-colors p-5 space-y-4 ${
                      isActiveTier
                        ? "border-[#4b6cb7]/70"
                        : "border-[#2c2e36] hover:border-[#3d5b8c]"
                    }`}
                  >
                    {/* Card Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-bold text-white">{tier.title}</h3>
                          <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-[11px] font-bold">
                            {tier.certLabel}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-1">{tier.subtitle}</p>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-zinc-400 font-medium">
                          {masteredCount}/{wordCount.toLocaleString("vi-VN")} từ
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#272931] text-emerald-300 font-bold text-[11px]">
                          {progressPct}%
                        </span>
                      </div>
                    </div>

                    {/* 3 Sub-module Tiles (Từ vựng · Ngữ pháp · Bài tập) matching reference screenshot */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {/* 1. Từ vựng */}
                      <button
                        type="button"
                        onClick={() => deck && onOpenDeck(deck.id, null)}
                        className="p-3.5 rounded-xl bg-[#16171b] hover:bg-[#222634] border border-[#282a32] hover:border-[#4b6cb7] flex items-center gap-3 text-left transition-colors cursor-pointer group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#243451] text-[#8ab4f8] flex items-center justify-center shrink-0">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white group-hover:text-[#8ab4f8] transition-colors">
                            Từ vựng
                          </div>
                          <div className="text-xs text-zinc-400 truncate mt-0.5">
                            {vocabLessons} bài học · {wordCount.toLocaleString("vi-VN")} từ vựng
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                      </button>

                      {/* 2. Ngữ pháp */}
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedGrammarTier((prev) =>
                            prev === tier.levelTag ? null : tier.levelTag
                          )
                        }
                        className={`p-3.5 rounded-xl border flex items-center gap-3 text-left transition-colors cursor-pointer group ${
                          isGrammarOpen
                            ? "bg-[#243451] border-[#4b6cb7]"
                            : "bg-[#16171b] hover:bg-[#222634] border-[#282a32] hover:border-[#4b6cb7]"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#243451] text-[#8ab4f8] flex items-center justify-center shrink-0">
                          <SpellCheck className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white group-hover:text-[#8ab4f8] transition-colors">
                            Ngữ pháp
                          </div>
                          <div className="text-xs text-zinc-400 truncate mt-0.5">
                            {tier.grammarLessons} bài học · {tier.grammarPoints} chủ điểm
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${
                            isGrammarOpen ? "rotate-180 text-[#8ab4f8]" : ""
                          }`}
                        />
                      </button>

                      {/* 3. Bài tập */}
                      <button
                        type="button"
                        onClick={() => (deck ? onOpenDeck(deck.id, "quiz") : onOpenExams(selectedLang))}
                        className="p-3.5 rounded-xl bg-[#16171b] hover:bg-[#222634] border border-[#282a32] hover:border-[#4b6cb7] flex items-center gap-3 text-left transition-colors cursor-pointer group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#243451] text-[#8ab4f8] flex items-center justify-center shrink-0">
                          <CheckSquare className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white group-hover:text-[#8ab4f8] transition-colors">
                            Bài tập
                          </div>
                          <div className="text-xs text-zinc-400 truncate mt-0.5">
                            {exerciseLessons} bài học · Thực hành &amp; Thi
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                      </button>
                    </div>

                    {/* Expandable Grammar Topics & Quick Action Bar */}
                    {isGrammarOpen && (
                      <div className="p-4 rounded-xl bg-[#15161a] border border-[#2e313b] space-y-3">
                        <div className="text-xs font-bold text-[#8ab4f8]">
                          Chủ điểm ngữ pháp trọng tâm · {tier.certLabel}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {tier.topics.map((topic, tIdx) => (
                            <div
                              key={topic}
                              className="px-3 py-2 rounded-lg bg-[#1e1f24] border border-[#2c2e36] text-xs text-zinc-200 flex items-center gap-2"
                            >
                              <span className="w-5 h-5 rounded-md bg-[#243451] text-[#8ab4f8] text-[10px] font-bold flex items-center justify-center shrink-0">
                                {tIdx + 1}
                              </span>
                              <span>{topic}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {deck && (
                            <>
                              <button
                                type="button"
                                onClick={() => onOpenDeck(deck.id, "learn")}
                                className="px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                              >
                                <Layers className="w-3.5 h-3.5" /> Học từ &amp; ngữ cảnh
                              </button>
                              <button
                                type="button"
                                onClick={() => onOpenDeck(deck.id, "writing")}
                                className="px-3 py-1.5 rounded-lg bg-[#272a34] hover:bg-[#3b66f5] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                              >
                                <PenTool className="w-3.5 h-3.5" /> Luyện đặt câu AI
                              </button>
                              <button
                                type="button"
                                onClick={() => onOpenDeck(deck.id, "quiz")}
                                className="px-3 py-1.5 rounded-lg bg-[#272a34] hover:bg-[#3b66f5] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                              >
                                <ClipboardCheck className="w-3.5 h-3.5" /> Làm bài tập nhanh
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenExams(selectedLang)}
                            className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Award className="w-3.5 h-3.5" /> Thi thử chuẩn {tier.certLabel}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Slim Milestone Progress Bar */}
                    <div className="h-1.5 w-full rounded-full bg-[#272931] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max(progressPct, isActiveTier ? 4 : 0)}%`,
                          backgroundColor: tier.badgeBg,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
