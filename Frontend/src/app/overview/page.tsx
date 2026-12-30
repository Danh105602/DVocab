"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Brain, ChevronRight } from "lucide-react";
import StreakBanner from "@/components/StreakBanner";
import StudyGoalWidget from "@/components/StudyGoalWidget";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import FlagIcon from "@/components/FlagIcon";
import { useDVocab } from "@/context/DVocabContext";
import { langUrl } from "@/lib/routes";

const ANALYTICS_ROUTE_MAP = {
  roleplay: "/ai-chat",
  grammar: "/grammar",
  mistakes: "/mistakes",
  exams: "/exams",
  store: "/store",
} as const;

export default function OverviewPage() {
  const router = useRouter();
  const { user, streak, srsDashboard, orderedLanguages, refreshProgress, startGlobalSrs } =
    useDVocab();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#7aa2f7]">
          Xin chào, {user?.displayName || "Học viên"}
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Theo dõi chuỗi Streak, mục tiêu XP hôm nay và tiếp tục học 4 ngoại ngữ.
        </p>
      </div>

      <StreakBanner
        streak={streak}
        level={user?.level ?? 1}
        totalXp={user?.totalXp ?? 0}
        onRefresh={refreshProgress}
      />

      <StudyGoalWidget variant="card" />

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
        onNavigate={(target) => router.push(ANALYTICS_ROUTE_MAP[target])}
      />

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
          <h2 className="text-base font-bold text-white">Tiếp tục theo ngôn ngữ</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {orderedLanguages.map((lang) => (
            <Link
              key={lang.code}
              href={langUrl(lang.code)}
              className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-3.5">
                <FlagIcon code={lang.code} />
                <div>
                  <div className="font-bold text-white text-[15px]">{lang.name}</div>
                  <div className="text-xs text-zinc-400 mt-0.5">
                    {lang.deckCount} bộ · {lang.wordCount.toLocaleString("vi-VN")} thẻ · {lang.proficiencySystem}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
