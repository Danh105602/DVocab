"use client";

import { useState } from "react";
import { Flame, Shield, Gem, Target, Trophy, Snowflake } from "lucide-react";
import { api } from "@/lib/api";
import type { StreakSummaryDto } from "@/lib/types";

interface Props {
  streak: StreakSummaryDto | null;
  level: number;
  totalXp: number;
  onRefresh: () => void;
}

export default function StreakBanner({ streak, level, totalXp, onRefresh }: Props) {
  const [buying, setBuying] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  if (!streak) return null;

  const pct = Math.min(100, Math.round((streak.todayXp / Math.max(1, streak.dailyGoalXp)) * 100));

  async function handleBuyFreeze() {
    setBuying(true);
    try {
      const res = await api.buyFreeze();
      setToast(res.message);
      onRefresh();
    } catch (e) {
      setToast(e instanceof Error ? e.message : "Không thể mua Streak Freeze");
    } finally {
      setBuying(false);
      setTimeout(() => setToast(null), 4000);
    }
  }

  return (
    <div className="rounded-xl border border-[#2c2e36] bg-[#1e1f24] p-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Left: Fire Streak + Daily XP Goal */}
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-3.5 bg-orange-500/10 border border-orange-500/30 rounded-2xl px-4 py-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/25">
              <Flame className="w-7 h-7 text-white fill-white/25" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-orange-400 leading-none">
                {streak.currentStreak} ngày
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Chuỗi Streak · Kỷ lục: <strong className="text-slate-200">{streak.longestStreak}</strong>
              </div>
            </div>
          </div>

          <div className="min-w-[210px] flex-1">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                Mục tiêu hôm nay
              </span>
              <span className="font-bold text-emerald-300">
                {streak.todayXp} / {streak.dailyGoalXp} XP
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-800 overflow-hidden border border-slate-700/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1.5">
              <span className="flex items-center gap-1">
                <Trophy className="w-3 h-3 text-amber-400" /> Level {level} ({totalXp} XP)
              </span>
              <span>{streak.goalReachedToday ? "✅ Đã giữ vững chuỗi hôm nay!" : "Học 1 bài để thắp lửa hôm nay"}</span>
            </div>
          </div>
        </div>

        {/* Right: Gems + Streak Freeze Shop */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
            <Gem className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-cyan-200">{streak.gems}</span>
            <span className="text-xs text-slate-400">Gems</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-500/10 border border-sky-500/30">
            <Shield className="w-4 h-4 text-sky-400" />
            <span className="font-bold text-sky-200">{streak.streakFreezes}</span>
            <span className="text-xs text-slate-400">Băng bảo vệ</span>
          </div>

          <button
            type="button"
            disabled={buying || streak.gems < 100}
            onClick={handleBuyFreeze}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Snowflake className="w-3.5 h-3.5" />
            {buying ? "Đang mua..." : "Mua Freeze (100 Gems)"}
          </button>
        </div>
      </div>

      {toast && (
        <div className="mt-3 text-xs px-3 py-2 rounded-xl bg-indigo-500/20 border border-indigo-400/40 text-indigo-200">
          {toast}
        </div>
      )}

      {/* 14-day Streak Activity Heatmap */}
      <div className="mt-4 pt-4 border-t border-slate-800/80">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span>Lịch giữ chuỗi 14 ngày gần nhất</span>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-orange-500 inline-block" /> Đạt mục tiêu</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-sky-500 inline-block" /> Dùng Freeze</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-800 inline-block" /> Chưa học</span>
          </div>
        </div>
        <div className="grid grid-cols-7 sm:grid-cols-14 gap-1.5">
          {streak.last14Days.map((day) => {
            const label = day.date.slice(5);
            const active = day.xpEarned > 0;
            const bg = day.usedStreakFreeze
              ? "bg-sky-500/30 border-sky-400/50 text-sky-200"
              : active
              ? day.xpEarned >= streak.dailyGoalXp
                ? "bg-gradient-to-b from-orange-500 to-amber-500 border-orange-400 text-white shadow-sm shadow-orange-500/30"
                : "bg-orange-500/30 border-orange-400/40 text-orange-200"
              : "bg-slate-800/70 border-slate-700/60 text-slate-500";
            return (
              <div
                key={day.date}
                title={`${day.date}: ${day.xpEarned} XP · ${day.wordsReviewed} từ`}
                className={`rounded-xl border px-1 py-2 text-center text-[10px] font-semibold ${bg}`}
              >
                <div>{label}</div>
                <div className="mt-0.5 text-[11px]">
                  {day.usedStreakFreeze ? "❄️" : active ? `${day.xpEarned}` : "·"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
