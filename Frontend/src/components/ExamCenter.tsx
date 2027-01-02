"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Award,
  Clock,
  Volume2,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Shuffle,
  Flag,
  Headphones,
  BookOpen,
  PenTool,
  Layers,
  History,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  ShieldAlert,
  FileCheck2,
  Info,
  Search,
} from "lucide-react";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { recordMistake } from "@/lib/mistakes";
import FlagIcon from "./FlagIcon";
import EssayGraderStudio from "./EssayGraderStudio";
import ExamPathwayStudio from "./exam/ExamPathwayStudio";
import { EXTRA_OFFICIAL_SPECS, convertOfficialScore } from "./exam/examBlueprints";
import {
  LANG_META,
  type ExamAttemptSummaryDto,
  type ExamDetailDto,
  type ExamQuestionDto,
  type ExamResultDto,
  type ExamSummaryDto,
  type LanguageCode,
} from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode | "all";
  onStreakUpdated: () => void;
}

interface OfficialSpec {
  certFull: string;
  totalOfficialQuestions: string;
  officialDuration: string;
  passRule: string;
  parts: { skill: string; detail: string; time: string; points: string }[];
}

const OFFICIAL_SPECS: Record<string, OfficialSpec> = {
  // ===== HSK 1–6 (Hanban / ChineseTest.cn exact structure) =====
  "zh:HSK 1": {
    certFull: "汉语水平考试 HSK (Cấp độ 1)",
    totalOfficialQuestions: "40 câu (150 từ cốt lõi)",
    officialDuration: "~40 phút (gồm 3p tô phiếu & 5p điền thông tin)",
    passRule: "Đạt ≥ 120 / 200 điểm (60%)",
    parts: [
      { skill: "Nghe hiểu (听力)", detail: "20 câu · 4 phần (5 câu/phần)", time: "~15 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (阅读)", detail: "20 câu · 4 phần (5 câu/phần)", time: "17 phút", points: "100 điểm" },
    ],
  },
  "zh:HSK 2": {
    certFull: "汉语水平考试 HSK (Cấp độ 2)",
    totalOfficialQuestions: "60 câu (300 từ)",
    officialDuration: "~50 phút (gồm 3p tô phiếu & 5p điền thông tin)",
    passRule: "Đạt ≥ 120 / 200 điểm (60%)",
    parts: [
      { skill: "Nghe hiểu (听力)", detail: "35 câu · 4 phần (10/10/10/5 câu)", time: "~25 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (阅读)", detail: "25 câu · 4 phần (5/5/5/10 câu)", time: "22 phút", points: "100 điểm" },
    ],
  },
  "zh:HSK 3": {
    certFull: "汉语水平考试 HSK (Cấp độ 3)",
    totalOfficialQuestions: "80 câu (600 từ)",
    officialDuration: "~85 phút (gồm 5p tô phiếu & 5p điền thông tin)",
    passRule: "Đạt ≥ 180 / 300 điểm (60%)",
    parts: [
      { skill: "Nghe hiểu (听力)", detail: "40 câu · 4 phần (10 câu/phần)", time: "~35 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (阅读)", detail: "30 câu · 3 phần (10 câu/phần)", time: "30 phút", points: "100 điểm" },
      { skill: "Viết (书写)", detail: "10 câu · 2 phần (连词成句 & điền Hán tự)", time: "15 phút", points: "100 điểm" },
    ],
  },
  "zh:HSK 4": {
    certFull: "汉语水平考试 HSK (Cấp độ 4)",
    totalOfficialQuestions: "100 câu (1.200 từ)",
    officialDuration: "~100 phút (gồm 5p tô phiếu & 5p điền thông tin)",
    passRule: "Đạt ≥ 180 / 300 điểm (60%)",
    parts: [
      { skill: "Nghe hiểu (听力)", detail: "45 câu · 3 phần (10/15/20 câu)", time: "~30 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (阅读)", detail: "40 câu · 3 phần (10/10/20 câu)", time: "40 phút", points: "100 điểm" },
      { skill: "Viết (书写)", detail: "15 câu · Phần 1 (10 câu/40đ) + Phần 2 (5 câu/60đ)", time: "25 phút", points: "100 điểm" },
    ],
  },
  "zh:HSK 5": {
    certFull: "汉语水平考试 HSK (Cấp độ 5)",
    totalOfficialQuestions: "100 câu (2.500 từ)",
    officialDuration: "~125 phút (gồm 5p tô phiếu & 5p điền thông tin)",
    passRule: "Đạt ≥ 180 / 300 điểm (60%)",
    parts: [
      { skill: "Nghe hiểu (听力)", detail: "45 câu · 2 phần (20/25 câu)", time: "~30 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (阅读)", detail: "45 câu · 3 phần (15/10/20 câu)", time: "45 phút", points: "100 điểm" },
      { skill: "Viết (书写)", detail: "10 câu · Phần 1 (8 câu) + 2 bài luận ngắn", time: "40 phút", points: "100 điểm" },
    ],
  },
  "zh:HSK 6": {
    certFull: "汉语水平考试 HSK (Cấp độ 6)",
    totalOfficialQuestions: "101 câu (5.000+ từ)",
    officialDuration: "~135 phút (gồm 5p tô phiếu & 5p điền thông tin)",
    passRule: "Đạt ≥ 180 / 300 điểm (60%)",
    parts: [
      { skill: "Nghe hiểu (听力)", detail: "50 câu · 3 phần (15/15/20 câu)", time: "~35 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (阅读)", detail: "50 câu · 4 phần (找语病, điền từ, đọc sâu)", time: "50 phút", points: "100 điểm" },
      { skill: "Viết tóm tắt (缩写)", detail: "1 bài đọc 1.000 chữ trong 10p & tóm tắt ~400 chữ", time: "45 phút", points: "100 điểm" },
    ],
  },

  // ===== CAMBRIDGE / IELTS A1–C2 =====
  "en:A1": {
    certFull: "Cambridge CEFR A1 Foundation",
    totalOfficialQuestions: "35 câu cơ bản",
    officialDuration: "~60 phút chuẩn",
    passRule: "Đạt ≥ 65%",
    parts: [
      { skill: "Listening", detail: "Hội thoại ngắn, số đếm & chỉ đường cơ bản", time: "20 phút", points: "35%" },
      { skill: "Reading & Vocabulary", detail: "Biển báo, tin nhắn ngắn & từ vựng thiết yếu", time: "25 phút", points: "40%" },
      { skill: "Writing", detail: "Hoàn thành câu & tin nhắn đơn giản", time: "15 phút", points: "25%" },
    ],
  },
  "en:A2": {
    certFull: "Cambridge A2 Key (KET)",
    totalOfficialQuestions: "57 câu (3 phần thi)",
    officialDuration: "~100 phút chuẩn",
    passRule: "Đạt ≥ 120 / 150 (Cambridge Scale)",
    parts: [
      { skill: "Reading & Writing", detail: "7 phần (32 câu): Biển báo, Cloze, Email & Story", time: "60 phút", points: "50%" },
      { skill: "Listening", detail: "5 phần (25 câu): Hội thoại ngắn & thông báo", time: "30 phút", points: "25%" },
      { skill: "Speaking", detail: "Phỏng vấn & thảo luận cặp đôi", time: "8–10 phút", points: "25%" },
    ],
  },
  "en:B1": {
    certFull: "Cambridge B1 Preliminary (PET)",
    totalOfficialQuestions: "60+ câu (4 kỹ năng)",
    officialDuration: "~135 phút chuẩn",
    passRule: "Đạt ≥ 140 / 170 (Cambridge Scale)",
    parts: [
      { skill: "Reading", detail: "6 phần (32 câu): Matching, Gapped text, Cloze", time: "45 phút", points: "25%" },
      { skill: "Writing", detail: "2 bài viết (Email ~100 từ + Article/Story)", time: "45 phút", points: "25%" },
      { skill: "Listening", detail: "4 phần (25 câu): Hội thoại, phỏng vấn & độc thoại", time: "30 phút", points: "25%" },
    ],
  },
  "en:B2": {
    certFull: "IELTS 6.5 / Cambridge B2 First (FCE)",
    totalOfficialQuestions: "80 câu (IELTS) / 52 câu (FCE)",
    officialDuration: "~165 phút chuẩn",
    passRule: "IELTS Band ≥ 6.5 hoặc FCE ≥ 160",
    parts: [
      { skill: "Listening", detail: "4 phần (40 câu IELTS): Hội thoại học thuật & bài giảng", time: "30 phút", points: "Band 0–9" },
      { skill: "Reading & Use of English", detail: "3 bài đọc học thuật (40 câu) · Inference & Cloze", time: "60 phút", points: "Band 0–9" },
      { skill: "Writing", detail: "Task 1 (Biểu đồ/Báo cáo) + Task 2 (Bài luận 250 từ)", time: "60 phút", points: "Band 0–9" },
    ],
  },
  "en:C1": {
    certFull: "IELTS 8.0 / Cambridge C1 Advanced (CAE)",
    totalOfficialQuestions: "80 câu học thuật cao cấp",
    officialDuration: "~175 phút chuẩn",
    passRule: "IELTS Band ≥ 7.5–8.0 hoặc CAE ≥ 180",
    parts: [
      { skill: "Listening", detail: "Bài giảng chuyên sâu, tranh luận học thuật & hàm ý", time: "40 phút", points: "Band 0–9" },
      { skill: "Reading & Use of English", detail: "Đọc báo kinh tế/khoa học, Lexical Cloze & Inversion", time: "60 phút", points: "Band 0–9" },
      { skill: "Writing", detail: "Academic Hedging, Essay lập luận đa chiều", time: "60 phút", points: "Band 0–9" },
    ],
  },
  "en:C2": {
    certFull: "Cambridge C2 Proficiency (CPE)",
    totalOfficialQuestions: "Chuẩn bản xứ cao nhất CEFR",
    officialDuration: "~220 phút chuẩn",
    passRule: "Đạt ≥ 200 / 230 (Cambridge Scale)",
    parts: [
      { skill: "Reading & Use of English", detail: "7 phần (53 câu): Thành ngữ, sắc thái & tiểu luận", time: "90 phút", points: "40%" },
      { skill: "Writing", detail: "2 bài viết phân tích & phê bình nâng cao", time: "90 phút", points: "20%" },
      { skill: "Listening", detail: "4 phần (30 câu): Tranh luận, diễn thuyết bản xứ", time: "40 phút", points: "20%" },
    ],
  },

  // ===== TOPIK I & II (NIIED exact structure) =====
  "ko:TOPIK 1": {
    certFull: "한국어능력시험 TOPIK I (Cấp 1)",
    totalOfficialQuestions: "70 câu (Nghe 30 + Đọc 40)",
    officialDuration: "100 phút liên tục",
    passRule: "Đạt Cấp 1: ≥ 80 / 200 điểm",
    parts: [
      { skill: "Nghe hiểu (듣기)", detail: "30 câu · Hội thoại ngắn, chọn câu tiếp nối (이어질 말)", time: "40 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (읽기)", detail: "40 câu · Biển báo, chủ đề đoạn văn & thông tin chi tiết", time: "60 phút", points: "100 điểm" },
    ],
  },
  "ko:TOPIK 2": {
    certFull: "한국어능력시험 TOPIK I (Cấp 2)",
    totalOfficialQuestions: "70 câu (Nghe 30 + Đọc 40)",
    officialDuration: "100 phút liên tục",
    passRule: "Đạt Cấp 2: ≥ 140 / 200 điểm",
    parts: [
      { skill: "Nghe hiểu (듣기)", detail: "30 câu · Lý do, địa điểm, hành động tiếp theo", time: "40 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (읽기)", detail: "40 câu · Tin nhắn, quảng cáo, đoạn văn đời sống", time: "60 phút", points: "100 điểm" },
    ],
  },
  "ko:TOPIK 3": {
    certFull: "한국어능력시험 TOPIK II (Cấp 3)",
    totalOfficialQuestions: "104 câu (Nghe 50 + Viết 4 + Đọc 50)",
    officialDuration: "180 phút (2 ca thi)",
    passRule: "Đạt Cấp 3: ≥ 120 / 300 điểm",
    parts: [
      { skill: "Nghe hiểu (듣기)", detail: "50 câu · Phỏng vấn, bản tin ngắn & hội thoại công sở", time: "60 phút", points: "100 điểm" },
      { skill: "Viết (쓰기)", detail: "4 câu · Câu 51–52 điền câu, Câu 53 biểu đồ, Câu 54 luận", time: "50 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (읽기)", detail: "50 câu · Sắp xếp thứ tự (가)(나)(다)(라), ngữ pháp", time: "70 phút", points: "100 điểm" },
    ],
  },
  "ko:TOPIK 4": {
    certFull: "한국어능력시험 TOPIK II (Cấp 4)",
    totalOfficialQuestions: "104 câu (Nghe 50 + Viết 4 + Đọc 50)",
    officialDuration: "180 phút (2 ca thi)",
    passRule: "Đạt Cấp 4: ≥ 150 / 300 điểm",
    parts: [
      { skill: "Nghe hiểu (듣기)", detail: "50 câu · Tin tức thời sự, phỏng vấn chuyên gia", time: "60 phút", points: "100 điểm" },
      { skill: "Viết (쓰기)", detail: "Trọng tâm mô tả biểu đồ Câu 53 (200–300 chữ)", time: "50 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (읽기)", detail: "50 câu · Tiêu đề báo (25–27번), nội dung khớp", time: "70 phút", points: "100 điểm" },
    ],
  },
  "ko:TOPIK 5": {
    certFull: "한국어능력시험 TOPIK II (Cấp 5)",
    totalOfficialQuestions: "104 câu (Nghe 50 + Viết 4 + Đọc 50)",
    officialDuration: "180 phút (2 ca thi)",
    passRule: "Đạt Cấp 5: ≥ 190 / 300 điểm",
    parts: [
      { skill: "Nghe hiểu (듣기)", detail: "50 câu · Diễn thuyết xã hội, kinh tế & văn hóa", time: "60 phút", points: "100 điểm" },
      { skill: "Viết (쓰기)", detail: "Bài luận nghị luận Câu 54 (600–700 chữ)", time: "50 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (읽기)", detail: "50 câu · Thái độ tác giả (화자의 태도), quán dụng ngữ", time: "70 phút", points: "100 điểm" },
    ],
  },
  "ko:TOPIK 6": {
    certFull: "한국어능력시험 TOPIK II (Cấp 6)",
    totalOfficialQuestions: "104 câu (Nghe 50 + Viết 4 + Đọc 50)",
    officialDuration: "180 phút (2 ca thi)",
    passRule: "Đạt Cấp 6: ≥ 230 / 300 điểm",
    parts: [
      { skill: "Nghe hiểu (듣기)", detail: "50 câu · Tranh luận chuyên sâu & tài liệu học thuật", time: "60 phút", points: "100 điểm" },
      { skill: "Viết (쓰기)", detail: "Nghị luận học thuật Câu 54 chuẩn văn viết cao cấp", time: "50 phút", points: "100 điểm" },
      { skill: "Đọc hiểu (읽기)", detail: "50 câu · Tứ tự thành ngữ Hán-Hàn, phê bình chuyên ngành", time: "70 phút", points: "100 điểm" },
    ],
  },

  // ===== GOETHE-ZERTIFIKAT A1–C2 =====
  "de:A1": {
    certFull: "Goethe-Zertifikat A1: Start Deutsch 1",
    totalOfficialQuestions: "4 kỹ năng chuẩn Goethe-Institut",
    officialDuration: "~80 phút (Viết 65p + Nói 15p)",
    passRule: "Đạt ≥ 60 / 100 điểm (60%)",
    parts: [
      { skill: "Hören (Nghe)", detail: "3 phần (15 câu): Hội thoại ngắn, loa nhà ga, tin nhắn thoại", time: "20 phút", points: "25 điểm" },
      { skill: "Lesen (Đọc)", detail: "3 phần (15 câu): Email ngắn, quảng cáo, biển báo công cộng", time: "25 phút", points: "25 điểm" },
      { skill: "Schreiben (Viết)", detail: "2 phần: Điền biểu mẫu & viết email ~30 từ", time: "20 phút", points: "25 điểm" },
    ],
  },
  "de:A2": {
    certFull: "Goethe-Zertifikat A2",
    totalOfficialQuestions: "4 kỹ năng chuẩn Goethe-Institut",
    officialDuration: "~105 phút chuẩn",
    passRule: "Đạt ≥ 60 / 100 điểm (60%)",
    parts: [
      { skill: "Hören (Nghe)", detail: "4 phần (20 câu): Radio, hội thoại đời sống & phỏng vấn", time: "30 phút", points: "25 điểm" },
      { skill: "Lesen (Đọc)", detail: "4 phần (20 câu): Bài báo ngắn, bảng thông tin, email", time: "30 phút", points: "25 điểm" },
      { skill: "Schreiben (Viết)", detail: "2 phần: Tin nhắn SMS & email bán trang trọng", time: "30 phút", points: "25 điểm" },
    ],
  },
  "de:B1": {
    certFull: "Goethe-Zertifikat B1 (Chuẩn Du học nghề / Định cư)",
    totalOfficialQuestions: "4 mô-đun độc lập chuẩn Goethe",
    officialDuration: "~180 phút (4 mô-đun)",
    passRule: "Đạt ≥ 60% mỗi mô-đun",
    parts: [
      { skill: "Lesen (Đọc)", detail: "5 phần (30 câu): Blog, báo chí, nội quy & bình luận", time: "65 phút", points: "100 điểm" },
      { skill: "Hören (Nghe)", detail: "4 phần (30 câu): Bản tin, hướng dẫn, thảo luận radio", time: "40 phút", points: "100 điểm" },
      { skill: "Schreiben (Viết)", detail: "3 bài: Email bạn bè, nêu quan điểm diễn đàn, thư trang trọng", time: "60 phút", points: "100 điểm" },
    ],
  },
  "de:B2": {
    certFull: "Goethe-Zertifikat B2",
    totalOfficialQuestions: "4 mô-đun độc lập chuẩn Goethe",
    officialDuration: "~195 phút (4 mô-đun)",
    passRule: "Đạt ≥ 60% mỗi mô-đun",
    parts: [
      { skill: "Lesen (Đọc)", detail: "5 phần (30 câu): Báo kinh tế-xã hội, quy định & bình luận", time: "65 phút", points: "100 điểm" },
      { skill: "Hören (Nghe)", detail: "4 phần (30 câu): Phỏng vấn chuyên gia & tọa đàm", time: "40 phút", points: "100 điểm" },
      { skill: "Schreiben (Viết)", detail: "2 bài: Bài viết diễn đàn (~150 từ) + Thư công sở/khiếu nại", time: "75 phút", points: "100 điểm" },
    ],
  },
  "de:C1": {
    certFull: "Goethe-Zertifikat C1 / TestDaF",
    totalOfficialQuestions: "4 mô-đun học thuật đại học Đức",
    officialDuration: "~205 phút chuẩn",
    passRule: "Đạt ≥ 60% (hoặc TDN 4 TestDaF)",
    parts: [
      { skill: "Lesen (Đọc)", detail: "4 phần: Văn bản khoa học, Nominalstil & điền từ chuyên sâu", time: "65 phút", points: "100 điểm" },
      { skill: "Hören (Nghe)", detail: "4 phần: Podcast học thuật, phỏng vấn & bài giảng", time: "40 phút", points: "100 điểm" },
      { skill: "Schreiben (Viết)", detail: "2 bài: Nghị luận học thuật & tóm tắt báo cáo", time: "75 phút", points: "100 điểm" },
    ],
  },
  "de:C2": {
    certFull: "Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom (GDS)",
    totalOfficialQuestions: "Chuẩn cao nhất tiếng Đức",
    officialDuration: "~210 phút chuẩn",
    passRule: "Đạt ≥ 60% mỗi mô-đun",
    parts: [
      { skill: "Lesen (Đọc)", detail: "4 phần: Tiểu luận Feuilleton, triết học & phân tích sắc thái", time: "80 phút", points: "100 điểm" },
      { skill: "Hören (Nghe)", detail: "3 phần: Tọa đàm chuyên môn & bình luận báo chí bản xứ", time: "35 phút", points: "100 điểm" },
      { skill: "Schreiben (Viết)", detail: "Chuyển đổi cấu trúc C2 & viết bài luận phản biện sâu", time: "80 phút", points: "100 điểm" },
    ],
  },
};

const LANG_TRACKS: {
  code: LanguageCode;
  name: string;
  system: string;
  levels: { tag: string; cert: string; desc: string }[];
}[] = [
  {
    code: "en",
    name: "Tiếng Anh",
    system: "IELTS · TOEIC ETS · Cambridge CEFR",
    levels: [
      { tag: "A1", cert: "Cambridge A1", desc: "Nền tảng cơ bản" },
      { tag: "A2", cert: "Cambridge A2 KET", desc: "Giao tiếp đời sống" },
      { tag: "B1", cert: "Cambridge B1 PET", desc: "Trung cấp độc lập" },
      { tag: "B2", cert: "IELTS 6.5 / FCE", desc: "Trung cao cấp" },
      { tag: "C1", cert: "IELTS 8.0 / CAE", desc: "Học thuật cao cấp" },
      { tag: "C2", cert: "Cambridge C2 CPE", desc: "Thành thạo bản xứ" },
      { tag: "IELTS Academic", cert: "IELTS Academic", desc: "Band 6.5–8.5 · Du học" },
      { tag: "IELTS General", cert: "IELTS General", desc: "Định cư & Công sở" },
      { tag: "TOEIC L&R", cert: "ETS TOEIC 990", desc: "Chuẩn 7 Parts L&R" },
      { tag: "TOEIC Bridge", cert: "TOEIC Bridge", desc: "Nền tảng A1–B1" },
    ],
  },
  {
    code: "zh",
    name: "Tiếng Trung",
    system: "HSK 3.0 (1→9) & TOCFL Phồn thể",
    levels: [
      { tag: "HSK 1", cert: "HSK Cấp 1", desc: "40 câu · 380 từ" },
      { tag: "HSK 2", cert: "HSK Cấp 2", desc: "60 câu · 550 từ" },
      { tag: "HSK 3", cert: "HSK Cấp 3", desc: "80 câu · 1.100 từ" },
      { tag: "HSK 4", cert: "HSK Cấp 4", desc: "100 câu · 1.800 từ" },
      { tag: "HSK 5", cert: "HSK Cấp 5", desc: "100 câu · 2.800 từ" },
      { tag: "HSK 6", cert: "HSK Cấp 6", desc: "101 câu · 4.500 từ" },
      { tag: "HSK 7-9", cert: "HSK 3.0 (7–9)", desc: "Cao cấp · 10.600 từ" },
      { tag: "TOCFL Novice", cert: "TOCFL 準備級", desc: "Phồn thể Nhập môn" },
      { tag: "TOCFL Band A", cert: "TOCFL 基礎級", desc: "Phồn thể A1–A2" },
      { tag: "TOCFL Band B", cert: "TOCFL 進階高階", desc: "Phồn thể B1–B2" },
      { tag: "TOCFL Band C", cert: "TOCFL 流利精通", desc: "Phồn thể C1–C2" },
    ],
  },
  {
    code: "ko",
    name: "Tiếng Hàn",
    system: "Chứng chỉ TOPIK I & II",
    levels: [
      { tag: "TOPIK 1", cert: "TOPIK I · Cấp 1", desc: "70 câu · Sơ cấp I" },
      { tag: "TOPIK 2", cert: "TOPIK I · Cấp 2", desc: "70 câu · Sơ cấp II" },
      { tag: "TOPIK 3", cert: "TOPIK II · Cấp 3", desc: "104 câu · Trung cấp I" },
      { tag: "TOPIK 4", cert: "TOPIK II · Cấp 4", desc: "104 câu · Trung cấp II" },
      { tag: "TOPIK 5", cert: "TOPIK II · Cấp 5", desc: "104 câu · Cao cấp I" },
      { tag: "TOPIK 6", cert: "TOPIK II · Cấp 6", desc: "104 câu · Cao cấp II" },
    ],
  },
  {
    code: "de",
    name: "Tiếng Đức",
    system: "Goethe-Zertifikat A1 → C2",
    levels: [
      { tag: "A1", cert: "Start Deutsch 1", desc: "Goethe A1 cơ bản" },
      { tag: "A2", cert: "Goethe A2", desc: "Giao tiếp sinh hoạt" },
      { tag: "B1", cert: "Goethe B1", desc: "Định cư / Du học nghề" },
      { tag: "B2", cert: "Goethe B2", desc: "Công việc & Đại học" },
      { tag: "C1", cert: "Goethe C1 / TestDaF", desc: "Học thuật chuyên sâu" },
      { tag: "C2", cert: "Goethe C2 GDS", desc: "Trình độ bản xứ" },
    ],
  },
];

const SECTION_META: Record<
  ExamQuestionDto["section"],
  { label: string; partNum: string; icon: React.ComponentType<{ className?: string }>; cls: string }
> = {
  Listening: { label: "Nghe hiểu", partNum: "Phần 1", icon: Headphones, cls: "text-sky-300 bg-sky-500/15 border-sky-500/30" },
  Vocabulary: { label: "Từ vựng & Ngữ pháp", partNum: "Phần 2", icon: Layers, cls: "text-indigo-300 bg-indigo-500/15 border-indigo-500/30" },
  Reading: { label: "Đọc hiểu", partNum: "Phần 3", icon: BookOpen, cls: "text-emerald-300 bg-emerald-500/15 border-emerald-500/30" },
  Writing: { label: "Viết / Diễn đạt", partNum: "Phần 4", icon: PenTool, cls: "text-amber-300 bg-amber-500/15 border-amber-500/30" },
};

const OPTION_LETTERS = ["A", "B", "C", "D"];

function getExamPartGroup(exam: ExamSummaryDto): 1 | 2 | 3 | 4 {
  if (exam.examType.includes("Bộ 1") || (!exam.examType.includes("Bộ 2") && !exam.examType.includes("Bộ 3") && !exam.examType.includes("Practice"))) {
    return 1;
  }
  if (exam.examType.includes("Bộ 2")) return 2;
  if (exam.examType.includes("Bộ 3")) return 3;
  return 4;
}

export default function ExamCenter({ activeLanguage, onStreakUpdated }: Props) {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(
    activeLanguage === "all" ? "zh" : activeLanguage
  );
  const currentTrack = useMemo(
    () => LANG_TRACKS.find((t) => t.code === selectedLang) || LANG_TRACKS[0],
    [selectedLang]
  );
  const [selectedLevel, setSelectedLevel] = useState<string>(currentTrack.levels[0].tag);
  const [genCount, setGenCount] = useState<number>(40);
  const [paperSearch, setPaperSearch] = useState("");
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [lobbyMode, setLobbyMode] = useState<"mock" | "pathway" | "essay">("mock");
  const [audioRate, setAudioRate] = useState<number>(0.95);
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [revealedTranscripts, setRevealedTranscripts] = useState<Record<string, boolean>>({});

  const [allLangExams, setAllLangExams] = useState<ExamSummaryDto[]>([]);
  const [attempts, setAttempts] = useState<ExamAttemptSummaryDto[]>([]);
  const [generating, setGenerating] = useState(false);

  // Pre-exam briefing (chinesetest.online quiz landing screen) vs Active Exam Room
  const [briefingExam, setBriefingExam] = useState<ExamDetailDto | null>(null);
  const [loadingBriefing, setLoadingBriefing] = useState(false);

  // Active Exam Room State
  const [activeExam, setActiveExam] = useState<ExamDetailDto | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const [sectionFilter, setSectionFilter] = useState<ExamQuestionDto["section"] | "all">("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState<ExamResultDto | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (activeLanguage !== "all") {
      setSelectedLang(activeLanguage);
    }
  }, [activeLanguage]);

  useEffect(() => {
    setSelectedLevel(currentTrack.levels[0].tag);
    setPaperSearch("");
  }, [currentTrack]);

  useEffect(() => {
    api.getExams(selectedLang).then(setAllLangExams).catch(() => {});
    api.getExamAttempts().then(setAttempts).catch(() => {});
  }, [selectedLang]);

  // Countdown timer with automatic submission at 0
  useEffect(() => {
    if (!activeExam || result) return;
    if (secondsLeft <= 0) {
      if (startedAt > 0 && !submitting) {
        handleSubmit();
      }
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExam, result, secondsLeft]);

  const levelExams = useMemo(() => {
    const q = paperSearch.trim().toLowerCase();
    return allLangExams
      .filter((e) => e.levelTag === selectedLevel)
      .filter((e) => !q || e.title.toLowerCase().includes(q) || e.examType.toLowerCase().includes(q))
      .sort((a, b) => getExamPartGroup(a) - getExamPartGroup(b));
  }, [allLangExams, selectedLevel, paperSearch]);

  const groupedPapers = useMemo(() => {
    return [
      {
        part: 1,
        heading: `Phần 1: Bộ đề Chuẩn Quốc tế (${currentTrack.system})`,
        subtitle: "Đề biên soạn sát cấu trúc gốc (Nghe hiểu · Từ vựng · Đọc hiểu · Viết chuẩn chứng chỉ).",
        items: levelExams.filter((e) => getExamPartGroup(e) === 1),
      },
      {
        part: 2,
        heading: "Phần 2: Bộ đề Sưu tầm Thực tế (12 câu · 4 kỹ năng)",
        subtitle: "Kết hợp đoạn văn bản đời sống, hội thoại thực tế, điền từ ngữ cảnh và câu hỏi đọc hiểu chuẩn.",
        items: levelExams.filter((e) => getExamPartGroup(e) === 2),
      },
      {
        part: 3,
        heading: "Phần 3: Bộ đề Thi thử Online Tổng lực (15 câu · 2 bài Đọc hiểu)",
        subtitle: "Mô phỏng phòng thi online toàn diện kèm 2 văn bản đọc hiểu thực tế và bài nghe chuyên sâu.",
        items: levelExams.filter((e) => getExamPartGroup(e) === 3),
      },
      {
        part: 4,
        heading: "Phần 4: Bộ đề Mở rộng Bạn đã tạo",
        subtitle: "Các bộ đề luyện thêm rút ngẫu nhiên từ kho 21.300+ từ vựng chuẩn của hạng này.",
        items: levelExams.filter((e) => getExamPartGroup(e) === 4),
      },
    ].filter((g) => g.items.length > 0);
  }, [levelExams, currentTrack.system]);

  // Best score per level tag for the selected language
  const bestByLevel = useMemo(() => {
    const map: Record<string, { score: number; passed: boolean; count: number }> = {};
    for (const ex of allLangExams) {
      const prev = map[ex.levelTag] || { score: -1, passed: false, count: 0 };
      prev.count += 1;
      if (ex.bestScorePercent != null && ex.bestScorePercent > prev.score) {
        prev.score = ex.bestScorePercent;
        prev.passed = ex.bestScorePercent >= ex.passScorePercent;
      }
      map[ex.levelTag] = prev;
    }
    return map;
  }, [allLangExams]);

  async function openBriefing(examId: string) {
    setLoadingBriefing(true);
    try {
      const detail = await api.getExamDetail(examId);
      setBriefingExam(detail);
      setActiveExam(null);
      setResult(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setLoadingBriefing(false);
    }
  }

  async function startExamDirect(examId: string) {
    const detail = await api.getExamDetail(examId);
    enterExamRoom(detail);
  }

  async function handleGenerateExam() {
    setGenerating(true);
    try {
      const detail = await api.generateExam(selectedLang, selectedLevel, genCount);
      api.getExams(selectedLang).then(setAllLangExams).catch(() => {});
      setBriefingExam(detail);
      setActiveExam(null);
    } finally {
      setGenerating(false);
    }
  }

  function enterExamRoom(detail: ExamDetailDto) {
    setBriefingExam(null);
    setActiveExam(detail);
    setAnswers({});
    setFlagged(new Set());
    setPlayCounts({});
    setRevealedTranscripts({});
    setSectionFilter("all");
    setActiveIndex(0);
    setResult(null);
    setSecondsLeft(detail.summary.durationMinutes * 60);
    setStartedAt(Date.now());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit() {
    if (!activeExam || submitting) return;
    setSubmitting(true);
    try {
      const elapsed = Math.max(5, Math.round((Date.now() - startedAt) / 1000));
      const res = await api.submitExam(activeExam.summary.id, answers, elapsed);
      setResult(res);
      setSectionFilter("all");
      // Auto-save wrong answers into Mistake Notebook
      for (const d of res.details) {
        if (!d.isCorrect) {
          recordMistake({
            languageCode: activeExam.summary.languageCode,
            source: "exam",
            prompt: `[${activeExam.summary.levelTag}] ${d.prompt}`,
            yourAnswer: d.userAnswer || "(Bỏ trống)",
            correctAnswer: d.correctAnswer,
            explanationVi: d.explanationVi,
          });
        }
      }
      onStreakUpdated();
      api.getExams(selectedLang).then(setAllLangExams).catch(() => {});
      api.getExamAttempts().then(setAttempts).catch(() => {});
    } finally {
      setSubmitting(false);
    }
  }

  function toggleFlag(qId: string) {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  }

  function playExamAudio(q: ExamQuestionDto) {
    if (!q.audioText || !activeExam) return;
    speakText(q.audioText, activeExam.summary.languageCode, audioRate);
    setPlayCounts((prev) => ({ ...prev, [q.id]: (prev[q.id] || 0) + 1 }));
  }

  const fmtTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const promptTextSize =
    fontSize === "sm" ? "text-sm leading-6" : fontSize === "lg" ? "text-lg leading-8" : "text-[15.5px] leading-7";
  const passageTextSize =
    fontSize === "sm" ? "text-xs leading-6" : fontSize === "lg" ? "text-base leading-8" : "text-sm leading-7";

  const currentSpec =
    OFFICIAL_SPECS[`${selectedLang}:${selectedLevel}`] ||
    EXTRA_OFFICIAL_SPECS[`${selectedLang}:${selectedLevel}`];

  /* ==================== 1. PRE-EXAM BRIEFING SCREEN (chinesetest.online Quiz Landing) ==================== */
  if (briefingExam && !activeExam) {
    const s = briefingExam.summary;
    const sectionCounts = (["Listening", "Vocabulary", "Reading", "Writing"] as const)
      .map((sec) => ({
        sec,
        count: briefingExam.questions.filter((q) => q.section === sec).length,
      }))
      .filter((x) => x.count > 0);

    const sameLevelList = allLangExams
      .filter((e) => e.levelTag === s.levelTag)
      .sort((a, b) => getExamPartGroup(a) - getExamPartGroup(b));
    const curPaperIdx = sameLevelList.findIndex((e) => e.id === s.id);
    const prevPaper = curPaperIdx > 0 ? sameLevelList[curPaperIdx - 1] : null;
    const nextPaper = curPaperIdx >= 0 && curPaperIdx < sameLevelList.length - 1 ? sameLevelList[curPaperIdx + 1] : null;

    return (
      <div className="space-y-5">
        {/* Top Breadcrumb + Font Size Control */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <button
              type="button"
              onClick={() => setBriefingExam(null)}
              className="flex items-center gap-1 text-[#8ab4f8] hover:underline font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Danh sách đề {s.levelTag}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            <span className="text-zinc-200 font-medium truncate max-w-md">{s.title}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <span>Cỡ chữ:</span>
            {(["sm", "md", "lg"] as const).map((sz, i) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`px-2 py-1 rounded-md font-bold cursor-pointer ${
                  fontSize === sz
                    ? "bg-[#3b66f5] text-white"
                    : "bg-[#1e1f24] border border-[#2c2e36] text-zinc-300"
                }`}
              >
                {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
              </button>
            ))}
          </div>
        </div>

        {/* Main Pre-Exam Briefing Card */}
        <div className="rounded-2xl border border-[#4c72b8] bg-[#1e1f24] p-6 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2c2e36] pb-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <FlagIcon code={s.languageCode} className="w-7 h-5 rounded-[3px]" />
                <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
                  🏆 Phòng thi chuẩn quốc tế
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                  {s.examType}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">{s.title}</h2>
              <p className="text-sm text-zinc-400">{s.description}</p>
            </div>

            {s.bestScorePercent != null && (
              <div className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-right">
                <div className="text-[11px] text-zinc-400">Điểm cao nhất của bạn</div>
                <div className="text-xl font-extrabold text-emerald-300">{s.bestScorePercent}%</div>
              </div>
            )}
          </div>

          {/* Rules & Grading Grid (matching chinesetest.online quiz view) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#16171b] border border-[#2a2c34]">
              <div className="text-[11px] text-zinc-400">Thời gian làm bài</div>
              <div className="text-base font-extrabold text-white mt-0.5">{s.durationMinutes} phút</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#16171b] border border-[#2a2c34]">
              <div className="text-[11px] text-zinc-400">Tổng số câu hỏi</div>
              <div className="text-base font-extrabold text-[#8ab4f8] mt-0.5">{briefingExam.questions.length} câu</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#16171b] border border-[#2a2c34]">
              <div className="text-[11px] text-zinc-400">Điểm đạt chứng nhận</div>
              <div className="text-base font-extrabold text-emerald-300 mt-0.5">≥ {s.passScorePercent}%</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#16171b] border border-[#2a2c34]">
              <div className="text-[11px] text-zinc-400">Cách chấm điểm</div>
              <div className="text-base font-extrabold text-amber-300 mt-0.5">Lần cao nhất</div>
            </div>
          </div>

          {/* 4-Part Breakdown of This Paper */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Cấu trúc các phần trong đề thi này
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {sectionCounts.map(({ sec, count }) => {
                const meta = SECTION_META[sec];
                const Icon = meta.icon;
                return (
                  <div
                    key={sec}
                    className="p-3 rounded-xl bg-[#16171b] border border-[#2a2c34] flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#243451] text-[#8ab4f8] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        {meta.partNum}: {meta.label}
                      </div>
                      <div className="text-[11px] text-zinc-400">{count} câu · {count * 10} điểm</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Exam Conduct Notice */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong>Lưu ý phòng thi:</strong> Đồng hồ sẽ bắt đầu đếm ngược ngay khi bạn bấm <em>Bắt đầu làm bài thi</em> và tự động nộp khi hết giờ. Không đóng tab trình duyệt trong lúc làm bài. Với câu <strong>Nghe hiểu</strong>, bạn nên đeo tai nghe và nghe tối đa 2 lần như thi thật.
            </div>
          </div>

          {/* Start CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setBriefingExam(null)}
              className="px-4 py-2.5 rounded-xl bg-[#272a34] hover:bg-[#323644] text-zinc-200 text-xs font-bold cursor-pointer"
            >
              Quay lại chọn bộ đề
            </button>
            <button
              type="button"
              onClick={() => enterExamRoom(briefingExam)}
              className="px-7 py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-sm font-extrabold flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" /> Bắt đầu làm bài thi ngay
            </button>
          </div>
        </div>

        {/* Bottom Prev / Jump Dropdown / Next Paper Navigation (chinesetest.online style) */}
        <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!prevPaper}
            onClick={() => prevPaper && openBriefing(prevPaper.id)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#16171b] border border-[#2a2c34] disabled:opacity-40 text-xs font-semibold text-zinc-200 hover:border-[#4b6cb7] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="truncate max-w-[180px]">{prevPaper ? prevPaper.title : "Đề đầu tiên"}</span>
          </button>

          <select
            value={s.id}
            onChange={(e) => openBriefing(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[#15161a] border border-[#343844] text-xs font-semibold text-zinc-100 max-w-xs"
          >
            {sameLevelList.map((ex, i) => (
              <option key={ex.id} value={ex.id}>
                Chuyển tới: Bộ {i + 1} — {ex.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={!nextPaper}
            onClick={() => nextPaper && openBriefing(nextPaper.id)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#16171b] border border-[#2a2c34] disabled:opacity-40 text-xs font-semibold text-zinc-200 hover:border-[#4b6cb7] cursor-pointer"
          >
            <span className="truncate max-w-[180px]">{nextPaper ? nextPaper.title : "Đề cuối cùng"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  /* ==================== 2. ACTIVE EXAM ROOM ==================== */
  if (activeExam) {
    const questions = activeExam.questions;

    // 4-skill breakdown once submitted
    const skillStats = result
      ? (["Listening", "Vocabulary", "Reading", "Writing"] as const)
          .map((sec) => {
            const qs = questions.filter((q) => q.section === sec);
            if (qs.length === 0) return null;
            const correct = qs.filter(
              (q) => result.details.find((d) => d.questionId === q.id)?.isCorrect
            ).length;
            return {
              section: sec,
              correct,
              total: qs.length,
              pct: Math.round((correct / qs.length) * 100),
            };
          })
          .filter(Boolean)
      : [];

    const answeredCount = Object.keys(answers).length;
    const currentQ = questions[activeIndex] || questions[0];

    return (
      <div className="space-y-5">
        {/* Top Exam Header with Font Size A-/A/A+ & Countdown */}
        <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                setActiveExam(null);
                setResult(null);
              }}
              className="p-2 rounded-lg bg-[#272931] hover:bg-[#333642] text-zinc-200 cursor-pointer shrink-0"
              title="Thoát phòng thi"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <FlagIcon code={activeExam.summary.languageCode} className="w-7 h-5 rounded shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                  {activeExam.summary.levelTag}
                </span>
                <h2 className="font-bold text-white text-sm sm:text-base truncate">
                  {activeExam.summary.title}
                </h2>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Đã làm {answeredCount}/{questions.length} câu · Điểm đạt chứng nhận: ≥ {activeExam.summary.passScorePercent}%
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Font size A-/A/A+ matching chinesetest.online */}
            <div className="flex items-center rounded-lg bg-[#15161a] border border-[#2c2e36] p-0.5">
              {(["sm", "md", "lg"] as const).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  title="Chọn cỡ chữ đề thi"
                  className={`px-2 py-1 rounded-md text-xs font-bold cursor-pointer ${
                    fontSize === sz
                      ? "bg-[#243451] text-[#8ab4f8]"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
                </button>
              ))}
            </div>

            {!result && (
              <div
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono font-bold text-sm border ${
                  secondsLeft < 120
                    ? "bg-rose-500/20 border-rose-500 text-rose-300 animate-pulse"
                    : "bg-[#15161a] border-[#2f323c] text-amber-300"
                }`}
              >
                <Clock className="w-4 h-4" />
                {fmtTime(secondsLeft)}
              </div>
            )}
            {!result && (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                {submitting ? "Đang chấm..." : "Nộp bài thi"}
              </button>
            )}
          </div>
        </div>

        {/* Result & 4-Skill Score Breakdown */}
        {result && (
          <div className="space-y-4">
            <div
              className={`rounded-xl border p-6 ${
                result.passed
                  ? "bg-emerald-500/10 border-emerald-500/40"
                  : "bg-amber-500/10 border-amber-500/40"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Kết quả kỳ thi {activeExam.summary.examType} · Hạng {activeExam.summary.levelTag}
                  </div>
                  <h3
                    className={`text-2xl font-extrabold ${
                      result.passed ? "text-emerald-300" : "text-amber-300"
                    }`}
                  >
                    {result.passed
                      ? `🏆 CHÚC MỪNG! BẠN ĐẠT CHUẨN ${activeExam.summary.levelTag}!`
                      : `📚 CHƯA ĐẠT (${result.scorePercent}%) — ÔN THÊM VÀ THI LẠI NHÉ!`}
                  </h3>
                  <p className="text-sm text-zinc-200 mt-1">
                    Tổng điểm: <strong>{result.scorePercent}%</strong> ({result.earnedPoints}/{result.totalPoints} điểm) · Thưởng{" "}
                    <strong className="text-amber-300">+{result.xpAwarded} XP</strong> &amp;{" "}
                    <strong className="text-cyan-300">+{result.gemsAwarded} Gems</strong>
                  </p>
                  {(() => {
                    const conv = convertOfficialScore(
                      activeExam.summary.languageCode,
                      activeExam.summary.levelTag,
                      result.scorePercent
                    );
                    return (
                      <div className="mt-2 inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-lg bg-[#15161a]/90 border border-[#3a558c] text-xs">
                        <span className="font-extrabold text-[#8ab4f8]">📊 Quy đổi chính thức: {conv.label}</span>
                        <span className="text-zinc-400">({conv.scale})</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                          {conv.badge}
                        </span>
                      </div>
                    );
                  })()}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => startExamDirect(activeExam.summary.id)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#272931] hover:bg-[#343742] text-white text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Thi lại đề này
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveExam(null);
                      setResult(null);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold cursor-pointer"
                  >
                    Chọn bộ đề khác
                  </button>
                </div>
              </div>

              {/* 4-Skill Score Bars */}
              {skillStats.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/10">
                  {skillStats.map((st) => {
                    if (!st) return null;
                    const meta = SECTION_META[st.section];
                    const Icon = meta.icon;
                    return (
                      <div key={st.section} className="p-3 rounded-xl bg-[#15161a]/80 border border-[#2a2c34]">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="flex items-center gap-1.5 font-semibold text-zinc-200">
                            <Icon className="w-3.5 h-3.5 text-[#8ab4f8]" /> {meta.label}
                          </span>
                          <span className="font-bold text-white">
                            {st.correct}/{st.total} ({st.pct}%)
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#2a2c35] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              st.pct >= 70 ? "bg-emerald-500" : st.pct >= 50 ? "bg-amber-400" : "bg-rose-500"
                            }`}
                            style={{ width: `${Math.max(5, st.pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Full Answer Review List */}
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const fb = result.details.find((d) => d.questionId === q.id);
                const meta = SECTION_META[q.section];
                return (
                  <div key={q.id} className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${meta.cls}`}>
                        Câu {idx + 1} · {meta.partNum}: {meta.label}
                      </span>
                      {fb && (
                        <span
                          className={`flex items-center gap-1 text-xs font-bold ${
                            fb.isCorrect ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {fb.isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                          {fb.isCorrect ? "Đúng" : "Sai"} ({fb.earnedPoints}/{fb.maxPoints}đ)
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-white text-sm whitespace-pre-line">{q.prompt}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-[#15161a] border border-[#2a2c34]">
                        <span className="text-zinc-400">Bạn chọn: </span>
                        <strong className={fb?.isCorrect ? "text-emerald-300" : "text-rose-300"}>
                          {fb?.userAnswer || "(Chưa chọn)"}
                        </strong>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#15161a] border border-emerald-500/30">
                        <span className="text-zinc-400">Đáp án chuẩn: </span>
                        <strong className="text-emerald-300">{fb?.correctAnswer}</strong>
                      </div>
                    </div>
                    {fb?.explanationVi && (
                      <p className="text-xs text-amber-300/90">💡 {fb.explanationVi}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Interactive Exam View (Before Submit) */}
        {!result && currentQ && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Question Area */}
            <div className="lg:col-span-8 space-y-4">
              {/* Section Part Tabs with Answered Counts */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSectionFilter("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    sectionFilter === "all"
                      ? "bg-[#243451] border-[#3d5b8c] text-[#8ab4f8]"
                      : "bg-[#1e1f24] border-[#2c2e36] text-zinc-400"
                  }`}
                >
                  Tất cả ({answeredCount}/{questions.length})
                </button>
                {(["Listening", "Vocabulary", "Reading", "Writing"] as const).map((sec) => {
                  const secQs = questions.filter((q) => q.section === sec);
                  if (secQs.length === 0) return null;
                  const doneInSec = secQs.filter((q) => Boolean(answers[q.id])).length;
                  const meta = SECTION_META[sec];
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => {
                        setSectionFilter(sec);
                        const firstIdx = questions.findIndex((q) => q.section === sec);
                        if (firstIdx >= 0) setActiveIndex(firstIdx);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        sectionFilter === sec
                          ? "bg-[#243451] border-[#3d5b8c] text-[#8ab4f8]"
                          : "bg-[#1e1f24] border-[#2c2e36] text-zinc-400"
                      }`}
                    >
                      {meta.partNum}: {meta.label} ({doneInSec}/{secQs.length})
                    </button>
                  );
                })}
              </div>

              {/* Active Question Card */}
              <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${SECTION_META[currentQ.section].cls}`}
                  >
                    Câu {activeIndex + 1} / {questions.length} · {SECTION_META[currentQ.section].partNum}: {SECTION_META[currentQ.section].label} ({currentQ.points}đ)
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFlag(currentQ.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      flagged.has(currentQ.id)
                        ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                        : "bg-[#15161a] border-[#2c2e36] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <Flag className="w-3.5 h-3.5" />
                    {flagged.has(currentQ.id) ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại"}
                  </button>
                </div>

                {/* Audio Player with Speed, Play Count & Optional Transcript */}
                {currentQ.audioText && (
                  <div className="p-4 rounded-xl bg-[#161a26] border border-[#2f4570] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => playExamAudio(currentQ)}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" /> Phát Audio bài nghe
                        </button>
                        <div className="flex items-center rounded-lg bg-[#15161a] border border-[#2c2e36] p-0.5">
                          {[0.8, 0.95, 1.15].map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setAudioRate(r)}
                              className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                                audioRate === r ? "bg-[#243451] text-[#8ab4f8]" : "text-zinc-400"
                              }`}
                            >
                              {r === 0.95 ? "1x" : `${r}x`}
                            </button>
                          ))}
                        </div>
                        {(playCounts[currentQ.id] || 0) > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedTranscripts((prev) => ({
                                ...prev,
                                [currentQ.id]: !prev[currentQ.id],
                              }))
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-[#272a34] hover:bg-[#323644] text-[11px] font-bold text-zinc-200 cursor-pointer"
                          >
                            {revealedTranscripts[currentQ.id] ? "Ẩn Transcript" : "Xem Transcript"}
                          </button>
                        )}
                      </div>
                      <span className="text-xs text-zinc-400">
                        Đã phát: <strong className="text-[#8ab4f8]">{playCounts[currentQ.id] || 0}</strong> lần (khuyến nghị 2 lần chuẩn thi thật)
                      </span>
                    </div>
                    {revealedTranscripts[currentQ.id] && (
                      <div className="p-3 rounded-lg bg-[#15161a] border border-[#2a2c34] text-xs text-zinc-300 leading-relaxed">
                        <span className="text-[10px] font-bold uppercase text-[#8ab4f8] block mb-1">
                          Transcript bài nghe:
                        </span>
                        {currentQ.audioText}
                      </div>
                    )}
                  </div>
                )}

                {currentQ.passageExcerpt && (
                  <div className={`p-4 sm:p-5 rounded-xl bg-[#15161a] border border-[#2a2c34] text-zinc-200 whitespace-pre-line max-h-72 overflow-y-auto ${passageTextSize}`}>
                    {currentQ.passageExcerpt}
                  </div>
                )}

                {/* Visual Picture Scene Card for Beginner Levels (HSK 1–2 / TOPIK 1 / A1) */}
                {["HSK 1", "HSK 2", "TOPIK 1", "A1"].includes(activeExam.summary.levelTag) &&
                  (currentQ.section === "Listening" || currentQ.section === "Reading") && (() => {
                    const txt = `${currentQ.prompt} ${currentQ.audioText || ""} ${currentQ.passageExcerpt || ""}`.toLowerCase();
                    const scene =
                      /(time|clock|点|分|시|uhr|giờ|morning|sáng)/.test(txt)
                        ? { icon: "🕒", title: "Ngữ cảnh Thời gian & Lịch hẹn", desc: "Chú ý giờ, buổi trong ngày và mốc thời gian trong hội thoại", bg: "from-sky-500/20 to-indigo-500/15" }
                        : /(coffee|tea|drink|food|eat|茶|菜|饭|먹|커피|kaffee|essen|quán|ăn|uống)/.test(txt)
                        ? { icon: "☕", title: "Ngữ cảnh Quán ăn & Đồ uống", desc: "Quan sát món ăn, số lượng, giá tiền và yêu cầu gọi món", bg: "from-amber-500/20 to-orange-500/15" }
                        : /(train|bus|airport|station|ticket|火车|飞机|地铁|역|지하철|zug|bahnhof|ga|tàu|xe)/.test(txt)
                        ? { icon: "🚄", title: "Ngữ cảnh Di chuyển & Nhà ga", desc: "Chú ý phương tiện, tuyến đường và điểm đến được nhắc tới", bg: "from-emerald-500/20 to-teal-500/15" }
                        : /(buy|price|shop|yuan|won|euro|买|块|钱|얼마|가격|kaufen|euro|mua|giá)/.test(txt)
                        ? { icon: "🛍️", title: "Ngữ cảnh Mua sắm & Thanh toán", desc: "Tập trung vào con số, đơn vị tiền tệ và món đồ cần mua", bg: "from-pink-500/20 to-rose-500/15" }
                        : { icon: "📖", title: "Ngữ cảnh Đời sống & Học tập", desc: "Hình ảnh minh họa chuẩn dạng đề sơ cấp HSK 1–2 / TOPIK 1 / A1", bg: "from-indigo-500/20 to-violet-500/15" };
                    return (
                      <div className={`p-4 rounded-xl bg-gradient-to-r ${scene.bg} border border-white/10 flex items-center gap-4`}>
                        <div className="w-14 h-14 rounded-2xl bg-[#141518]/75 border border-white/10 flex items-center justify-center text-3xl shrink-0">
                          {scene.icon}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#93b8fa] uppercase tracking-wider">
                            Tranh minh họa câu hỏi sơ cấp ({activeExam.summary.levelTag})
                          </div>
                          <div className="text-sm font-bold text-white mt-0.5">{scene.title}</div>
                          <div className="text-xs text-zinc-300 mt-0.5">{scene.desc}</div>
                        </div>
                      </div>
                    );
                  })()}

                <p className={`font-semibold text-white whitespace-pre-line ${promptTextSize}`}>
                  {currentQ.prompt}
                </p>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {currentQ.options.map((opt, oIdx) => {
                    const picked = answers[currentQ.id] === opt;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: opt }))}
                        className={`text-left px-4 py-3 rounded-xl border text-sm transition-all cursor-pointer flex items-start gap-3 ${
                          picked
                            ? "bg-[#243451] border-[#5b8def] text-white font-semibold"
                            : "bg-[#15161a] border-[#2c2e36] text-zinc-200 hover:border-[#4b6cb7]"
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
                            picked ? "bg-[#3b66f5] text-white" : "bg-[#272931] text-zinc-300"
                          }`}
                        >
                          {OPTION_LETTERS[oIdx] || oIdx + 1}
                        </span>
                        <span className="pt-0.5">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#282a32]">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 rounded-lg bg-[#272931] hover:bg-[#323542] disabled:opacity-40 text-zinc-200 text-xs font-bold cursor-pointer"
                  >
                    ← Câu trước
                  </button>
                  {activeIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveIndex((i) => Math.min(questions.length - 1, i + 1))}
                      className="px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold cursor-pointer"
                    >
                      Câu tiếp theo →
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleSubmit}
                      className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                    >
                      Hoàn thành &amp; Nộp bài
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Question Navigator Palette */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-5 space-y-4 sticky top-20">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">Bảng điều hướng câu hỏi</h3>
                  <span className="text-xs text-zinc-400">
                    {answeredCount}/{questions.length} đã làm
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-1.5 rounded-full bg-[#272931] overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${Math.round((answeredCount / Math.max(1, questions.length)) * 100)}%` }}
                  />
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
                  {questions.map((q, idx) => {
                    if (sectionFilter !== "all" && q.section !== sectionFilter) return null;
                    const isAns = Boolean(answers[q.id]);
                    const isFlag = flagged.has(q.id);
                    const isCurr = idx === activeIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`h-9 rounded-lg text-xs font-bold border transition-all cursor-pointer relative ${
                          isCurr
                            ? "bg-[#3b66f5] border-[#7aa2f7] text-white shadow"
                            : isFlag
                            ? "bg-amber-500/20 border-amber-500/60 text-amber-300"
                            : isAns
                            ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                            : "bg-[#15161a] border-[#2c2e36] text-zinc-400 hover:border-zinc-500"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-3 text-[11px] text-zinc-400 pt-2 border-t border-[#282a32]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-emerald-500/50" /> Đã làm
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-amber-500/60" /> Xem lại
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-[#2c2e36]" /> Chưa làm
                  </span>
                </div>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSubmit}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                >
                  Nộp bài ngay ({answeredCount}/{questions.length} câu)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ==================== 3. EXAM CENTER LOBBY (chinesetest.online Multi-Set Portal) ==================== */
  const currentLevelInfo =
    currentTrack.levels.find((l) => l.tag === selectedLevel) || currentTrack.levels[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
            <Award className="w-6 h-6" />
            Phòng Thi Chứng Chỉ Quốc Tế ({allLangExams.length} bộ đề · {currentTrack.name})
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Tổ chức chuẩn quốc tế (IELTS Academic &amp; GT · ETS TOEIC 990 · HSK 3.0 Cấp 1–9 · TOCFL Phồn thể Đài Loan · TOPIK 1–6 · Goethe A1–C2) kèm thi thử nguyên lộ trình 4 kỹ năng &amp; quy đổi điểm thật.
          </p>
        </div>

        {/* Top Font Size Selector + Exam Mode Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center p-1 rounded-xl bg-[#1e1f24] border border-[#2c2e36] gap-1">
            <button
              type="button"
              onClick={() => setLobbyMode("pathway")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                lobbyMode === "pathway" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              🧭 Thi thử Nguyên lộ trình
            </button>
            <button
              type="button"
              onClick={() => setLobbyMode("mock")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                lobbyMode === "mock" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              📝 Kho đề Chứng chỉ ({allLangExams.length} bộ)
            </button>
            <button
              type="button"
              onClick={() => setLobbyMode("essay")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                lobbyMode === "essay" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              ✍️ Thi Viết luận AI Rubric
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-zinc-400 bg-[#1e1f24] border border-[#2c2e36] px-3 py-1.5 rounded-xl">
            <span>Cỡ chữ:</span>
            {(["sm", "md", "lg"] as const).map((sz, i) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                  fontSize === sz ? "bg-[#3b66f5] text-white" : "text-zinc-300 hover:text-white"
                }`}
              >
                {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {lobbyMode === "pathway" && (
        <ExamPathwayStudio
          activeLanguage={selectedLang}
          onStartExamId={(id) => openBriefing(id)}
          onSelectLanguage={(lang) => setSelectedLang(lang)}
          onJumpToEssay={(lang) => {
            setSelectedLang(lang);
            setLobbyMode("essay");
          }}
        />
      )}

      {lobbyMode === "essay" && (
        <EssayGraderStudio initialLanguage={selectedLang} onStreakUpdated={onStreakUpdated} />
      )}

      {lobbyMode === "mock" && (
      <>

      {/* STEP 1: CHOOSE LANGUAGE (hidden when workspace language is focused) */}
      {activeLanguage === "all" && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
            <h2 className="text-sm font-bold text-white">Bước 1 · Chọn kỳ thi / ngôn ngữ</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LANG_TRACKS.map((track) => {
              const active = selectedLang === track.code;
              return (
                <button
                  key={track.code}
                  type="button"
                  onClick={() => setSelectedLang(track.code)}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                    active
                      ? "bg-[#243451] border-[#5b8def] shadow-md"
                      : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
                  }`}
                >
                  <FlagIcon code={track.code} className="w-8 h-5 rounded-[3px] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-white text-sm">{track.name}</div>
                    <div className="text-[11px] text-zinc-400 truncate">{track.system}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: CHOOSE CERTIFICATION LEVEL */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-sm font-bold text-white">
            {activeLanguage === "all" ? "Bước 2 · " : ""}Chọn cấp độ thi ({currentTrack.name} · {currentTrack.system})
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {currentTrack.levels.map((lv) => {
            const active = selectedLevel === lv.tag;
            const info = bestByLevel[lv.tag];
            return (
              <button
                key={lv.tag}
                type="button"
                onClick={() => setSelectedLevel(lv.tag)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  active
                    ? "bg-[#243451] border-[#5b8def] text-white"
                    : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500 text-zinc-200"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-base font-extrabold text-[#8ab4f8]">{lv.tag}</span>
                  {info?.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <span className="text-[10px] font-semibold text-zinc-400">
                      {info?.count ?? 3} bộ đề
                    </span>
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-white truncate">{lv.cert}</div>
                  <div className="text-[11px] text-zinc-400 truncate">{lv.desc}</div>
                </div>
                {info && info.score >= 0 && (
                  <div className="text-[10px] font-bold text-emerald-300">
                    Cao nhất: {info.score}%
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* OFFICIAL EXAM BLUEPRINT SPEC TABLE (matching chinesetest.online 'Nội dung thi HSK Cấp độ N') */}
      {currentSpec && (
        <div className="rounded-2xl border border-[#2c2e36] bg-[#1e1f24] p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#8ab4f8] uppercase tracking-wider">
                <Info className="w-4 h-4" /> Nội dung &amp; Cấu trúc đề thi chuẩn quốc tế
              </div>
              <h3 className="text-lg font-extrabold text-white mt-0.5">{currentSpec.certFull}</h3>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-[#16171b] border border-[#2a2c34] text-zinc-200 font-semibold">
                📝 {currentSpec.totalOfficialQuestions}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#16171b] border border-[#2a2c34] text-amber-300 font-semibold">
                ⏱ {currentSpec.officialDuration}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold">
                🎯 {currentSpec.passRule}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#2c2e36] text-zinc-400">
                  <th className="py-2 pr-4 font-semibold">Phần thi</th>
                  <th className="py-2 pr-4 font-semibold">Cấu trúc chi tiết</th>
                  <th className="py-2 pr-4 font-semibold">Thời gian chuẩn</th>
                  <th className="py-2 font-semibold">Thang điểm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#282a32]">
                {currentSpec.parts.map((pt) => (
                  <tr key={pt.skill}>
                    <td className="py-2.5 pr-4 font-bold text-white whitespace-nowrap">{pt.skill}</td>
                    <td className="py-2.5 pr-4 text-zinc-300">{pt.detail}</td>
                    <td className="py-2.5 pr-4 text-amber-300 whitespace-nowrap">{pt.time}</td>
                    <td className="py-2.5 text-[#8ab4f8] font-semibold whitespace-nowrap">{pt.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STEP 3: GROUPED MULTI-SET MOCK PAPERS (Phần 1 · Phần 2 · Phần 3 like chinesetest.online) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
            <h2 className="text-sm font-bold text-white">
              Bước 3 · Danh sách Bộ đề thi thử {currentTrack.name} · {selectedLevel} ({levelExams.length} bộ đề)
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={paperSearch}
              onChange={(e) => setPaperSearch(e.target.value)}
              placeholder={`Tìm bộ đề ${selectedLevel}...`}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#1c1d22] border border-[#2e3038] focus:border-[#5b8def] text-xs text-zinc-100 outline-none"
            />
          </div>
        </div>

        <div className="space-y-4">
          {groupedPapers.map((group) => (
            <div
              key={group.part}
              className="rounded-2xl border border-[#2c2e36] bg-[#1e1f24] overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-[#16171b] border-b border-[#2c2e36] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-[#8ab4f8] flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4" /> {group.heading}
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">{group.subtitle}</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#243451] text-[#8ab4f8] text-[11px] font-bold">
                  {group.items.length} bộ đề
                </span>
              </div>

              <div className="divide-y divide-[#282a32]">
                {group.items.map((exam) => {
                  const isSet1 = group.part === 1;
                  return (
                    <div
                      key={exam.id}
                      className={`p-4 sm:px-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                        isSet1
                          ? "bg-gradient-to-r from-[#1c263b] via-[#1e1f24] to-[#1e1f24]"
                          : "hover:bg-[#23252c]"
                      }`}
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {isSet1 && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold">
                              🏆 Bộ đề Chuẩn Quốc tế
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-[11px] font-bold">
                            {exam.examType}
                          </span>
                          {exam.bestScorePercent != null && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                exam.bestScorePercent >= exam.passScorePercent
                                  ? "bg-emerald-500/20 text-emerald-300"
                                  : "bg-amber-500/20 text-amber-300"
                              }`}
                            >
                              Cao nhất: {exam.bestScorePercent}%
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-white text-sm sm:text-base">{exam.title}</h4>
                        <p className="text-xs text-zinc-400">{exam.description}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-zinc-300 pt-0.5">
                          <span>⏱ {exam.durationMinutes} phút</span>
                          <span>📝 {exam.questionCount} câu · 4 phần thi</span>
                          <span>🎯 Điểm đạt ≥ {exam.passScorePercent}%</span>
                          <span className="text-amber-300 font-semibold">⚡ +{exam.xpReward} XP</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={loadingBriefing}
                          onClick={() => openBriefing(exam.id)}
                          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            isSet1
                              ? "bg-[#3b66f5] hover:bg-[#4d76ff] text-white shadow-md"
                              : "bg-[#272a34] hover:bg-[#3b66f5] text-white"
                          }`}
                        >
                          <Play className="w-3.5 h-3.5" /> Xem quy chế &amp; Vào thi
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Extra Unlimited Practice Exam Generator */}
        <div className="p-4 rounded-xl bg-[#1a1b20] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-zinc-200">
              🎲 Muốn luyện thêm Bộ 4, Bộ 5...? Tạo đề thi mở rộng chuẩn {currentLevelInfo.cert}
            </h3>
            <p className="text-xs text-zinc-400">
              Sinh ngay bộ đề mới rút từ kho 82.000+ từ vựng chuẩn {selectedLevel} (Nghe hiểu · Ngữ pháp · Điền từ · Viết).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={genCount}
              onChange={(e) => setGenCount(Number(e.target.value))}
              className="px-3 py-2 rounded-lg bg-[#15161a] border border-[#343844] text-xs font-semibold text-zinc-100"
            >
              <option value={20}>20 câu (Luyện nhanh)</option>
              <option value={40}>40 câu (Chuẩn HSK 1 / A1)</option>
              <option value={60}>60 câu (Chuẩn HSK 2 / B1)</option>
              <option value={80}>80 câu (Chuẩn IELTS / HSK 3)</option>
              <option value={100}>100 câu (Chuẩn HSK 4–6 / TOCFL / TOPIK)</option>
              <option value={200}>200 câu (Chuẩn ETS TOEIC Full 7 Parts)</option>
            </select>
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerateExam}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#272a34] hover:bg-[#3b66f5] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              {generating ? "Đang tạo..." : `Sinh bộ đề mới ${selectedLevel}`}
            </button>
          </div>
        </div>
      </div>

      {/* RECENT EXAM HISTORY */}
      {attempts.length > 0 && (
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#7aa2f7]" />
            <h2 className="text-sm font-bold text-white">Lịch sử thi gần đây ({attempts.length})</h2>
          </div>
          <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] divide-y divide-[#282a32]">
            {attempts.slice(0, 6).map((a) => (
              <div
                key={a.attemptId}
                onClick={() => openBriefing(a.examId)}
                className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#23252c] cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FlagIcon code={a.languageCode} className="w-6 h-4 rounded-[2px]" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{a.examTitle}</div>
                    <div className="text-[11px] text-zinc-400">
                      {LANG_META[a.languageCode]?.name} · {new Date(a.completedAtUtc).toLocaleString("vi-VN")}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      a.passed
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}
                  >
                    {a.passed ? "Đạt" : "Chưa đạt"} · {a.scorePercent}%
                  </span>
                  <ChevronRight className="w-4 h-4 text-zinc-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
}
