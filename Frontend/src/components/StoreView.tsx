"use client";

import { useState } from "react";
import { Shield, Snowflake, Gem, Flame, Target, Check } from "lucide-react";
import { api } from "@/lib/api";
import type { StreakSummaryDto, UserProfileDto } from "@/lib/types";

interface Props {
  streak: StreakSummaryDto | null;
  user: UserProfileDto | null;
  onRefresh: () => void;
}

export default function StoreView({ streak, user, onRefresh }: Props) {
  const [buying, setBuying] = useState(false);
  const [savingGoal, setSavingGoal] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleBuyFreeze() {
    setBuying(true);
    try {
      const res = await api.buyFreeze();
      setNotice(res.message);
      onRefresh();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Không thể mua vật phẩm.");
    } finally {
      setBuying(false);
    }
  }

  async function setGoal(xp: number) {
    setSavingGoal(true);
    try {
      await api.updateProfile({ dailyGoalXp: xp });
      setNotice(`Đã cập nhật mục tiêu mỗi ngày thành ${xp} XP!`);
      onRefresh();
    } finally {
      setSavingGoal(false);
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-[#7aa2f7]">Cửa hàng & Động lực Streak</h2>
        <p className="text-sm text-zinc-400 mt-1">
          Dùng Gems kiếm được từ việc học và thi thử để trang bị vật phẩm bảo vệ chuỗi học liên tục.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-400">
            <Gem className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-white">{streak?.gems ?? 0} Gems</div>
            <div className="text-xs text-zinc-400">Số dư hiện tại</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-sky-500/15 flex items-center justify-center text-sky-400">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-white">{streak?.streakFreezes ?? 0} / 5</div>
            <div className="text-xs text-zinc-400">Băng bảo vệ đang có</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center text-orange-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-bold text-white">{streak?.currentStreak ?? 0} ngày</div>
            <div className="text-xs text-zinc-400">Kỷ lục: {streak?.longestStreak ?? 0} ngày</div>
          </div>
        </div>
      </div>

      {notice && (
        <div className="px-4 py-3 rounded-xl bg-blue-500/15 border border-blue-500/40 text-blue-200 text-sm">
          {notice}
        </div>
      )}

      {/* Store Item */}
      <div className="p-5 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Snowflake className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">Băng bảo vệ chuỗi (Streak Freeze)</h3>
            <p className="text-sm text-zinc-400 mt-0.5 max-w-lg">
              Tự động kích hoạt khi bạn bận không kịp học trong 1 ngày, giữ nguyên chuỗi Streak mà không bị reset về 0.
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={buying || (streak?.gems ?? 0) < 100}
          onClick={handleBuyFreeze}
          className="px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4d76ff] disabled:opacity-40 text-white text-sm font-semibold cursor-pointer"
        >
          {buying ? "Đang mua..." : "Mua · 100 Gems"}
        </button>
      </div>

      {/* Daily Goal Setting */}
      <div className="p-5 rounded-xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-white text-base">Mục tiêu XP giữ chuỗi mỗi ngày</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { xp: 30, label: "Nhẹ nhàng", desc: "~5–10 phút mỗi ngày" },
            { xp: 50, label: "Tiêu chuẩn", desc: "~15 phút mỗi ngày (Khuyên dùng)" },
            { xp: 100, label: "Tăng tốc", desc: "~30 phút mỗi ngày" },
          ].map((opt) => {
            const active = (user?.dailyGoalXp ?? 50) === opt.xp;
            return (
              <button
                key={opt.xp}
                type="button"
                disabled={savingGoal}
                onClick={() => setGoal(opt.xp)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#22304c] border-[#5b8def] text-white"
                    : "bg-[#17181c] border-[#2c2e36] text-zinc-300 hover:border-zinc-500"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{opt.label}</span>
                  {active && <Check className="w-4 h-4 text-[#7aa2f7]" />}
                </div>
                <div className="text-lg font-extrabold text-[#7aa2f7] mt-1">{opt.xp} XP / ngày</div>
                <div className="text-xs text-zinc-400 mt-0.5">{opt.desc}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
