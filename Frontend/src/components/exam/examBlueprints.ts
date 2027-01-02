import type { LanguageCode } from "@/lib/types";

export interface OfficialExamSpec {
  certFull: string;
  totalOfficialQuestions: string;
  officialDuration: string;
  passRule: string;
  parts: { skill: string; detail: string; time: string; points: string }[];
}

export const EXTRA_OFFICIAL_SPECS: Record<string, OfficialExamSpec> = {
  "en:IELTS Academic": {
    certFull: "IELTS Academic — Chuẩn IELTS.org · British Council · IDP",
    totalOfficialQuestions: "4 kỹ năng (Listening 40 · Reading 40 · Writing 2 · Speaking 3 Parts)",
    officialDuration: "2 giờ 45 phút (L 30p · R 60p · W 60p · S 11–14p)",
    passRule: "Mục tiêu du học / học thuật: Band 6.5 – 8.5 / 9.0",
    parts: [
      { skill: "Listening (4 Parts)", detail: "40 câu · Hội thoại đời sống, độc thoại, thảo luận nhóm & bài giảng ĐH", time: "30 phút", points: "Band 1.0–9.0" },
      { skill: "Reading (3 Passages)", detail: "40 câu · True/False/Not Given, Matching Headings, Inference & Summary", time: "60 phút", points: "Band 1.0–9.0" },
      { skill: "Writing (Task 1 & 2)", detail: "Task 1: Phân tích biểu đồ/bản đồ (≥150 từ) · Task 2: Luận học thuật (≥250 từ)", time: "60 phút", points: "Band 1.0–9.0" },
      { skill: "Speaking (Part 1–3)", detail: "Part 1: Phỏng vấn · Part 2: Cue Card 2 phút · Part 3: Thảo luận chuyên sâu", time: "11–14 phút", points: "Band 1.0–9.0" },
    ],
  },
  "en:IELTS General": {
    certFull: "IELTS General Training — Chuẩn British Council · IDP",
    totalOfficialQuestions: "4 kỹ năng (Đời sống · Công sở · Định cư quốc tế)",
    officialDuration: "2 giờ 45 phút (L 30p · R 60p · W 60p · S 11–14p)",
    passRule: "Mục tiêu việc làm & định cư: Band 6.0 – 8.0 / 9.0",
    parts: [
      { skill: "Listening (4 Parts)", detail: "40 câu · Giống IELTS Academic (giao tiếp, dịch vụ & thuyết trình)", time: "30 phút", points: "Band 1.0–9.0" },
      { skill: "Reading (3 Sections)", detail: "40 câu · Thông báo cộng đồng, quy định công sở & bài báo tổng hợp", time: "60 phút", points: "Band 1.0–9.0" },
      { skill: "Writing (Letter & Essay)", detail: "Task 1: Viết thư trang trọng/thân mật (≥150 từ) · Task 2: Luận xã hội (≥250 từ)", time: "60 phút", points: "Band 1.0–9.0" },
      { skill: "Speaking (Part 1–3)", detail: "Phỏng vấn 1–1 đánh giá độ trôi chảy, từ vựng, ngữ pháp & phát âm", time: "11–14 phút", points: "Band 1.0–9.0" },
    ],
  },
  "en:TOEIC L&R": {
    certFull: "ETS TOEIC Listening & Reading — Chuẩn 7 Parts Quốc tế",
    totalOfficialQuestions: "200 câu (100 Listening · 100 Reading)",
    officialDuration: "120 phút (Listening 45p · Reading 75p)",
    passRule: "Thang điểm 10 – 990 (Công sở chuẩn: ≥ 650 · Xuất sắc: ≥ 850)",
    parts: [
      { skill: "Listening Part 1–2", detail: "Part 1: Mô tả tranh (6 câu) · Part 2: Hỏi – Đáp nhanh (25 câu)", time: "~18 phút", points: "Gộp 495đ" },
      { skill: "Listening Part 3–4", detail: "Part 3: Hội thoại công sở (39 câu) · Part 4: Bài nói/Thông báo (30 câu)", time: "~27 phút", points: "Gộp 495đ" },
      { skill: "Reading Part 5–6", detail: "Part 5: Điền câu ngữ pháp/từ loại (30 câu) · Part 6: Điền đoạn văn (16 câu)", time: "~25 phút", points: "Gộp 495đ" },
      { skill: "Reading Part 7", detail: "Đọc hiểu Email, Hóa đơn, Tin tuyển dụng & Liên kết 2–3 văn bản (54 câu)", time: "~50 phút", points: "Gộp 495đ" },
    ],
  },
  "en:TOEIC Bridge": {
    certFull: "ETS TOEIC Bridge — Nền tảng Tiếng Anh Công sở (A1–B1)",
    totalOfficialQuestions: "100 câu (50 Listening · 50 Reading)",
    officialDuration: "60 phút (Listening 25p · Reading 35p)",
    passRule: "Thang 30 – 100 điểm (Đạt chuẩn nền tảng: ≥ 60%)",
    parts: [
      { skill: "Listening (4 Parts)", detail: "Mô tả tranh, Hỏi–Đáp ngắn, Hội thoại ngắn & Thông báo cơ bản", time: "25 phút", points: "50 điểm" },
      { skill: "Reading (3 Parts)", detail: "Hoàn thành câu, Đọc thông báo/email ngắn & Hiểu văn bản sinh hoạt", time: "35 phút", points: "50 điểm" },
    ],
  },
  "zh:HSK 7-9": {
    certFull: "汉语水平考试 HSK 3.0 Cao cấp (Cấp 7 – 9 · ChineseTest.cn)",
    totalOfficialQuestions: "98 câu (5 kỹ năng: Nghe · Đọc · Viết · Dịch · Nói)",
    officialDuration: "~210 phút (Chuẩn HSK 3.0 Cao cấp)",
    passRule: "11.092 từ · Đạt bậc 7 (≥60%), bậc 8 (≥75%), bậc 9 (≥88%)",
    parts: [
      { skill: "Nghe hiểu (听力)", detail: "40 câu · Bản tin thời sự, phỏng vấn chuyên gia & bài giảng học thuật", time: "30 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (阅读)", detail: "47 câu · Thành ngữ tinh vi, sửa câu sai ngữ pháp, đọc báo & chuyên luận", time: "60 phút", points: "100 điểm" },
      { skill: "Viết luận (写作)", detail: "2 bài · Tóm tắt biểu đồ/tư liệu + Bài nghị luận chuyên sâu ≥600 chữ", time: "55 phút", points: "100 điểm" },
      { skill: "Dịch & Nói (翻译/口语)", detail: "Biên dịch đoạn văn chuyên ngành & Diễn thuyết phản biện", time: "65 phút", points: "100 điểm" },
    ],
  },
  "zh:TOCFL Novice": {
    certFull: "TOCFL 華語文能力測驗 — 準備級 (Novice · Phồn thể Đài Loan)",
    totalOfficialQuestions: "50 câu (25 Nghe · 25 Đọc · ~300–500 từ Phồn thể)",
    officialDuration: "50 phút",
    passRule: "Thang 80 điểm (Đạt Novice 1–2: ≥ 60%)",
    parts: [
      { skill: "聽力 (Nghe hiểu Đài Loan)", detail: "25 câu · Hội thoại mua sắm, giao thông MRT, ăn uống giọng zh-TW", time: "25 phút", points: "40 điểm" },
      { skill: "閱讀 (Đọc hiểu Phồn thể)", detail: "25 câu · Biển hiệu, tin nhắn, thông báo siêu thị bằng chữ Phồn thể", time: "25 phút", points: "40 điểm" },
    ],
  },
  "zh:TOCFL Band A": {
    certFull: "TOCFL 華語文能力測驗 — 入門基礎級 (Band A · CEFR A1–A2)",
    totalOfficialQuestions: "100 câu (50 Nghe · 50 Đọc · ~1.000 từ Phồn thể)",
    officialDuration: "120 phút (Nghe 60p · Đọc 60p)",
    passRule: "Thang 80 điểm/kỹ năng (Đạt A1: ≥41đ · A2: ≥60đ)",
    parts: [
      { skill: "聽力 (Nghe hiểu Band A)", detail: "50 câu · Xem tranh chọn đáp án, hội thoại sinh hoạt, du lịch, học tập Đài Loan", time: "60 phút", points: "80 điểm" },
      { skill: "閱讀 (Đọc hiểu Band A)", detail: "50 câu · Điền từ Phồn thể, đọc email, thông báo trường học & đoạn văn ngắn", time: "60 phút", points: "80 điểm" },
    ],
  },
  "zh:TOCFL Band B": {
    certFull: "TOCFL 華語文能力測驗 — 進階高階級 (Band B · CEFR B1–B2)",
    totalOfficialQuestions: "100 câu (50 Nghe · 50 Đọc · ~2.500–5.000 từ Phồn thể)",
    officialDuration: "120 phút (Nghe 60p · Đọc 60p)",
    passRule: "Thang 80 điểm/kỹ năng (Đạt B1: ≥47đ · B2: ≥61đ)",
    parts: [
      { skill: "聽力 (Nghe hiểu Band B)", detail: "50 câu · Phỏng vấn phát thanh, tin tức xã hội & trao đổi công việc", time: "60 phút", points: "80 điểm" },
      { skill: "閱讀 (Đọc hiểu Band B)", detail: "50 câu · Bài báo xã hội, kinh tế, văn hóa, suy luận thái độ tác giả", time: "60 phút", points: "80 điểm" },
    ],
  },
  "zh:TOCFL Band C": {
    certFull: "TOCFL 華語文能力測驗 — 流利精通級 (Band C · CEFR C1–C2)",
    totalOfficialQuestions: "100 câu (50 Nghe · 50 Đọc · ~8.000+ từ Phồn thể)",
    officialDuration: "120 phút (Nghe 60p · Đọc 60p)",
    passRule: "Thang 80 điểm/kỹ năng (Đạt C1: ≥50đ · C2: ≥62đ)",
    parts: [
      { skill: "聽力 (Nghe hiểu Band C)", detail: "50 câu · Diễn thuyết học thuật, tọa đàm chuyên sâu & thời sự quốc tế", time: "60 phút", points: "80 điểm" },
      { skill: "閱讀 (Đọc hiểu Band C)", detail: "50 câu · Nghị luận phức hợp, thành ngữ cổ kim & phân tích chuyên sâu", time: "60 phút", points: "80 điểm" },
    ],
  },
};

export interface ConvertedCertScore {
  label: string;
  scale: string;
  badge: string;
}

/** Converts raw percentage (0-100) into official certification score scales */
export function convertOfficialScore(
  lang: LanguageCode,
  levelTag: string,
  scorePercent: number
): ConvertedCertScore {
  const pct = Math.max(0, Math.min(100, scorePercent));
  const tag = levelTag.toLowerCase();

  if (tag.includes("ielts")) {
    // Official IELTS Band 4.0 -> 9.0 stepped in 0.5 increments
    const rawBand = 3.5 + (pct / 100) * 5.5;
    const band = Math.min(9.0, Math.max(4.0, Math.round(rawBand * 2) / 2));
    return {
      label: `IELTS Band ${band.toFixed(1)}`,
      scale: "Thang Band 1.0 – 9.0",
      badge: band >= 7.5 ? "Xuất sắc (C1+)" : band >= 6.5 ? "Đạt chuẩn Du học (B2+)" : "Cần luyện thêm",
    };
  }

  if (tag.includes("toeic bridge")) {
    const score = Math.round(30 + (pct / 100) * 70);
    return {
      label: `${score} / 100 TOEIC Bridge`,
      scale: "Thang 30 – 100 ETS",
      badge: score >= 80 ? "Sẵn sàng lên TOEIC 990" : score >= 65 ? "Đạt chuẩn nền tảng" : "Đang rèn luyện",
    };
  }

  if (tag.includes("toeic")) {
    const raw = Math.round((10 + (pct / 100) * 980) / 5) * 5;
    const score = Math.min(990, Math.max(10, raw));
    return {
      label: `${score} / 990 TOEIC`,
      scale: "Thang 10 – 990 ETS",
      badge: score >= 850 ? "Chuyên nghiệp (C1)" : score >= 650 ? "Đạt chuẩn Công sở (B2)" : "Nền tảng (B1)",
    };
  }

  if (tag.includes("tocfl")) {
    const score = Math.round((pct / 100) * 80);
    return {
      label: `${score} / 80 TOCFL`,
      scale: "Thang 0 – 80 SC-TOP Đài Loan",
      badge: score >= 62 ? "Thông qua cấp cao" : score >= 47 ? "Đạt chuẩn TOCFL" : "Cần củng cố Phồn thể",
    };
  }

  if (lang === "zh" && tag.startsWith("hsk")) {
    const maxPts = tag === "hsk 1" || tag === "hsk 2" ? 200 : 300;
    const pts = Math.round((pct / 100) * maxPts);
    const bandNote =
      tag === "hsk 7-9"
        ? pct >= 88
          ? "Đạt HSK 9级"
          : pct >= 75
          ? "Đạt HSK 8级"
          : pct >= 60
          ? "Đạt HSK 7级"
          : "Chưa đạt HSK 7"
        : pts >= maxPts * 0.6
        ? "Đạt chứng chỉ HSK"
        : "Chưa đạt 60%";
    return { label: `${pts} / ${maxPts} HSK`, scale: `Thang ${maxPts} điểm CTI`, badge: bandNote };
  }

  if (lang === "ko") {
    const maxPts = tag === "topik 1" || tag === "topik 2" ? 200 : 300;
    const pts = Math.round((pct / 100) * maxPts);
    return {
      label: `${pts} / ${maxPts} TOPIK`,
      scale: `Thang ${maxPts} điểm NIIED`,
      badge: pct >= 65 ? "Đạt chuẩn TOPIK" : "Cần ôn thêm",
    };
  }

  return {
    label: `${Math.round(pct)} / 100`,
    scale: "Thang 100 chuẩn CEFR / Goethe",
    badge: pct >= 80 ? "Giỏi (Sehr gut / Distinction)" : pct >= 65 ? "Đạt chứng chỉ (Pass)" : "Cần luyện thêm",
  };
}

export interface ExamPathwayStage {
  id: string;
  levelTag: string;
  title: string;
  subtitle: string;
  targetScoreText: string;
}

export interface ExamPathwayDef {
  id: string;
  languageCode: LanguageCode;
  name: string;
  badge: string;
  accent: string;
  summary: string;
  includesSpeakingWriting: boolean;
  stages: ExamPathwayStage[];
}

export const EXAM_PATHWAYS: ExamPathwayDef[] = [
  {
    id: "ielts-full",
    languageCode: "en",
    name: "Lộ trình Thi thử IELTS Toàn diện (4 Kỹ năng)",
    badge: "IELTS.org · BC · IDP",
    accent: "from-blue-600 to-indigo-600",
    summary: "Chinh phục từ nền tảng B1 → IELTS General Training → IELTS Academic Band 6.5–8.5, kết hợp Writing Task 1–2 & Speaking Part 1–3.",
    includesSpeakingWriting: true,
    stages: [
      { id: "en-b1", levelTag: "B1", title: "Chặng 1 · Nền tảng B1 (Band 4.5–5.0)", subtitle: "Củng cố Listening, Reading & ngữ pháp học thuật cốt lõi", targetScoreText: "Đạt ≥ 70%" },
      { id: "en-gt", levelTag: "IELTS General", title: "Chặng 2 · IELTS General Training (Band 5.5–6.5)", subtitle: "Đọc thông báo công sở, hội thoại sinh hoạt & thư trang trọng", targetScoreText: "Band ≥ 6.0" },
      { id: "en-ac", levelTag: "IELTS Academic", title: "Chặng 3 · IELTS Academic Full Mock (Band 6.5–8.5)", subtitle: "Lecture Part 4, Reading T/F/NG, Matching Headings & Task 1–2", targetScoreText: "Band ≥ 7.0" },
      { id: "en-c1", levelTag: "C1", title: "Chặng 4 · Bứt phá IELTS 8.0+ / Cambridge C1", subtitle: "Tư duy phản biện chuyên sâu & từ vựng học thuật C1–C2", targetScoreText: "Band ≥ 8.0" },
    ],
  },
  {
    id: "toeic-full",
    languageCode: "en",
    name: "Lộ trình Thi thử TOEIC ETS (10 → 990 điểm)",
    badge: "ETS Standard 7 Parts",
    accent: "from-sky-600 to-cyan-600",
    summary: "Luyện chuẩn cấu trúc ETS từ TOEIC Bridge nền tảng → TOEIC L&R 7 Parts (990 điểm) kèm Speaking & Writing công sở.",
    includesSpeakingWriting: true,
    stages: [
      { id: "toeic-a2", levelTag: "A2", title: "Chặng 1 · Khởi động Tiếng Anh Giao tiếp A2", subtitle: "Từ vựng công sở cơ bản, email ngắn & nghe thông báo", targetScoreText: "≥ 400 TOEIC" },
      { id: "toeic-br", levelTag: "TOEIC Bridge", title: "Chặng 2 · ETS TOEIC Bridge (A1–B1)", subtitle: "Làm quen mô tả tranh, hỏi-đáp nhanh & thông báo văn phòng", targetScoreText: "≥ 70/100" },
      { id: "toeic-lr", levelTag: "TOEIC L&R", title: "Chặng 3 · ETS TOEIC L&R Full 7 Parts", subtitle: "Part 1–4 Listening + Part 5–7 Grammar, Email, Hóa đơn & Lịch trình", targetScoreText: "≥ 700 / 990" },
      { id: "toeic-b2", levelTag: "B2", title: "Chặng 4 · Chinh phục TOEIC 850–950+", subtitle: "Xử lý bẫy ngữ nghĩa, tài chính, HR & đọc hiểu đa văn bản", targetScoreText: "≥ 850 / 990" },
    ],
  },
  {
    id: "hsk3-full",
    languageCode: "zh",
    name: "Lộ trình HSK 3.0 Quốc tế (Cấp 1 → Cấp 9)",
    badge: "ChineseTest.cn HSK 3.0",
    accent: "from-rose-600 to-red-600",
    summary: "Đi trọn vẹn toàn bộ 9 bậc năng lực HSK 3.0 chuẩn Hanban/CTI từ sơ cấp HSK 1–3, trung cấp HSK 4–6 đến cao cấp HSK 7–9.",
    includesSpeakingWriting: true,
    stages: [
      { id: "zh-h1", levelTag: "HSK 1", title: "HSK 1 · Nhập môn", subtitle: "Nghe & Đọc hiểu cơ bản", targetScoreText: "≥ 120/200" },
      { id: "zh-h2", levelTag: "HSK 2", title: "HSK 2 · Sơ cấp II", subtitle: "Hội thoại & câu chữ 比", targetScoreText: "≥ 120/200" },
      { id: "zh-h3", levelTag: "HSK 3", title: "HSK 3 · Sơ-Trung cấp", subtitle: "Nghe – Đọc – Sắp xếp câu", targetScoreText: "≥ 180/300" },
      { id: "zh-h4", levelTag: "HSK 4", title: "HSK 4 · Trung cấp", subtitle: "Ngữ pháp & viết câu chủ đề", targetScoreText: "≥ 180/300" },
      { id: "zh-h5", levelTag: "HSK 5", title: "HSK 5 · Trung Cao cấp", subtitle: "Đọc báo & viết luận ngắn", targetScoreText: "≥ 180/300" },
      { id: "zh-h6", levelTag: "HSK 6", title: "HSK 6 · Cao cấp", subtitle: "Sửa câu bệnh & đọc sâu", targetScoreText: "≥ 180/300" },
      { id: "zh-h79", levelTag: "HSK 7-9", title: "HSK 7–9 · Tinh hoa (3.0)", subtitle: "Học thuật, Thành ngữ & Dịch thuật", targetScoreText: "Đạt Bậc 7–9" },
    ],
  },
  {
    id: "tocfl-full",
    languageCode: "zh",
    name: "Lộ trình TOCFL Phồn thể Đài Loan (Novice → Band C)",
    badge: "SC-TOP Taiwan · 繁體字",
    accent: "from-amber-600 to-orange-600",
    summary: "Chuyên biệt tiếng Hoa Phồn thể Đài Loan (zh-TW) với đầy đủ 4 bậc Novice → Band A → Band B → Band C, kèm Audio giọng Đài & Transcript.",
    includesSpeakingWriting: false,
    stages: [
      { id: "tocfl-0", levelTag: "TOCFL Novice", title: "Chặng 1 · TOCFL 準備級 (Novice)", subtitle: "Làm quen chữ Phồn thể, MRT, trà sữa & biển hiệu Đài Loan", targetScoreText: "≥ 48 / 80" },
      { id: "tocfl-a", levelTag: "TOCFL Band A", title: "Chặng 2 · TOCFL 基礎級 (Band A · A1–A2)", subtitle: "Giao tiếp sinh hoạt, cao tốc Đài Loan & email trường học", targetScoreText: "≥ 52 / 80" },
      { id: "tocfl-b", levelTag: "TOCFL Band B", title: "Chặng 3 · TOCFL 進階高階級 (Band B · B1–B2)", subtitle: "Tin tức xã hội, môi trường, làm việc từ xa & suy luận", targetScoreText: "≥ 52 / 80" },
      { id: "tocfl-c", levelTag: "TOCFL Band C", title: "Chặng 4 · TOCFL 流利精通級 (Band C · C1–C2)", subtitle: "Kinh tế tuần hoàn, diễn thuyết học thuật & thành ngữ Phồn thể", targetScoreText: "≥ 56 / 80" },
    ],
  },
  {
    id: "topik-full",
    languageCode: "ko",
    name: "Lộ trình TOPIK I & II (Cấp 1 → Cấp 6)",
    badge: "NIIED Korea",
    accent: "from-pink-600 to-rose-600",
    summary: "Hoàn thành trọn vẹn 6 cấp độ kỳ thi năng lực tiếng Hàn TOPIK từ sơ cấp (TOPIK 1–2) đến cao cấp (TOPIK 5–6).",
    includesSpeakingWriting: true,
    stages: [
      { id: "ko-1", levelTag: "TOPIK 1", title: "TOPIK 1", subtitle: "Sơ cấp I", targetScoreText: "≥ 120/200" },
      { id: "ko-2", levelTag: "TOPIK 2", title: "TOPIK 2", subtitle: "Sơ cấp II", targetScoreText: "≥ 140/200" },
      { id: "ko-3", levelTag: "TOPIK 3", title: "TOPIK 3", subtitle: "Trung cấp I", targetScoreText: "≥ 180/300" },
      { id: "ko-4", levelTag: "TOPIK 4", title: "TOPIK 4", subtitle: "Trung cấp II", targetScoreText: "≥ 200/300" },
      { id: "ko-5", levelTag: "TOPIK 5", title: "TOPIK 5", subtitle: "Cao cấp I", targetScoreText: "≥ 210/300" },
      { id: "ko-6", levelTag: "TOPIK 6", title: "TOPIK 6", subtitle: "Cao cấp II", targetScoreText: "≥ 230/300" },
    ],
  },
  {
    id: "goethe-full",
    languageCode: "de",
    name: "Lộ trình Goethe-Zertifikat (A1 → C2)",
    badge: "Goethe-Institut",
    accent: "from-emerald-600 to-teal-600",
    summary: "Chinh phục đủ 6 chứng chỉ tiếng Đức chuẩn khung tham chiếu Châu Âu từ Start Deutsch 1 (A1) đến Goethe C2 GDS.",
    includesSpeakingWriting: true,
    stages: [
      { id: "de-a1", levelTag: "A1", title: "Goethe A1", subtitle: "Start Deutsch 1", targetScoreText: "≥ 60/100" },
      { id: "de-a2", levelTag: "A2", title: "Goethe A2", subtitle: "Giao tiếp sinh hoạt", targetScoreText: "≥ 65/100" },
      { id: "de-b1", levelTag: "B1", title: "Goethe B1", subtitle: "Du học nghề & định cư", targetScoreText: "≥ 65/100" },
      { id: "de-b2", levelTag: "B2", title: "Goethe B2", subtitle: "Đại học & công việc", targetScoreText: "≥ 70/100" },
      { id: "de-c1", levelTag: "C1", title: "Goethe C1", subtitle: "Học thuật & TestDaF", targetScoreText: "≥ 70/100" },
      { id: "de-c2", levelTag: "C2", title: "Goethe C2", subtitle: "Trình độ bản xứ GDS", targetScoreText: "≥ 75/100" },
    ],
  },
];

export interface SpeakingCueCard {
  id: string;
  examSystem: string;
  languageCode: LanguageCode;
  partLabel: string;
  prompt: string;
  bullets: string[];
  prepSeconds: number;
  speakSeconds: number;
  sampleHighBand: string;
}

export const SPEAKING_CUE_CARDS: SpeakingCueCard[] = [
  {
    id: "ielts-spk-p2-1",
    examSystem: "IELTS Speaking · Part 2 Cue Card",
    languageCode: "en",
    partLabel: "Part 2 (1p chuẩn bị · 2p nói)",
    prompt: "Describe a useful skill you learned outside of school or university.",
    bullets: [
      "What the skill is and when you learned it",
      "How you practiced or who helped you learn it",
      "Why this skill has been valuable in your daily life or career",
    ],
    prepSeconds: 60,
    speakSeconds: 120,
    sampleHighBand: "One genuinely transformative skill I picked up outside formal schooling is conversational touch-typing and structured note-taking. I started teaching myself two years ago using daily twenty-minute drills, and it has dramatically boosted both my study efficiency and confidence during online meetings.",
  },
  {
    id: "ielts-spk-p3-1",
    examSystem: "IELTS Speaking · Part 3 Discussion",
    languageCode: "en",
    partLabel: "Part 3 (Thảo luận chuyên sâu)",
    prompt: "Do you think artificial intelligence will make learning foreign languages less necessary in the future?",
    bullets: [
      "Give a clear stance right away",
      "Contrast instant translation apps with deep cultural empathy & trust",
      "Support with a concrete workplace or travel example",
    ],
    prepSeconds: 20,
    speakSeconds: 90,
    sampleHighBand: "While real-time translation tools are undeniably convenient for basic travel, I firmly believe learning foreign languages will remain indispensable. Speaking a partner's language builds authentic cultural trust and nuance that no automated earpiece can replicate in diplomacy or business.",
  },
  {
    id: "toeic-spk-1",
    examSystem: "TOEIC Speaking · Propose a Solution",
    languageCode: "en",
    partLabel: "Question 10 (45s chuẩn bị · 60s nói)",
    prompt: "A client left a voicemail saying their shipment of 50 office chairs arrived with 6 damaged items before tomorrow's opening event. Propose a practical solution.",
    bullets: [
      "Acknowledge the problem and apologize professionally",
      "Propose an immediate replacement courier or local rental backup",
      "Confirm follow-up contact details",
    ],
    prepSeconds: 45,
    speakSeconds: 60,
    sampleHighBand: "Hello Mr. Lee, this is Linh from Customer Care. I sincerely apologize for the six damaged chairs in your shipment. I have already arranged an express courier to deliver six brand-new replacements before eight a.m. tomorrow at zero cost, and I will text you the live tracking link within ten minutes.",
  },
  {
    id: "hskk-adv-1",
    examSystem: "HSKK Cao cấp / HSK 3.0 Speaking",
    languageCode: "zh",
    partLabel: "朗读与回答问题 (Chuẩn bị 45s · Nói 90s)",
    prompt: "请谈谈你坚持学习一门外语的经验，以及它给你的生活带来了哪些积极变化？",
    bullets: [
      "Chia sẻ thói quen học mỗi ngày (每天坚持听说读写)",
      "Nêu một kỷ niệm hoặc bước ngoặt đáng nhớ",
      "Kết luận bằng giá trị lâu dài về cơ hội và tầm nhìn",
    ],
    prepSeconds: 45,
    speakSeconds: 90,
    sampleHighBand: "坚持学习外语最重要的是把练习融入日常生活。我每天早上花二十分钟跟读新闻并复习生词。经过一年的积累，我不仅能自信地与母语者交流，还通过阅读原版资料拓宽了自己的国际视野。",
  },
];

export const OFFICIAL_EXAM_RESOURCES = [
  {
    org: "IELTS.org (Chính thức)",
    badge: "IELTS Academic & GT",
    desc: "Đề mẫu chính thức Listening, Reading, Writing Task 1 & 2, Speaking Part 1–3.",
    url: "https://www.ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test",
  },
  {
    org: "British Council",
    badge: "Free Mock Tests",
    desc: "Đề luyện thử đủ 4 kỹ năng IELTS Academic & General Training kèm đáp án.",
    url: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests",
  },
  {
    org: "IDP IELTS",
    badge: "Practice & Band Guide",
    desc: "Bài thi thử 4 kỹ năng, bài mẫu band cao và hướng dẫn tiêu chí chấm điểm.",
    url: "https://ielts.idp.com/prepare/practice-test",
  },
  {
    org: "ETS TOEIC",
    badge: "L&R · S&W · Bridge",
    desc: "Đề mẫu và tài liệu luyện thi chính thức từ đơn vị sở hữu kỳ thi TOEIC.",
    url: "https://www.ets.org/toeic/test-takers/prepare.html",
  },
  {
    org: "ChineseTest.cn (CTI)",
    badge: "HSK 3.0 (Cấp 1–9)",
    desc: "Trang thi HSK chính thức: đề mẫu, đề cương, chữ Hán, ngữ pháp & thi thử.",
    url: "https://www.chinesetest.cn/hsk",
  },
  {
    org: "TOCFL Đài Loan",
    badge: "Phồn thể · Novice–Band C",
    desc: "Kho đề thi thử TOCFL có Audio MP3, đáp án, Transcript và bảng tính điểm.",
    url: "https://www.istocfl.com/?page_id=52",
  },
];
