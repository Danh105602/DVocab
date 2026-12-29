"use client";

import { useEffect, useState } from "react";
import {
  Shield,
  Snowflake,
  Gem,
  Flame,
  Target,
  Check,
  Trophy,
  Sparkles,
  Award,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { api } from "@/lib/api";
import {
  AVATAR_FRAMES,
  addOwnedFrame,
  getClaimedQuestsToday,
  getEquippedFrameId,
  getOwnedFrames,
  markQuestClaimedToday,
  setEquippedFrameId,
} from "@/lib/cosmetics";
import type { AnalyticsOverviewDto, StreakSummaryDto, UserProfileDto } from "@/lib/types";

interface Props {
  streak: StreakSummaryDto | null;
  user: UserProfileDto | null;
  onRefresh: () => void;
}

export default function StoreView({ streak, user, onRefresh }: Props) {
  const [buying, setBuying] = useState(false);
  const [savingGoal, setSavingGoal] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsOverviewDto | null>(null);
  const [claimedQuests, setClaimedQuests] = useState<string[]>([]);
  const [ownedFrames, setOwnedFrames] = useState<string[]>(["none"]);
  const [equippedFrame, setEquippedFrame] = useState<string>("none");

  useEffect(() => {
    api.getAnalytics().then(setAnalytics).catch(() => {});
    setClaimedQuests(getClaimedQuestsToday());
    setOwnedFrames(getOwnedFrames());
    setEquippedFrame(getEquippedFrameId());
  }, []);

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

  async function handleClaimQuest(questId: string, gems: number, xp: number) {
    try {
      const res = await api.claimQuest(questId, gems, xp);
      setClaimedQuests(markQuestClaimedToday(questId));
      setNotice(res.message);
      onRefresh();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Không thể nhận thưởng.");
    }
  }

  function handleUnlockOrEquipFrame(frameId: string, price: number) {
    if (ownedFrames.includes(frameId)) {
      setEquippedFrameId(frameId);
      setEquippedFrame(frameId);
      setNotice("✨ Đã trang bị khung Avatar mới! Khung hiển thị ngay trên thanh bên.");
      return;
    }
    if ((streak?.gems ?? 0) < price) {
      setNotice(`Cần tối thiểu ${price} Gems để mở khóa khung này (hiện có ${streak?.gems ?? 0} Gems).`);
      return;
    }
    const next = addOwnedFrame(frameId);
    setOwnedFrames(next);
    setEquippedFrameId(frameId);
    setEquippedFrame(frameId);
    setNotice("🎉 Đã mở khóa và trang bị khung Avatar thành công!");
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

  const badges = [
    {
      id: "b-streak-7",
      emoji: "🔥",
      title: "Chiến binh 7 ngày",
      desc: "Giữ chuỗi Streak liên tục 7 ngày",
      unlocked: (streak?.longestStreak ?? 0) >= 7,
    },
    {
      id: "b-streak-30",
      emoji: "🌋",
      title: "Bất diệt 30 ngày",
      desc: "Chạm mốc chuỗi học 30 ngày",
      unlocked: (streak?.longestStreak ?? 0) >= 30,
    },
    {
      id: "b-words-10",
      emoji: "📚",
      title: "Kho từ khởi đầu",
      desc: "Thuộc sâu 5+ từ bằng SRS SM-2",
      unlocked: (analytics?.masteredWordsCount ?? 0) >= 5,
    },
    {
      id: "b-exam-1",
      emoji: "🏆",
      title: "Chinh phục Chứng chỉ",
      desc: "Đạt chuẩn ít nhất 1 đề thi quốc tế",
      unlocked: (analytics?.passedExamsCount ?? 0) >= 1,
    },
    {
      id: "b-xp-500",
      emoji: "⚡",
      title: "Tăng tốc 500 XP",
      desc: "Tích lũy từ 500 XP trở lên",
      unlocked: (user?.totalXp ?? 0) >= 500,
    },
    {
      id: "b-gems-200",
      emoji: "💎",
      title: "Nhà sưu tầm Kim cương",
      desc: "Sở hữu từ 200 Gems trở lên",
      unlocked: (streak?.gems ?? 0) >= 200,
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold text-[#7aa2f7]">Cửa hàng, Nhiệm vụ &amp; Huy hiệu</h2>
        <p className="text-sm text-zinc-400 mt-1">
          Hoàn thành nhiệm vụ ngày/tuần nhận Gems, trang bị khung Avatar nổi bật và bảo vệ chuỗi Streak.
        </p>
      </div>

      {/* Stats Strip */}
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

      {/* DAILY & WEEKLY QUESTS */}
      {analytics && (
        <div className="p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" /> Nhiệm vụ Ngày &amp; Tuần (Nhận Gems + XP)
            </h3>
            <span className="text-xs text-zinc-400">
              {analytics.quests.filter((q) => q.completed).length}/{analytics.quests.length} hoàn thành
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analytics.quests.map((q) => {
              const claimed = claimedQuests.includes(q.id);
              const pct = Math.min(100, Math.round((q.progress / Math.max(1, q.target)) * 100));
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#17181c] border border-[#2c2e36] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white text-sm">{q.title}</span>
                      <span className="text-xs font-bold text-cyan-400 shrink-0">
                        +{q.rewardGems} 💎 · +{q.rewardXp} XP
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">{q.description}</p>
                    <div className="h-1.5 w-full rounded-full bg-[#2a2c34] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#3b66f5] to-emerald-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">
                      Tiến độ: <strong className="text-white">{q.progress}/{q.target}</strong>
                    </span>
                    {claimed ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã nhận thưởng
                      </span>
                    ) : q.completed ? (
                      <button
                        type="button"
                        onClick={() => handleClaimQuest(q.id, q.rewardGems, q.rewardXp)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
                      >
                        Nhận thưởng ngay
                      </button>
                    ) : (
                      <span className="text-zinc-500">Đang thực hiện...</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STREAK FREEZE + AVATAR FRAMES */}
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

      {/* Avatar Frames Cosmetics */}
      <div className="p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3 className="font-bold text-white text-base">Khung Avatar Đặc biệt (Hiển thị trực tiếp trên tài khoản)</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {AVATAR_FRAMES.map((frame) => {
            const owned = ownedFrames.includes(frame.id);
            const active = equippedFrame === frame.id;
            return (
              <div
                key={frame.id}
                className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                  active ? "bg-[#243451] border-[#4b7bec]" : "bg-[#17181c] border-[#2c2e36]"
                }`}
              >
                <div className="space-y-2.5 text-center">
                  <div
                    className={`w-12 h-12 mx-auto rounded-full bg-[#3b66f5] flex items-center justify-center font-extrabold text-white text-base ${frame.ringClass}`}
                  >
                    {(user?.displayName || "DV").slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">
                      {frame.badgeEmoji} {frame.name}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">{frame.desc}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleUnlockOrEquipFrame(frame.id, frame.priceGems)}
                  className={`w-full py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    active
                      ? "bg-emerald-600 text-white"
                      : owned
                      ? "bg-[#2a2c34] hover:bg-[#3b66f5] text-zinc-200 hover:text-white"
                      : "bg-[#3b66f5] hover:bg-[#4c75ff] text-white"
                  }`}
                >
                  {active ? "✓ Đang trang bị" : owned ? "Trang bị ngay" : `Mở khóa · ${frame.priceGems} 💎`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements / Badges */}
      <div className="p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold text-white text-base">Bộ sưu tập Huy hiệu Thành tích</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                b.unlocked
                  ? "bg-amber-500/10 border-amber-500/35"
                  : "bg-[#17181c] border-[#2c2e36] opacity-65"
              }`}
            >
              <div className="text-2xl shrink-0">{b.unlocked ? b.emoji : <Lock className="w-5 h-5 text-zinc-500" />}</div>
              <div className="min-w-0">
                <div className="font-bold text-white text-xs truncate">{b.title}</div>
                <div className="text-[11px] text-zinc-400 leading-snug">{b.desc}</div>
              </div>
            </div>
          ))}
        </div>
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
