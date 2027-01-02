"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Brain, ChevronRight, CaseSensitive, BookCopy, Route, Award, ArrowLeftRight } from "lucide-react";
import StreakBanner from "@/components/StreakBanner";
import StudyGoalWidget from "@/components/StudyGoalWidget";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import FlagIcon from "@/components/FlagIcon";
import { useDVocab } from "@/context/DVocabContext";
import { langUrl } from "@/lib/routes";
import { LANG_META } from "@/lib/types";

const ANALYTICS_ROUTE_MAP = {
  roleplay: "/ai-chat",
  grammar: "/grammar",
  mistakes: "/mistakes",
  exams: "/exams",
  store: "/store",
} as const;

export default function OverviewPage() {
  const router = useRouter();
  const {
    user,
    streak,
    srsDashboard,
    orderedLanguages,
    selectedLanguage,
    clearSelectedLanguage,
    refreshProgress,
    startGlobalSrs,
  } = useDVocab();

  const activeLang = selectedLanguage || user?.activeLanguageCode || "en";
  const activeLangInfo = orderedLanguages.find((l) => l.code === activeLang);
  const langMeta = LANG_META[activeLang];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <FlagIcon code={activeLang} className="w-7 h-5 rounded-[3px]" />
            <h1 className="text-2xl font-bold text-[#7aa2f7]">
              Xin chào, {user?.displayName || "Học viên"} · {langMeta.name}
            </h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Không gian học tập trung riêng cho <strong>{langMeta.name}</strong> ({activeLangInfo?.proficiencySystem || langMeta.native}).
          </p>
        </div>

        <button
          type="button"
          onClick={clearSelectedLanguage}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1e1f24] hover:bg-[#243451] border border-[#2c2e36] hover:border-[#4b6cb7] text-xs font-bold text-zinc-200 hover:text-white cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5 text-[#8ab4f8]" /> Đổi ngôn ngữ khác
        </button>
      </div>

      <StreakBanner
        streak={streak}
        level={user?.level ?? 1}
        totalXp={user?.totalXp ?? 0}
        onRefresh={refreshProgress}
      />

      <StudyGoalWidget variant="card" />

      {/* Focused Quick-Launch Grid for ONLY the Active Language */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-base font-bold text-white">
            Tiếp tục học {langMeta.name}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            href="/alphabet"
            className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <CaseSensitive className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Bảng chữ cái {langMeta.name}</div>
                <div className="text-xs text-zinc-400 mt-0.5">Nền tảng nhập môn, phát âm &amp; tập viết nét</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-500" />
          </Link>

          <Link
            href={langUrl(activeLang)}
            className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#243451] border border-[#3d5b8c] text-[#8ab4f8] flex items-center justify-center">
                <BookCopy className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Bộ từ vựng {langMeta.name}</div>
                <div className="text-xs text-zinc-400 mt-0.5">
                  {activeLangInfo
                    ? `${activeLangInfo.deckCount} bộ · ${activeLangInfo.wordCount.toLocaleString("vi-VN")} thẻ theo chủ đề`
                    : "Từ vựng đầy đủ theo chủ đề & cấp bậc"}
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-500" />
          </Link>

          <Link
            href="/roadmap"
            className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 flex items-center justify-center">
                <Route className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Lộ trình chuẩn {langMeta.name}</div>
                <div className="text-xs text-zinc-400 mt-0.5">Học từ sơ cấp tới cao cấp từng bước</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-500" />
          </Link>

          <Link
            href="/exams"
            className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Phòng thi {langMeta.name}</div>
                <div className="text-xs text-zinc-400 mt-0.5">Đề thi thử chuẩn quốc tế đủ số câu thật</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-500" />
          </Link>
        </div>
      </div>

      {srsDashboard && (
        <div className="p-5 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#243451] border border-[#3d5b8c] flex items-center justify-center text-[#8ab4f8]">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white">
                Có {srsDashboard.dueNowCount} thẻ đến hạn Lặp ngắt quãng (SRS)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Đang học: {srsDashboard.learningCount} · Đang ôn: {srsDashboard.reviewingCount} · Thành thạo: {srsDashboard.masteredCount}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={startGlobalSrs}
            className="px-4 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-semibold cursor-pointer"
          >
            Ôn tập SRS ngay
          </button>
        </div>
      )}

      <AnalyticsDashboard
        activeLanguage={activeLang}
        onNavigate={(target) => router.push(ANALYTICS_ROUTE_MAP[target])}
      />
    </div>
  );
}
