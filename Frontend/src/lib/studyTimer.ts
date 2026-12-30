// Active Study Goal & Real-time Minute Tracker (30 min – 3 hours/day matching AIOEnglish)

const GOAL_KEY = "dvocab_daily_goal_minutes";
const LOG_KEY = "dvocab_daily_active_seconds";

export const GOAL_OPTIONS_MINUTES = [15, 30, 45, 60, 90, 120, 180];

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function getDailyGoalMinutes(): number {
  if (typeof window === "undefined") return 30;
  const raw = Number(localStorage.getItem(GOAL_KEY));
  return Number.isFinite(raw) && raw >= 15 && raw <= 240 ? raw : 30;
}

export function setDailyGoalMinutes(minutes: number): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(GOAL_KEY, String(minutes));
  window.dispatchEvent(new CustomEvent("dvocab:study-timer-updated"));
}

export function getTodayActiveSeconds(): number {
  if (typeof window === "undefined") return 0;
  try {
    const parsed = JSON.parse(localStorage.getItem(LOG_KEY) || "{}");
    return Number(parsed[todayKey()] || 0);
  } catch {
    return 0;
  }
}

export function recordActiveStudySeconds(deltaSec: number): number {
  if (typeof window === "undefined" || deltaSec <= 0) return 0;
  try {
    const key = todayKey();
    const parsed = JSON.parse(localStorage.getItem(LOG_KEY) || "{}");
    const next = Math.min(86400, Number(parsed[key] || 0) + deltaSec);
    parsed[key] = next;
    localStorage.setItem(LOG_KEY, JSON.stringify(parsed));
    window.dispatchEvent(new CustomEvent("dvocab:study-timer-updated"));
    return next;
  } catch {
    return 0;
  }
}

export function formatStudyDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}g ${m}p`;
  }
  if (mins > 0) return `${mins}p ${String(secs).padStart(2, "0")}s`;
  return `${secs}s`;
}
