"use client";

import { useEffect, useState } from "react";
import { Clock, CheckCircle2, Target } from "lucide-react";
import {
  formatStudyDuration,
  getDailyGoalMinutes,
  getTodayActiveSeconds,
  GOAL_OPTIONS_MINUTES,
  recordActiveStudySeconds,
  setDailyGoalMinutes,
} from "@/lib/studyTimer";

export default function StudyGoalWidget({ variant = "card" }: { variant?: "card" | "compact" }) {
  const [goalMinutes, setGoalMinutes] = useState(30);
  const [activeSec, setActiveSec] = useState(0);

  useEffect(() => {
    const sync = () => {
      setGoalMinutes(getDailyGoalMinutes());
      setActiveSec(getTodayActiveSeconds());
    };
    sync();
    window.addEventListener("dvocab:study-timer-updated", sync);
    const tick = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveSec(recordActiveStudySeconds(10));
      }
    }, 10000);
    return () => {
      window.removeEventListener("dvocab:study-timer-updated", sync);
      window.clearInterval(tick);
    };
  }, []);

  const goalSec = goalMinutes * 60;
  const pct = Math.min(100, Math.round((activeSec / Math.max(1, goalSec)) * 100));
  const achieved = activeSec >= goalSec;

  if (variant === "compact") {
    return (
      <div
        title={`Thời gian học thực tế hôm nay: ${formatStudyDuration(activeSec)} / Mục tiêu ${goalMinutes} phút`}
        className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] text-xs font-bold text-emerald-300"
      >
        <Clock className="w-3.5 h-3.5" />
        <span>
          {Math.floor(activeSec / 60)}/{goalMinutes}p
        </span>
      </div>
    );
  }

  return (
    <div className="p-5 rounded-xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-300">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              Mục tiêu thời gian học chủ động hôm nay
              {achieved && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đạt mục tiêu!
                </span>
              )}
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Đã học thực tế: <strong className="text-emerald-300">{formatStudyDuration(activeSec)}</strong> / Mục tiêu{" "}
              <strong className="text-white">{goalMinutes >= 60 ? `${goalMinutes / 60} giờ` : `${goalMinutes} phút`}</strong> ({pct}%)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {GOAL_OPTIONS_MINUTES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setDailyGoalMinutes(m);
                setGoalMinutes(m);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                goalMinutes === m
                  ? "bg-[#3b66f5] border-[#5b8def] text-white"
                  : "bg-[#15171c] border-[#2c2f3b] text-zinc-400 hover:text-white"
              }`}
            >
              {m >= 60 ? `${m / 60}h` : `${m}p`}
            </button>
          ))}
        </div>
      </div>

      <div className="h-2.5 rounded-full bg-[#141518] border border-[#282b36] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#5b8def] transition-all duration-500"
          style={{ width: `${Math.max(2, pct)}%` }}
        />
      </div>
    </div>
  );
}
