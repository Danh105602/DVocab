export interface AvatarFrameDef {
  id: string;
  name: string;
  desc: string;
  priceGems: number;
  ringClass: string;
  badgeEmoji: string;
}

export const AVATAR_FRAMES: AvatarFrameDef[] = [
  {
    id: "none",
    name: "Mặc định",
    desc: "Khung tròn tối giản chuẩn DVocab",
    priceGems: 0,
    ringClass: "",
    badgeEmoji: "✨",
  },
  {
    id: "streak-fire",
    name: "Vòng Lửa Streak",
    desc: "Viền cam-đỏ rực cháy dành cho chiến binh giữ chuỗi",
    priceGems: 60,
    ringClass: "ring-2 ring-orange-400 ring-offset-2 ring-offset-[#141518] shadow-md shadow-orange-500/40",
    badgeEmoji: "🔥",
  },
  {
    id: "diamond-aura",
    name: "Hào Quang Kim Cương",
    desc: "Ánh xanh lục bảo – cyan sang trọng nổi bật trong Học nhóm",
    priceGems: 120,
    ringClass: "ring-2 ring-cyan-400 ring-offset-2 ring-offset-[#141518] shadow-md shadow-cyan-500/40",
    badgeEmoji: "💎",
  },
  {
    id: "polyglot-crown",
    name: "Bạch Kim Đa Ngôn Ngữ",
    desc: "Viền vàng hoàng kim biểu tượng học giả 4 thứ tiếng",
    priceGems: 180,
    ringClass: "ring-2 ring-amber-400 ring-offset-2 ring-offset-[#141518] shadow-md shadow-amber-400/50",
    badgeEmoji: "👑",
  },
];

const OWNED_KEY = "dvocab_owned_frames_v1";
const EQUIPPED_KEY = "dvocab_equipped_frame_v1";
const CLAIMED_QUESTS_KEY = "dvocab_claimed_quests_v1";

export function getOwnedFrames(): string[] {
  if (typeof window === "undefined") return ["none"];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(OWNED_KEY) || '["none"]');
    return Array.isArray(parsed) ? Array.from(new Set(["none", ...parsed])) : ["none"];
  } catch {
    return ["none"];
  }
}

export function addOwnedFrame(id: string): string[] {
  const next = Array.from(new Set([...getOwnedFrames(), id]));
  if (typeof window !== "undefined") {
    window.localStorage.setItem(OWNED_KEY, JSON.stringify(next));
  }
  return next;
}

export function getEquippedFrameId(): string {
  if (typeof window === "undefined") return "none";
  return window.localStorage.getItem(EQUIPPED_KEY) || "none";
}

export function setEquippedFrameId(id: string): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(EQUIPPED_KEY, id);
    window.dispatchEvent(new CustomEvent("dvocab:frame-updated"));
  }
}

export function getEquippedFrameClass(): string {
  const id = getEquippedFrameId();
  return AVATAR_FRAMES.find((f) => f.id === id)?.ringClass || "";
}

export function getClaimedQuestsToday(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const todayKey = new Date().toISOString().slice(0, 10);
    const parsed = JSON.parse(window.localStorage.getItem(CLAIMED_QUESTS_KEY) || "{}");
    return Array.isArray(parsed[todayKey]) ? parsed[todayKey] : [];
  } catch {
    return [];
  }
}

export function markQuestClaimedToday(questId: string): string[] {
  const todayKey = new Date().toISOString().slice(0, 10);
  const current = getClaimedQuestsToday();
  const next = Array.from(new Set([...current, questId]));
  if (typeof window !== "undefined") {
    window.localStorage.setItem(CLAIMED_QUESTS_KEY, JSON.stringify({ [todayKey]: next }));
  }
  return next;
}
