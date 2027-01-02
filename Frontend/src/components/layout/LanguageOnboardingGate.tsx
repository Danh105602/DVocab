"use client";

import { ArrowRight, BookCopy, CaseSensitive, Award, Sparkles, Flame } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import ThemeToggle from "@/components/ThemeToggle";
import { useDVocab } from "@/context/DVocabContext";
import { LANG_META, type LanguageCode } from "@/lib/types";

const LANG_HIGHLIGHTS: Record<
  LanguageCode,
  {
    certLine: string;
    starterNote: string;
    accentBorder: string;
    accentBg: string;
  }
> = {
  en: {
    certLine: "Cambridge CEFR (A1–C2) · IELTS 4 kỹ năng · ETS TOEIC 990",
    starterNote: "Bảng chữ cái IPA · Oxford A1–C2 · THPT QG · Chuyên ngành",
    accentBorder: "hover:border-blue-500/70",
    accentBg: "from-blue-500/10 via-transparent to-transparent",
  },
  zh: {
    certLine: "HSK 3.0 (Cấp 1–9) · TOCFL Phồn thể Đài Loan · Thành ngữ",
    starterNote: "Pinyin 4 thanh điệu · Tập viết nét Hán tự · Thương mại BCT",
    accentBorder: "hover:border-rose-500/70",
    accentBg: "from-rose-500/10 via-transparent to-transparent",
  },
  ko: {
    certLine: "TOPIK I & II (Cấp 1–6) · K-Drama · Giao tiếp chuẩn Seoul",
    starterNote: "Bảng chữ Hangul & Batchim · Kính ngữ · Từ vựng TOPIK",
    accentBorder: "hover:border-pink-500/70",
    accentBg: "from-pink-500/10 via-transparent to-transparent",
  },
  de: {
    certLine: "Goethe-Zertifikat (A1–C2) · TestDaF · Động từ tách",
    starterNote: "Bảng chữ cái Umlaut/ß · Mạo từ der/die/das · Ngữ pháp 4 cách",
    accentBorder: "hover:border-amber-500/70",
    accentBg: "from-amber-500/10 via-transparent to-transparent",
  },
};

export default function LanguageOnboardingGate() {
  const { user, streak, orderedLanguages, selectLanguage } = useDVocab();

  const fallbackOrder: LanguageCode[] = ["en", "zh", "ko", "de"];
  const cards =
    orderedLanguages.length > 0
      ? orderedLanguages
      : fallbackOrder.map((code) => ({
          code,
          name: LANG_META[code].name,
          nativeName: LANG_META[code].native,
          bcp47: LANG_META[code].bcp47,
          flagCode: code,
          defaultAzureVoice: "",
          proficiencySystem: LANG_HIGHLIGHTS[code].certLine,
          accentColor: "#3b66f5",
          deckCount: 0,
          wordCount: 0,
        }));

  return (
    <div className="min-h-screen bg-[#141518] bg-study-grid text-zinc-100 flex flex-col">
      {/* Minimal Clean Top Bar */}
      <header className="px-5 sm:px-10 py-4 border-b border-[#22242b] bg-[#141518]/85 backdrop-blur-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#3b66f5] flex items-center justify-center font-extrabold text-white text-sm shadow">
            DV
          </div>
          <div>
            <div className="text-sm font-extrabold text-white leading-tight">DVocab</div>
            <div className="text-[11px] text-zinc-400">Không gian học ngoại ngữ tập trung</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {streak && (
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] text-xs font-bold text-orange-400">
              <Flame className="w-3.5 h-3.5 fill-orange-500/30" />
              {streak.currentStreak} ngày
            </span>
          )}
          <ThemeToggle variant="compact" />
        </div>
      </header>

      {/* Focused Center Selection Canvas */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-10">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#243451] border border-[#3d5b8c] text-[#8ab4f8] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Xin chào {user?.displayName || "bạn"} · Học tập trung từng ngôn ngữ
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Bạn muốn học ngôn ngữ nào hôm nay?
            </h1>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto">
              Chọn 1 ngôn ngữ bên dưới để mở riêng toàn bộ Bảng chữ cái, Bộ từ vựng, Lộ trình, Ngữ pháp, Đọc hiểu &amp; Phòng thi của ngôn ngữ đó — gọn gàng, không lẫn lộn. Bạn có thể đổi ngôn ngữ bất cứ lúc nào.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cards.map((lang) => {
              const info = LANG_HIGHLIGHTS[lang.code];
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => selectLanguage(lang.code, true)}
                  className={`group text-left p-6 rounded-2xl border border-[#2c2e36] bg-[#1e1f24] bg-gradient-to-br ${info.accentBg} ${info.accentBorder} hover:bg-[#252833] transition-shadow shadow-sm hover:shadow-lg cursor-pointer flex flex-col justify-between gap-4`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <FlagIcon
                        code={lang.code}
                        className="w-11 h-7 rounded-md shadow shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-lg font-extrabold text-white group-hover:text-[#8ab4f8]">
                            {lang.name}
                          </h2>
                          <span className="text-xs font-semibold text-zinc-400">
                            {lang.nativeName}
                          </span>
                        </div>
                        <div className="text-xs text-[#8ab4f8] font-semibold mt-0.5">
                          {info.certLine}
                        </div>
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[#243451] group-hover:bg-[#3b66f5] text-[#8ab4f8] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">{info.starterNote}</p>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#2a2c34] text-[11px] font-semibold text-zinc-300">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16171b] border border-[#2a2c34]">
                      <BookCopy className="w-3.5 h-3.5 text-[#8ab4f8]" />
                      {lang.deckCount > 0 ? `${lang.deckCount} bộ · ` : ""}
                      {lang.wordCount > 0
                        ? `${lang.wordCount.toLocaleString("vi-VN")} thẻ`
                        : "Đầy đủ cấp độ"}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16171b] border border-[#2a2c34]">
                      <CaseSensitive className="w-3.5 h-3.5 text-emerald-400" /> Bảng chữ cái
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16171b] border border-[#2a2c34]">
                      <Award className="w-3.5 h-3.5 text-amber-400" /> Phòng thi chuẩn
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
