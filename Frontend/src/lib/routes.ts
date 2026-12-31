import type { LanguageCode } from "@/lib/types";
import type { ArenaMode } from "@/components/StudyArena";

export const LANGUAGE_ORDER: LanguageCode[] = ["en", "zh", "ko", "de"];

export const LEVEL_TIERS: Record<LanguageCode, string[]> = {
  en: ["A1", "A2", "B1", "B2", "C1", "C2", "IELTS Core", "IELTS Colloc", "TOEIC", "Giao tiếp", "Phrasal"],
  zh: ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6", "HSK 7-9", "Lượng từ", "Giao tiếp", "Thành ngữ"],
  ko: ["TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6", "K-Drama", "Thành ngữ"],
  de: ["A1", "A2", "B1", "B2", "C1", "C2", "Giao tiếp", "Động từ tách"],
};

export const ROUTE_LABELS: Record<string, string> = {
  "/alphabet": "Bảng chữ cái Nhập môn",
  "/overview": "Tổng quan",
  "/vocabulary": "Bộ từ vựng",
  "/roadmap": "Học theo lộ trình",
  "/reading": "Đọc hiểu",
  "/exams": "Phòng thi",
  "/groups": "Học nhóm",
  "/my-folder": "Thư mục của bạn",
  "/store": "Cửa hàng",
  "/listen-speak": "Nghe chép & Nói theo",
  "/pronunciation": "Phát âm & chữ viết",
  "/ai-chat": "Trò chuyện với AI",
  "/grammar": "Thư viện Ngữ pháp",
  "/mistakes": "Sổ tay Lỗi sai",
  "/srs": "Ôn tập Lặp ngắt quãng SRS",
  "/sentence-typing": "Gõ câu 3 bước",
  "/video": "Học qua Video",
  "/translation": "Đọc & Luyện dịch",
  "/dictionary": "Từ điển 50k từ",
};

export function isLanguageCode(val: string | undefined | null): val is LanguageCode {
  return val === "en" || val === "zh" || val === "ko" || val === "de";
}

export function langUrl(lang: LanguageCode): string {
  return `/vocabulary/${lang}`;
}

export function deckUrl(lang: LanguageCode, deckId: string): string {
  return `/vocabulary/${lang}/${encodeURIComponent(deckId)}`;
}

export function topicUrl(
  lang: LanguageCode,
  deckId: string,
  topicId: string | null = "all",
  mode?: ArenaMode | null
): string {
  const safeTopic = topicId ? encodeURIComponent(topicId) : "all";
  const base = `/vocabulary/${lang}/${encodeURIComponent(deckId)}/${safeTopic}`;
  return mode ? `${base}?mode=${encodeURIComponent(mode)}` : base;
}
