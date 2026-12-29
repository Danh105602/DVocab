"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as signalR from "@microsoft/signalr";
import {
  Users,
  Send,
  Flame,
  Trophy,
  Plus,
  Share2,
  KeyRound,
  BookOpen,
  Search,
  Copy,
  Check,
  Sparkles,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Bell,
  CheckCircle2,
  LogOut,
  Volume2,
  Headphones,
  ClipboardCheck,
  Layers,
  MessageSquare,
  Crown,
  Wifi,
  WifiOff,
  Swords,
} from "lucide-react";
import { API_BASE, api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import FlagIcon from "@/components/FlagIcon";
import type { ArenaMode } from "@/components/StudyArena";
import {
  LANG_META,
  type GroupMessageDto,
  type GroupPresenceUser,
  type GroupQuizAnswerResultDto,
  type LanguageCode,
  type LiveBattleStartResponse,
  type StudyGroupDetailDto,
  type StudyGroupSummaryDto,
  type UserProfileDto,
  type VocabularyDeckSummaryDto,
} from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode | "all";
  currentUser?: UserProfileDto | null;
  availableDecks: VocabularyDeckSummaryDto[];
  onOpenDeck: (deckId: string, startMode?: ArenaMode | null) => void;
  onStreakUpdated?: () => void;
}

type GroupTab = "chat" | "battle" | "pomodoro" | "decks" | "leaderboard";

interface QuizCardPayload {
  word: string;
  phonetic?: string;
  languageCode: LanguageCode;
  deckTitle?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

const LANG_FILTER_OPTIONS: { code: LanguageCode | "all"; label: string }[] = [
  { code: "all", label: "Tất cả" },
  { code: "en", label: "Tiếng Anh" },
  { code: "zh", label: "Tiếng Trung" },
  { code: "ko", label: "Tiếng Hàn" },
  { code: "de", label: "Tiếng Đức" },
];

const QUICK_PROMPTS = [
  "🔥 Mình vừa hoàn thành mục tiêu hôm nay!",
  "⏱️ Ai vào Phòng Tập trung Pomodoro 25p cùng mình không?",
  "❓ Mọi người giải thích giúp mình cách nhớ từ này nhé!",
  "🎯 Tối nay 20h cả nhóm cùng thi thử 1 đề nhé!",
];

const REACTION_EMOJIS = ["🔥", "👏", "💡"];
const OPTION_LETTERS = ["A", "B", "C", "D"];

function parseQuizMessage(content: string): QuizCardPayload | null {
  if (!content.startsWith("[QUIZ]")) return null;
  try {
    const parsed = JSON.parse(content.slice(6)) as QuizCardPayload;
    if (!parsed || !parsed.word || !Array.isArray(parsed.options)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function getWeeklyGoal(totalWeeklyXp: number): number {
  const milestones = [1000, 1500, 2000, 3000, 5000, 10000];
  return milestones.find((m) => totalWeeklyXp < m) ?? Math.ceil((totalWeeklyXp + 500) / 1000) * 1000;
}

export default function GroupsHub({
  activeLanguage,
  currentUser,
  availableDecks,
  onOpenDeck,
  onStreakUpdated,
}: Props) {
  const [groups, setGroups] = useState<StudyGroupSummaryDto[]>([]);
  const [langFilter, setLangFilter] = useState<LanguageCode | "all">(activeLanguage);
  const [onlyMine, setOnlyMine] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<StudyGroupDetailDto | null>(null);
  const [activeTab, setActiveTab] = useState<GroupTab>("chat");

  // Chat & Realtime state
  const [messages, setMessages] = useState<GroupMessageDto[]>([]);
  const [msgText, setMsgText] = useState("");
  const [connected, setConnected] = useState(false);
  const [presenceUsers, setPresenceUsers] = useState<GroupPresenceUser[]>([]);
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const [reactions, setReactions] = useState<Record<string, Record<string, number>>>({});
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const hubRef = useRef<signalR.HubConnection | null>(null);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Interactive quiz answers inside chat
  const [quizResponses, setQuizResponses] = useState<
    Record<string, { selected: number; result: GroupQuizAnswerResultDto }>
  >({});
  const [busyAction, setBusyAction] = useState<string | null>(null);

  // Invite, Create & Share Deck state
  const [inviteInput, setInviteInput] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newLang, setNewLang] = useState<LanguageCode>("en");
  const [newLevel, setNewLevel] = useState("B1");
  const [shareDeckId, setShareDeckId] = useState("");
  const [toast, setToast] = useState<{ text: string; tone: "ok" | "warn" } | null>(null);

  // Live Pomodoro Study Room state
  const [pomoMinutes, setPomoMinutes] = useState<number>(25);
  const [pomoSecondsLeft, setPomoSecondsLeft] = useState<number>(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoTopic, setPomoTopic] = useState("Ôn 25 từ mới & giữ chuỗi Streak");

  // Live Quiz Battle (Kahoot-style Realtime SignalR)
  const [battle, setBattle] = useState<LiveBattleStartResponse | null>(null);
  const [battleIdx, setBattleIdx] = useState(0);
  const [battleSecLeft, setBattleSecLeft] = useState(15);
  const [battleScore, setBattleScore] = useState(0);
  const [battleCorrect, setBattleCorrect] = useState(0);
  const [battlePicked, setBattlePicked] = useState<number | null>(null);
  const [battleDone, setBattleDone] = useState(false);
  const [battleBoard, setBattleBoard] = useState<{ displayName: string; scorePoints: number; correctCount: number }[]>([]);

  const displayName = currentUser?.displayName || "Học viên DVocab";

  function showToast(text: string, tone: "ok" | "warn" = "ok") {
    setToast({ text, tone });
    setTimeout(() => {
      setToast((cur) => (cur?.text === text ? null : cur));
    }, 4500);
  }

  async function refreshGroupList(selectFirstIfNone = false) {
    const list = await api.getGroups("all");
    setGroups(list);
    if (selectFirstIfNone && list.length > 0 && !activeGroup) {
      await openGroup(list[0].id);
    }
  }

  useEffect(() => {
    refreshGroupList(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // SignalR Realtime Room Connection
  useEffect(() => {
    if (!activeGroup) return;
    const gid = activeGroup.summary.id;
    let disposed = false;

    const conn = new signalR.HubConnectionBuilder()
      .withUrl(`${API_BASE}/hubs/study-group`)
      .withAutomaticReconnect()
      .build();

    conn.on("ReceiveGroupMessage", (incoming: GroupMessageDto) => {
      if (incoming.studyGroupId === gid) {
        setMessages((prev) => (prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming]));
      }
    });

    conn.on("PresenceUpdated", (payload: { groupId: string; users: GroupPresenceUser[] }) => {
      if (payload.groupId === gid) {
        setPresenceUsers(payload.users || []);
      }
    });

    conn.on("UserTyping", (payload: { groupId: string; displayName: string }) => {
      if (payload.groupId === gid) {
        setTypingUser(payload.displayName);
        if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
        typingTimerRef.current = setTimeout(() => setTypingUser(null), 2200);
      }
    });

    conn.on("ReactionUpdated", (payload: { groupId: string; messageId: string; emoji: string }) => {
      if (payload.groupId === gid) {
        setReactions((prev) => {
          const cur = prev[payload.messageId] || {};
          return {
            ...prev,
            [payload.messageId]: {
              ...cur,
              [payload.emoji]: (cur[payload.emoji] || 0) + 1,
            },
          };
        });
      }
    });

    conn.on("BattleStarted", (incoming: LiveBattleStartResponse) => {
      if (incoming.groupId === gid) {
        setBattle(incoming);
        setBattleIdx(0);
        setBattleSecLeft(incoming.secondsPerQuestion || 15);
        setBattleScore(0);
        setBattleCorrect(0);
        setBattlePicked(null);
        setBattleDone(false);
        setBattleBoard([]);
      }
    });

    conn.on("BattleScoreUpdated", (payload: { groupId: string; displayName: string; scorePoints: number; correctCount: number }) => {
      if (payload.groupId === gid) {
        setBattleBoard((prev) => {
          const others = prev.filter((p) => p.displayName !== payload.displayName);
          return [...others, { displayName: payload.displayName, scorePoints: payload.scorePoints, correctCount: payload.correctCount }]
            .sort((a, b) => b.scorePoints - a.scorePoints);
        });
      }
    });

    conn
      .start()
      .then(() => {
        if (disposed) return;
        setConnected(true);
        return conn.invoke("JoinGroupRoom", gid, displayName);
      })
      .catch(() => {
        if (!disposed) setConnected(false);
      });

    hubRef.current = conn;
    return () => {
      disposed = true;
      setConnected(false);
      setPresenceUsers([]);
      conn.stop().catch(() => {});
    };
  }, [activeGroup?.summary.id, displayName]);

  // Auto-scroll chat when new messages arrive
  useEffect(() => {
    if (activeTab === "chat") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages.length, activeTab]);

  // Pomodoro countdown effect
  useEffect(() => {
    if (!pomoRunning) return;
    const timer = setInterval(() => {
      setPomoSecondsLeft((sec) => {
        if (sec <= 1) {
          setPomoRunning(false);
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [pomoRunning]);

  // Live Quiz Battle per-question countdown
  useEffect(() => {
    if (!battle || battleDone || battlePicked !== null) return;
    if (battleSecLeft <= 0) {
      handleBattlePick(-1);
      return;
    }
    const t = setInterval(() => setBattleSecLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, battleDone, battlePicked, battleSecLeft]);

  async function handleStartBattle() {
    if (!activeGroup) return;
    setBusyAction("battle");
    try {
      const started = await api.startGroupBattle(activeGroup.summary.id);
      setBattle(started);
      setBattleIdx(0);
      setBattleSecLeft(started.secondsPerQuestion || 15);
      setBattleScore(0);
      setBattleCorrect(0);
      setBattlePicked(null);
      setBattleDone(false);
      setBattleBoard([{ displayName, scorePoints: 0, correctCount: 0 }]);
      setActiveTab("battle");
      showToast("⚔️ Đấu trường 5 câu tốc độ đã bắt đầu!");
    } finally {
      setBusyAction(null);
    }
  }

  function handleBattlePick(optIdx: number) {
    if (!battle || battlePicked !== null) return;
    const q = battle.questions[battleIdx];
    const isRight = optIdx === q.correctIndex;
    const speedBonus = isRight ? 100 + battleSecLeft * 10 : 0;
    const nextScore = battleScore + speedBonus;
    const nextCorrect = battleCorrect + (isRight ? 1 : 0);

    setBattlePicked(optIdx);
    setBattleScore(nextScore);
    setBattleCorrect(nextCorrect);

    if (activeGroup && hubRef.current && connected) {
      hubRef.current
        .invoke("BroadcastBattleScore", activeGroup.summary.id, battle.battleId, displayName, nextScore, nextCorrect)
        .catch(() => {});
    } else {
      setBattleBoard((prev) => {
        const others = prev.filter((p) => p.displayName !== displayName);
        return [...others, { displayName, scorePoints: nextScore, correctCount: nextCorrect }]
          .sort((a, b) => b.scorePoints - a.scorePoints);
      });
    }
  }

  async function handleBattleNext() {
    if (!battle || !activeGroup) return;
    if (battleIdx + 1 < battle.questions.length) {
      setBattleIdx((i) => i + 1);
      setBattlePicked(null);
      setBattleSecLeft(battle.secondsPerQuestion || 15);
      return;
    }
    setBattleDone(true);
    const res = await api.finishGroupBattle(
      activeGroup.summary.id,
      battleScore,
      battleCorrect,
      battle.questions.length
    );
    if (res.broadcastMessage) {
      setMessages((prev) =>
        prev.some((m) => m.id === res.broadcastMessage!.id) ? prev : [...prev, res.broadcastMessage!]
      );
    }
    showToast(res.message);
    await openGroup(activeGroup.summary.id);
    await refreshGroupList();
    onStreakUpdated?.();
  }

  // Broadcast focus status to SignalR when Pomodoro starts/stops
  useEffect(() => {
    if (!activeGroup || !hubRef.current || !connected) return;
    hubRef.current
      .invoke("UpdateFocusStatus", activeGroup.summary.id, displayName, pomoRunning, pomoTopic)
      .catch(() => {});
  }, [pomoRunning, activeGroup?.summary.id, connected, displayName, pomoTopic]);

  async function openGroup(groupId: string) {
    const detail = await api.getGroupDetail(groupId);
    setActiveGroup(detail);
    setMessages(detail.recentMessages);
  }

  async function handleJoin(groupId: string) {
    setBusyAction("join");
    try {
      const detail = await api.joinGroup(groupId);
      setActiveGroup(detail);
      setMessages(detail.recentMessages);
      await refreshGroupList();
      showToast(`🎉 Đã tham gia nhóm "${detail.summary.name}"!`);
    } finally {
      setBusyAction(null);
    }
  }

  async function handleLeave(groupId: string) {
    setBusyAction("leave");
    try {
      await api.leaveGroup(groupId);
      await refreshGroupList();
      await openGroup(groupId);
      showToast("Bạn đã rời khỏi nhóm học.", "warn");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Không thể rời nhóm này.", "warn");
    } finally {
      setBusyAction(null);
    }
  }

  async function handleJoinByCode() {
    if (!inviteInput.trim()) return;
    try {
      const detail = await api.joinGroupByCode(inviteInput.trim());
      setActiveGroup(detail);
      setMessages(detail.recentMessages);
      setInviteInput("");
      await refreshGroupList();
      showToast(`✅ Đã tham gia nhóm "${detail.summary.name}" bằng mã mời!`);
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Mã mời không hợp lệ", "warn");
    }
  }

  async function handleCreateGroup(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = await api.createGroup({
      name: newName,
      description: newDesc || "Nhóm học tập cùng nhau giữ chuỗi streak mỗi ngày!",
      languageCode: newLang,
      targetLevel: newLevel,
    });
    setActiveGroup(created);
    setMessages(created.recentMessages);
    setShowCreate(false);
    setNewName("");
    setNewDesc("");
    await refreshGroupList();
    showToast(`🚀 Đã tạo nhóm "${created.summary.name}" · Mã mời: ${created.summary.inviteCode}`);
  }

  async function sendMessage(e?: React.FormEvent, overrideText?: string) {
    if (e) e.preventDefault();
    const text = (overrideText ?? msgText).trim();
    if (!activeGroup || !text) return;
    const saved = await api.postGroupMessage(activeGroup.summary.id, text);
    setMessages((prev) => (prev.some((m) => m.id === saved.id) ? prev : [...prev, saved]));
    if (!overrideText) setMsgText("");
  }

  function handleTyping(val: string) {
    setMsgText(val);
    if (activeGroup && hubRef.current && connected && val.length % 4 === 1) {
      hubRef.current.invoke("SendTyping", activeGroup.summary.id, displayName).catch(() => {});
    }
  }

  function handleReact(messageId: string, emoji: string) {
    if (activeGroup && hubRef.current && connected) {
      hubRef.current.invoke("SendReaction", activeGroup.summary.id, messageId, emoji).catch(() => {});
    } else {
      setReactions((prev) => {
        const cur = prev[messageId] || {};
        return { ...prev, [messageId]: { ...cur, [emoji]: (cur[emoji] || 0) + 1 } };
      });
    }
  }

  async function handleCheckIn() {
    if (!activeGroup) return;
    setBusyAction("checkin");
    try {
      const res = await api.groupCheckIn(activeGroup.summary.id);
      if (res.broadcastMessage) {
        setMessages((prev) =>
          prev.some((m) => m.id === res.broadcastMessage!.id) ? prev : [...prev, res.broadcastMessage!]
        );
      }
      showToast(res.message, res.success ? "ok" : "warn");
      if (res.success) {
        await openGroup(activeGroup.summary.id);
        await refreshGroupList();
        onStreakUpdated?.();
      }
    } finally {
      setBusyAction(null);
    }
  }

  async function handleNudge(targetUserId: string) {
    if (!activeGroup) return;
    setBusyAction(`nudge-${targetUserId}`);
    try {
      const res = await api.nudgeGroupMember(activeGroup.summary.id, targetUserId);
      if (res.broadcastMessage) {
        setMessages((prev) =>
          prev.some((m) => m.id === res.broadcastMessage!.id) ? prev : [...prev, res.broadcastMessage!]
        );
      }
      showToast(res.message);
    } finally {
      setBusyAction(null);
    }
  }

  async function handleCreateQuiz() {
    if (!activeGroup) return;
    setBusyAction("quiz");
    try {
      const res = await api.createGroupQuizChallenge(activeGroup.summary.id);
      if (res.broadcastMessage) {
        setMessages((prev) =>
          prev.some((m) => m.id === res.broadcastMessage!.id) ? prev : [...prev, res.broadcastMessage!]
        );
      }
      setActiveTab("chat");
      showToast(res.message, res.success ? "ok" : "warn");
    } finally {
      setBusyAction(null);
    }
  }

  async function handleAnswerQuiz(messageId: string, selectedIndex: number) {
    if (!activeGroup || quizResponses[messageId]) return;
    try {
      const res = await api.answerGroupQuiz(activeGroup.summary.id, messageId, selectedIndex);
      setQuizResponses((prev) => ({ ...prev, [messageId]: { selected: selectedIndex, result: res } }));
      if (res.isCorrect) {
        showToast(`🎯 Chính xác! +${res.xpAwarded} XP cho bạn và bảng xếp hạng nhóm!`);
      }
      await openGroup(activeGroup.summary.id);
      await refreshGroupList();
      onStreakUpdated?.();
    } catch {
      showToast("Không thể gửi đáp án câu đố lúc này.", "warn");
    }
  }

  async function handleCompletePomodoro() {
    if (!activeGroup) return;
    setBusyAction("pomodoro");
    try {
      const elapsedMin = Math.max(1, Math.round((pomoMinutes * 60 - pomoSecondsLeft) / 60) || pomoMinutes);
      const res = await api.completeGroupPomodoro(activeGroup.summary.id, elapsedMin, pomoTopic);
      if (res.broadcastMessage) {
        setMessages((prev) =>
          prev.some((m) => m.id === res.broadcastMessage!.id) ? prev : [...prev, res.broadcastMessage!]
        );
      }
      setPomoRunning(false);
      setPomoSecondsLeft(pomoMinutes * 60);
      showToast(res.message);
      await openGroup(activeGroup.summary.id);
      await refreshGroupList();
      onStreakUpdated?.();
    } finally {
      setBusyAction(null);
    }
  }

  async function handleShareDeck() {
    if (!activeGroup || !shareDeckId) return;
    setBusyAction("share");
    try {
      await api.shareDeckToGroup(activeGroup.summary.id, shareDeckId);
      setShareDeckId("");
      await openGroup(activeGroup.summary.id);
      showToast("📚 Đã chia sẻ bộ từ vựng cho cả nhóm cùng học!");
    } finally {
      setBusyAction(null);
    }
  }

  function handleCopyInvite(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(true);
    showToast(`📋 Đã sao chép mã mời "${code}" — gửi cho bạn bè để vào nhóm!`);
    setTimeout(() => setCopiedCode(false), 2000);
  }

  const visibleGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return groups.filter((g) => {
      if (langFilter !== "all" && g.languageCode !== langFilter) return false;
      if (onlyMine && !g.isMember) return false;
      if (q) {
        return (
          g.name.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.inviteCode.toLowerCase().includes(q) ||
          g.targetLevel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [groups, langFilter, onlyMine, searchQuery]);

  const sortedShareDecks = useMemo(() => {
    if (!activeGroup) return availableDecks;
    const gLang = activeGroup.summary.languageCode;
    return [...availableDecks].sort((a, b) =>
      a.languageCode === gLang && b.languageCode !== gLang
        ? -1
        : b.languageCode === gLang && a.languageCode !== gLang
        ? 1
        : 0
    );
  }, [availableDecks, activeGroup]);

  const formattedTimer = `${String(Math.floor(pomoSecondsLeft / 60)).padStart(2, "0")}:${String(
    pomoSecondsLeft % 60
  ).padStart(2, "0")}`;

  const focusingUsers = presenceUsers.filter((u) => u.isFocusing);
  const weeklyGoal = activeGroup ? getWeeklyGoal(activeGroup.summary.totalWeeklyXp) : 2000;
  const weeklyPct = activeGroup
    ? Math.min(100, Math.round((activeGroup.summary.totalWeeklyXp / weeklyGoal) * 100))
    : 0;

  return (
    <div className="space-y-5">
      {/* HEADER BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2c2e36] bg-[#1e1f24] p-4 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold text-[#7aa2f7] flex items-center gap-2">
              <Users className="w-6 h-6 shrink-0" />
              Học nhóm &amp; Đua chuỗi Streak
            </h1>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                connected
                  ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                  : "bg-[#2a2c34] text-zinc-400 border-[#3a3d48]"
              }`}
            >
              {connected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {connected ? "Trực tuyến SignalR" : "Chế độ đồng bộ"}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Điểm danh giữ lửa, đố nhanh từ vựng trực tiếp, mở phòng tập trung Pomodoro và học chung bộ từ theo 4 ngôn ngữ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#141518] border border-[#2e3038] rounded-xl px-2.5 py-1.5">
            <KeyRound className="w-4 h-4 text-zinc-400" />
            <input
              value={inviteInput}
              onChange={(e) => setInviteInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleJoinByCode()}
              placeholder="Mã mời (vd: EN-7500)"
              className="bg-transparent text-xs text-white placeholder:text-zinc-500 outline-none w-36"
            />
            <button
              type="button"
              onClick={handleJoinByCode}
              className="px-2.5 py-1 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
            >
              Vào
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Tạo nhóm mới
          </button>
        </div>
      </div>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`text-xs sm:text-sm px-4 py-2.5 rounded-xl border flex items-center justify-between ${
            toast.tone === "ok"
              ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-200"
              : "bg-amber-500/15 border-amber-500/35 text-amber-200"
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs opacity-70 hover:opacity-100 ml-3 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* CREATE GROUP DRAWER */}
      {showCreate && (
        <form
          onSubmit={handleCreateGroup}
          className="rounded-2xl border border-[#3d5b8c] bg-[#1e1f24] p-5 grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          <input
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Tên nhóm học (vd: Luyện HSK 4 mỗi tối 20h)"
            className="md:col-span-2 px-3.5 py-2.5 rounded-xl bg-[#141518] border border-[#2e3038] text-sm text-white outline-none focus:border-[#4b7bec]"
          />
          <select
            value={newLang}
            onChange={(e) => setNewLang(e.target.value as LanguageCode)}
            className="px-3.5 py-2.5 rounded-xl bg-[#141518] border border-[#2e3038] text-sm text-white"
          >
            <option value="en">🇬🇧 Tiếng Anh</option>
            <option value="zh">🇨🇳 Tiếng Trung</option>
            <option value="ko">🇰🇷 Tiếng Hàn</option>
            <option value="de">🇩🇪 Tiếng Đức</option>
          </select>
          <input
            value={newLevel}
            onChange={(e) => setNewLevel(e.target.value)}
            placeholder="Mục tiêu (B1, HSK 4, TOPIK 2...)"
            className="px-3.5 py-2.5 rounded-xl bg-[#141518] border border-[#2e3038] text-sm text-white outline-none focus:border-[#4b7bec]"
          />
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Mô tả lịch học & mục tiêu của nhóm..."
            className="md:col-span-3 px-3.5 py-2.5 rounded-xl bg-[#141518] border border-[#2e3038] text-sm text-white outline-none focus:border-[#4b7bec]"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-bold cursor-pointer"
          >
            Tạo nhóm ngay
          </button>
        </form>
      )}

      {/* FILTER BAR: 4 LANGUAGES + MY GROUPS + SEARCH */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {LANG_FILTER_OPTIONS.map((opt) => {
            const active = langFilter === opt.code;
            const count =
              opt.code === "all"
                ? groups.length
                : groups.filter((g) => g.languageCode === opt.code).length;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLangFilter(opt.code)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#243451] text-[#93b8fa] border-[#4b7bec]"
                    : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
                }`}
              >
                {opt.code !== "all" && <FlagIcon code={opt.code} className="w-4 h-3 rounded-[2px]" />}
                <span>{opt.label}</span>
                <span className="text-[10px] opacity-75">({count})</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setOnlyMine((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              onlyMine
                ? "bg-emerald-600/20 text-emerald-300 border-emerald-500/40"
                : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
            }`}
          >
            Nhóm của tôi ({groups.filter((g) => g.isMember).length})
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm nhóm, cấp độ, mã mời..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#1c1d22] border border-[#2e3038] text-xs text-white placeholder:text-zinc-500 outline-none focus:border-[#4b7bec]"
          />
        </div>
      </div>

      {/* MAIN 2-COLUMN WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT: GROUP DIRECTORY */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[680px] overflow-y-auto pr-0.5">
          {visibleGroups.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center text-xs text-zinc-400">
              Không tìm thấy nhóm phù hợp. Bạn có thể bấm &quot;Tạo nhóm mới&quot; để lập phòng học riêng!
            </div>
          ) : (
            visibleGroups.map((g) => {
              const isSel = activeGroup?.summary.id === g.id;
              const goal = getWeeklyGoal(g.totalWeeklyXp);
              const pct = Math.min(100, Math.round((g.totalWeeklyXp / goal) * 100));
              return (
                <div
                  key={g.id}
                  onClick={() => openGroup(g.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSel
                      ? "bg-[#243451] border-[#4b7bec] shadow-md shadow-blue-950/30"
                      : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FlagIcon code={g.languageCode} className="w-5 h-3.5 rounded-[2px] shrink-0" />
                      <span className="px-2 py-0.5 rounded bg-[#141518]/70 text-[#93b8fa] text-[11px] font-bold">
                        {g.targetLevel}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">{g.inviteCode}</span>
                  </div>

                  <h3 className="font-bold text-white text-sm leading-snug">{g.name}</h3>
                  <p className="text-xs text-zinc-400 line-clamp-2">{g.description}</p>

                  {/* Mini Weekly Goal Bar */}
                  <div className="space-y-1 pt-0.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-zinc-300">👥 {g.memberCount} thành viên</span>
                      <span className="text-amber-400 font-semibold">
                        ⚡ {g.totalWeeklyXp.toLocaleString("vi-VN")} / {goal.toLocaleString("vi-VN")} XP
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#141518] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#3b66f5] to-amber-400"
                        style={{ width: `${Math.max(pct, 6)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    {g.isMember ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã tham gia
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleJoin(g.id);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                      >
                        + Tham gia
                      </button>
                    )}
                    <span className="text-[11px] text-[#8ab4f8]">
                      {isSel ? "Đang mở →" : "Vào phòng"}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* RIGHT: ACTIVE GROUP COLLABORATIVE WORKSPACE */}
        <div className="lg:col-span-8">
          {activeGroup ? (
            <div className="rounded-2xl border border-[#2c2e36] bg-[#1e1f24] overflow-hidden">
              {/* ROOM BANNER */}
              <div className="p-4 sm:p-5 border-b border-[#2c2e36] bg-[#1a1b20] space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <FlagIcon
                      code={activeGroup.summary.languageCode}
                      className="w-8 h-5 rounded-[3px] shrink-0 mt-1 shadow-sm"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-bold text-white">{activeGroup.summary.name}</h2>
                        <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#93b8fa] text-xs font-bold">
                          {activeGroup.summary.targetLevel}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">{activeGroup.summary.description}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                        <button
                          type="button"
                          onClick={() => handleCopyInvite(activeGroup.summary.inviteCode)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141518] border border-[#2e3038] text-zinc-200 hover:border-[#4b7bec] cursor-pointer"
                        >
                          <span>Mã mời:</span>
                          <strong className="font-mono text-[#8ab4f8]">{activeGroup.summary.inviteCode}</strong>
                          {copiedCode ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-zinc-400" />
                          )}
                        </button>
                        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          {Math.max(1, presenceUsers.length)} đang trực tuyến
                        </span>
                        <span className="text-zinc-400">
                          👥 {activeGroup.summary.memberCount} thành viên · ⚡{" "}
                          {activeGroup.summary.totalWeeklyXp.toLocaleString("vi-VN")} XP tuần
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Room Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={busyAction === "checkin"}
                      onClick={handleCheckIn}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      <Flame className="w-4 h-4" /> Điểm danh (+25 XP)
                    </button>

                    {!activeGroup.summary.isMember ? (
                      <button
                        type="button"
                        disabled={busyAction === "join"}
                        onClick={() => handleJoin(activeGroup.summary.id)}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                      >
                        Tham gia nhóm
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busyAction === "leave"}
                        onClick={() => handleLeave(activeGroup.summary.id)}
                        title="Rời nhóm"
                        className="p-2 rounded-xl bg-[#2a2c34] hover:bg-rose-500/20 text-zinc-400 hover:text-rose-300 border border-[#3a3d48] cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* 5 WORKSPACE TABS */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {[
                    { id: "chat" as GroupTab, label: "Thảo luận & Đố nhanh", icon: MessageSquare, badge: messages.length },
                    { id: "battle" as GroupTab, label: "Đấu trường Trực tiếp", icon: Swords, badge: battle && !battleDone ? "LIVE" : undefined },
                    { id: "pomodoro" as GroupTab, label: "Phòng Tập trung", icon: Timer, badge: focusingUsers.length || undefined },
                    { id: "decks" as GroupTab, label: "Bộ từ chung", icon: BookOpen, badge: activeGroup.sharedDecks.length },
                    { id: "leaderboard" as GroupTab, label: "Xếp hạng & Điểm danh", icon: Trophy, badge: activeGroup.members.length },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? "bg-[#3b66f5] text-white border-[#3b66f5]"
                            : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7] hover:text-white"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                        {tab.badge != null && (
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              active ? "bg-white/20 text-white" : "bg-[#2a2c34] text-zinc-400"
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ==================== TAB 1: CHAT & LIVE WORD QUIZ ==================== */}
              {activeTab === "chat" && (
                <div className="flex flex-col h-[540px]">
                  {/* Quiz Action Strip */}
                  <div className="px-4 py-2.5 border-b border-[#2c2e36] bg-[#17181d] flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Tạo câu đố từ vựng thật từ bộ từ của nhóm để mọi người thi trả lời nhanh (+15 XP)!</span>
                    </div>
                    <button
                      type="button"
                      disabled={busyAction === "quiz"}
                      onClick={handleCreateQuiz}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {busyAction === "quiz" ? "Đang tạo..." : "Tạo câu đố từ vựng"}
                    </button>
                  </div>

                  {/* Message Feed */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                    {messages.map((m) => {
                      const quiz = parseQuizMessage(m.content);
                      const isCheckIn = m.content.startsWith("[CHECKIN]");
                      const isPomo = m.content.startsWith("[POMODORO]");
                      const isNudge = m.content.startsWith("[NUDGE]");
                      const isSystem = m.content.startsWith("[SYSTEM]");
                      const msgReactions = reactions[m.id] || {};

                      if (isCheckIn || isPomo || isNudge || isSystem) {
                        const cleanText = m.content.replace(/^\[(CHECKIN|POMODORO|NUDGE|SYSTEM)\]\s*/, "");
                        const styleClass = isCheckIn
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                          : isPomo
                          ? "bg-indigo-500/15 border-indigo-500/35 text-indigo-200"
                          : isNudge
                          ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
                          : "bg-[#2a2c34]/60 border-[#3a3d48] text-zinc-300";

                        return (
                          <div
                            key={m.id}
                            className={`px-3.5 py-2.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${styleClass}`}
                          >
                            <span className="leading-relaxed">{cleanText}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-[10px] opacity-70">
                                {new Date(m.sentAtUtc).toLocaleTimeString("vi-VN", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleReact(m.id, "🔥")}
                                className="px-1.5 py-0.5 rounded bg-black/20 hover:bg-black/40 text-[11px] cursor-pointer"
                              >
                                🔥 {msgReactions["🔥"] || ""}
                              </button>
                            </div>
                          </div>
                        );
                      }

                      if (quiz) {
                        const answered = quizResponses[m.id];
                        return (
                          <div
                            key={m.id}
                            className="p-4 rounded-2xl bg-[#1a1b20] border border-[#3d5b8c] space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded-md bg-[#3b66f5] text-white text-[11px] font-bold">
                                  ⚡ Câu đố từ vựng nhóm
                                </span>
                                <span className="text-xs text-zinc-400">
                                  bởi <strong className="text-zinc-200">{m.senderName}</strong>
                                </span>
                              </div>
                              <span className="text-[11px] text-amber-400 font-semibold">+15 XP nếu đúng</span>
                            </div>

                            <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#141518] border border-[#2c2e36]">
                              <div>
                                <div className="text-lg font-extrabold text-white">{quiz.word}</div>
                                {quiz.phonetic && (
                                  <div className="text-xs font-mono text-[#8ab4f8] mt-0.5">{quiz.phonetic}</div>
                                )}
                                {quiz.deckTitle && (
                                  <div className="text-[11px] text-zinc-500 mt-0.5">Nguồn: {quiz.deckTitle}</div>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => speakText(quiz.word, quiz.languageCode || activeGroup.summary.languageCode, 0.9)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-semibold cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" /> Nghe
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {quiz.options.map((opt, idx) => {
                                const isChosen = answered?.selected === idx;
                                const isRight = answered?.result.correctIndex === idx;
                                let btnClass =
                                  "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b7bec] text-zinc-100";
                                if (answered) {
                                  if (isRight) {
                                    btnClass = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                                  } else if (isChosen && !isRight) {
                                    btnClass = "bg-rose-500/20 border-rose-500 text-rose-200";
                                  } else {
                                    btnClass = "bg-[#1e1f24]/60 border-[#2c2e36] text-zinc-500";
                                  }
                                }
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    disabled={!!answered}
                                    onClick={() => handleAnswerQuiz(m.id, idx)}
                                    className={`text-left px-3 py-2.5 rounded-xl border text-xs font-medium transition-all flex items-start gap-2 cursor-pointer disabled:cursor-default ${btnClass}`}
                                  >
                                    <span className="w-5 h-5 rounded-md bg-black/25 flex items-center justify-center font-bold text-[11px] shrink-0">
                                      {OPTION_LETTERS[idx]}
                                    </span>
                                    <span className="leading-snug">{opt}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {answered && (
                              <div
                                className={`p-3 rounded-xl text-xs border ${
                                  answered.result.isCorrect
                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                                    : "bg-amber-500/10 border-amber-500/30 text-amber-200"
                                }`}
                              >
                                <div className="font-bold mb-0.5">
                                  {answered.result.isCorrect
                                    ? `✅ Chính xác! (+${answered.result.xpAwarded} XP)`
                                    : `❌ Chưa đúng! Đáp án đúng là: ${answered.result.correctAnswer} (+${answered.result.xpAwarded} XP cố gắng)`}
                                </div>
                                <div className="opacity-90">{answered.result.explanationVi}</div>
                              </div>
                            )}
                          </div>
                        );
                      }

                      // Regular chat bubble
                      const isMe = currentUser && m.userId === currentUser.id;
                      return (
                        <div
                          key={m.id}
                          className={`flex items-start gap-2.5 ${isMe ? "flex-row-reverse" : ""}`}
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                            style={{ backgroundColor: m.senderAvatarColor || "#3b66f5" }}
                          >
                            {m.senderName.slice(0, 1).toUpperCase()}
                          </div>
                          <div
                            className={`rounded-2xl px-3.5 py-2.5 max-w-[82%] border ${
                              isMe
                                ? "bg-[#243451] border-[#3d5b8c] rounded-tr-sm"
                                : "bg-[#1a1b20] border-[#2c2e36] rounded-tl-sm"
                            }`}
                          >
                            <div className="flex items-center gap-2 text-[11px] text-zinc-400 mb-0.5">
                              <strong className="text-zinc-200">{m.senderName}</strong>
                              <span>
                                {new Date(m.sentAtUtc).toLocaleTimeString("vi-VN", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                            <p className="text-sm text-zinc-100 leading-relaxed whitespace-pre-wrap">
                              {m.content}
                            </p>

                            {m.sharedDeckId && (
                              <button
                                type="button"
                                onClick={() => onOpenDeck(m.sharedDeckId!, "learn")}
                                className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#3b66f5]/25 hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <BookOpen className="w-3.5 h-3.5" /> Mở bộ từ:{" "}
                                {m.sharedDeckTitle || "Học ngay"}
                              </button>
                            )}

                            {/* Reactions Bar */}
                            <div className="flex items-center gap-1 mt-2">
                              {REACTION_EMOJIS.map((em) => {
                                const cnt = msgReactions[em] || 0;
                                return (
                                  <button
                                    key={em}
                                    type="button"
                                    onClick={() => handleReact(m.id, em)}
                                    className={`px-1.5 py-0.5 rounded-md text-[11px] transition-colors cursor-pointer ${
                                      cnt > 0
                                        ? "bg-[#3b66f5]/25 text-white border border-[#4b7bec]/40"
                                        : "bg-[#141518]/60 text-zinc-400 hover:text-white hover:bg-[#2a2c34]"
                                    }`}
                                  >
                                    {em} {cnt > 0 ? cnt : ""}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Quick Prompt Chips + Typing + Input */}
                  <div className="border-t border-[#2c2e36] bg-[#1a1b20] p-3 space-y-2">
                    {typingUser && (
                      <div className="text-[11px] text-[#8ab4f8] px-1 animate-pulse">
                        {typingUser} đang soạn tin nhắn...
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {QUICK_PROMPTS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => sendMessage(undefined, q)}
                          className="px-2.5 py-1 rounded-full bg-[#1e1f24] hover:bg-[#243451] border border-[#2c2e36] text-[11px] text-zinc-300 hover:text-white whitespace-nowrap cursor-pointer transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                    <form onSubmit={sendMessage} className="flex gap-2">
                      <input
                        value={msgText}
                        onChange={(e) => handleTyping(e.target.value)}
                        placeholder="Nhắn tin hỏi bài, chia sẻ mẹo học hoặc cổ vũ nhóm..."
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#141518] border border-[#2e3038] text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#4b7bec]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white font-bold cursor-pointer inline-flex items-center gap-1.5 text-xs"
                      >
                        <Send className="w-4 h-4" /> Gửi
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* ==================== TAB 1B: LIVE QUIZ BATTLE (KAHOOT-STYLE) ==================== */}
              {activeTab === "battle" && (
                <div className="p-5 space-y-5">
                  {!battle ? (
                    <div className="p-8 rounded-2xl bg-[#1a1b20] border border-[#2c2e36] text-center space-y-4">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#243451] border border-[#3d5b8c] flex items-center justify-center text-[#8ab4f8]">
                        <Swords className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold text-white">Đấu trường Đố Nhanh Thời Gian Thực (5 câu · 15 giây/câu)</h3>
                        <p className="text-xs text-zinc-400 max-w-md mx-auto">
                          Thi phản xạ từ vựng trực tiếp theo ngôn ngữ của nhóm (trả lời càng nhanh điểm càng cao qua SignalR), hoàn thành cộng XP vào bảng xếp hạng tuần!
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={busyAction === "battle"}
                        onClick={handleStartBattle}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-bold cursor-pointer disabled:opacity-50"
                      >
                        <Swords className="w-4 h-4" />
                        {busyAction === "battle" ? "Đang tạo trận đấu..." : "Bắt đầu Đấu trường ngay"}
                      </button>
                    </div>
                  ) : battleDone ? (
                    <div className="p-6 rounded-2xl bg-[#1a1b20] border border-emerald-500/40 text-center space-y-4">
                      <div className="text-4xl">🏆</div>
                      <h3 className="text-xl font-extrabold text-white">
                        Hoàn thành Đấu trường: {battleCorrect}/{battle.questions.length} câu đúng!
                      </h3>
                      <div className="text-2xl font-black text-amber-400">{battleScore} điểm tốc độ</div>
                      <div className="max-w-sm mx-auto space-y-1.5 text-left">
                        {battleBoard.map((p, idx) => (
                          <div key={p.displayName} className="px-3.5 py-2 rounded-lg bg-[#141518] border border-[#2c2e36] flex items-center justify-between text-xs">
                            <span className="font-bold text-white">#{idx + 1} {p.displayName}</span>
                            <span className="text-amber-400 font-bold">{p.scorePoints} đ ({p.correctCount} đúng)</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleStartBattle}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                      >
                        <Swords className="w-4 h-4" /> Đấu ván mới
                      </button>
                    </div>
                  ) : (() => {
                    const q = battle.questions[battleIdx];
                    return (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-8 p-5 rounded-2xl bg-[#1a1b20] border border-[#3d5b8c] space-y-4">
                          <div className="flex items-center justify-between text-xs">
                            <span className="px-2.5 py-1 rounded-lg bg-[#243451] text-[#93b8fa] font-bold">
                              Câu {battleIdx + 1} / {battle.questions.length}
                            </span>
                            <span className={`px-3 py-1 rounded-full font-mono font-extrabold ${battleSecLeft <= 5 ? "bg-rose-500/20 text-rose-300" : "bg-amber-500/20 text-amber-300"}`}>
                              ⏱️ {battleSecLeft}s
                            </span>
                          </div>

                          <div className="p-4 rounded-xl bg-[#141518] border border-[#2c2e36] flex items-center justify-between gap-3">
                            <div>
                              <div className="text-2xl font-extrabold text-white">{q.word}</div>
                              {q.phonetic && <div className="text-xs font-mono text-[#8ab4f8] mt-0.5">{q.phonetic}</div>}
                            </div>
                            <button
                              type="button"
                              onClick={() => speakText(q.word, q.languageCode, 0.9)}
                              className="p-2.5 rounded-xl bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white cursor-pointer"
                            >
                              <Volume2 className="w-5 h-5" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {q.options.map((opt, idx) => {
                              let cls = "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b7bec] text-zinc-100";
                              if (battlePicked !== null) {
                                if (idx === q.correctIndex) cls = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                                else if (idx === battlePicked) cls = "bg-rose-500/20 border-rose-500 text-rose-200";
                                else cls = "bg-[#1e1f24]/50 border-[#2c2e36] text-zinc-500";
                              }
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  disabled={battlePicked !== null}
                                  onClick={() => handleBattlePick(idx)}
                                  className={`p-3.5 rounded-xl border text-left text-xs font-semibold flex items-start gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                                >
                                  <span className="w-5 h-5 rounded bg-black/25 flex items-center justify-center font-bold shrink-0">
                                    {OPTION_LETTERS[idx]}
                                  </span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          {battlePicked !== null && (
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#2c2e36]">
                              <span className="text-xs text-zinc-300">💡 {q.explanationVi}</span>
                              <button
                                type="button"
                                onClick={handleBattleNext}
                                className="px-4 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                              >
                                {battleIdx + 1 < battle.questions.length ? "Câu tiếp theo →" : "Xem bảng xếp hạng →"}
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="md:col-span-4 p-4 rounded-2xl bg-[#1a1b20] border border-[#2c2e36] space-y-3">
                          <div className="text-xs font-bold text-[#8ab4f8] uppercase tracking-wider">
                            Bảng điểm trực tiếp
                          </div>
                          <div className="text-2xl font-black text-amber-400">{battleScore} đ</div>
                          <div className="space-y-1.5">
                            {battleBoard.map((p, i) => (
                              <div key={p.displayName} className="px-3 py-2 rounded-lg bg-[#141518] border border-[#2c2e36] flex items-center justify-between text-xs">
                                <span className="font-semibold text-white truncate">#{i + 1} {p.displayName}</span>
                                <span className="text-amber-400 font-bold">{p.scorePoints}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* ==================== TAB 2: POMODORO LIVE STUDY ROOM ==================== */}
              {activeTab === "pomodoro" && (
                <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-7 p-5 rounded-2xl bg-[#1a1b20] border border-[#2c2e36] flex flex-col items-center text-center space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#243451] text-[#93b8fa] text-xs font-bold">
                      <Timer className="w-3.5 h-3.5" /> Phòng Tập trung Học cùng nhau
                    </div>

                    {/* Preset Minutes */}
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {[1, 15, 25, 45].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setPomoRunning(false);
                            setPomoMinutes(m);
                            setPomoSecondsLeft(m * 60);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                            pomoMinutes === m
                              ? "bg-[#3b66f5] text-white border-[#3b66f5]"
                              : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
                          }`}
                        >
                          {m === 1 ? "1p (Thử nhanh)" : `${m} phút`}
                        </button>
                      ))}
                    </div>

                    {/* Big Digital Countdown */}
                    <div className="py-3">
                      <div className="text-5xl sm:text-6xl font-extrabold font-mono tracking-wider text-white">
                        {formattedTimer}
                      </div>
                      <div className="text-xs text-zinc-400 mt-2">
                        {pomoRunning
                          ? "🔥 Đang bật trạng thái Tập trung cho cả nhóm thấy..."
                          : pomoSecondsLeft === 0
                          ? "🎉 Đã hết giờ! Bấm Hoàn thành để cộng XP vào nhóm."
                          : "Đặt mục tiêu ngắn rồi bấm Bắt đầu để cùng tập trung."}
                      </div>
                    </div>

                    <input
                      value={pomoTopic}
                      onChange={(e) => setPomoTopic(e.target.value)}
                      placeholder="Mục tiêu phiên học (vd: Thuộc 20 từ HSK 4)..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#141518] border border-[#2e3038] text-xs text-white text-center outline-none focus:border-[#4b7bec]"
                    />

                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 w-full">
                      <button
                        type="button"
                        onClick={() => setPomoRunning((r) => !r)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                      >
                        {pomoRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        {pomoRunning ? "Tạm dừng" : "Bắt đầu tập trung"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPomoRunning(false);
                          setPomoSecondsLeft(pomoMinutes * 60);
                        }}
                        className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-[#2a2c34] hover:bg-[#353844] text-zinc-200 text-xs font-semibold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Đặt lại
                      </button>

                      <button
                        type="button"
                        disabled={busyAction === "pomodoro"}
                        onClick={handleCompletePomodoro}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Hoàn thành (+{Math.min(120, Math.max(15, pomoMinutes * 2))} XP)
                      </button>
                    </div>
                  </div>

                  {/* Live Presence Sidebar */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="p-4 rounded-2xl bg-[#1a1b20] border border-[#2c2e36] space-y-3">
                      <h3 className="text-sm font-bold text-white flex items-center justify-between">
                        <span>Đang trong phòng học</span>
                        <span className="text-xs text-emerald-400 font-semibold">
                          ● {Math.max(1, presenceUsers.length)} trực tuyến
                        </span>
                      </h3>
                      <div className="space-y-2">
                        {(presenceUsers.length > 0
                          ? presenceUsers
                          : [{ connectionId: "me", displayName, isFocusing: pomoRunning, focusTopic: pomoTopic }]
                        ).map((u) => (
                          <div
                            key={u.connectionId}
                            className="p-2.5 rounded-xl bg-[#141518] border border-[#2c2e36] flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-white truncate">{u.displayName}</div>
                              <div className="text-[11px] text-zinc-400 truncate">
                                {u.isFocusing
                                  ? `⏱️ ${u.focusTopic || "Đang tập trung học"}`
                                  : "Đang mở phòng nhóm"}
                              </div>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                u.isFocusing
                                  ? "bg-emerald-500/20 text-emerald-300"
                                  : "bg-[#2a2c34] text-zinc-400"
                              }`}
                            >
                              {u.isFocusing ? "Tập trung" : "Online"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#1a1b20] border border-[#2c2e36] space-y-2">
                      <h4 className="text-xs font-bold text-[#8ab4f8]">Mẹo học nhóm hiệu quả</h4>
                      <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4">
                        <li>Mỗi phiên 25 phút hoàn thành sẽ tự động cộng XP vào mục tiêu tuần của cả nhóm.</li>
                        <li>Bấm tab <strong>Bộ từ chung</strong> để mở Flashcard hoặc Nghe chép song song khi đếm giờ.</li>
                        <li>Sau mỗi phiên, tạo 1 <strong>Câu đố từ vựng</strong> trong chat để kiểm tra lại bài cùng bạn học!</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== TAB 3: SHARED DECKS ==================== */}
              {activeTab === "decks" && (
                <div className="p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                        <Share2 className="w-4 h-4 text-[#8ab4f8]" />
                        Bộ từ vựng học chung ({activeGroup.sharedDecks.length} bộ)
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Mọi thành viên có thể mở học ngay bằng Flashcard, Kiểm tra hoặc Nghe chép.
                      </p>
                    </div>
                  </div>

                  {/* Share a new deck bar */}
                  <div className="flex flex-wrap gap-2 p-3.5 rounded-xl bg-[#1a1b20] border border-[#2c2e36]">
                    <select
                      value={shareDeckId}
                      onChange={(e) => setShareDeckId(e.target.value)}
                      className="flex-1 min-w-[220px] px-3 py-2 rounded-lg bg-[#141518] border border-[#2e3038] text-xs text-white"
                    >
                      <option value="">Chọn bộ từ để chia sẻ vào nhóm (ưu tiên đúng ngôn ngữ)...</option>
                      {sortedShareDecks.map((d) => (
                        <option key={d.id} value={d.id}>
                          {LANG_META[d.languageCode].emoji} [{d.levelTag}] {d.title} ({d.wordCount} từ)
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={!shareDeckId || busyAction === "share"}
                      onClick={handleShareDeck}
                      className="px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                    >
                      + Chia sẻ vào nhóm
                    </button>
                  </div>

                  {/* Shared Decks Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeGroup.sharedDecks.map((d) => (
                      <div
                        key={d.id}
                        className="p-4 rounded-xl bg-[#1a1b20] border border-[#2c2e36] hover:border-[#4b6cb7] transition-all space-y-3"
                      >
                        <div className="flex items-start gap-2.5">
                          <FlagIcon code={d.languageCode} className="w-6 h-4 rounded-[2px] mt-0.5 shrink-0" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded bg-[#243451] text-[#93b8fa] text-[10px] font-bold">
                                {d.levelTag}
                              </span>
                              <span className="text-[11px] text-zinc-400">
                                {d.wordCount.toLocaleString("vi-VN")} từ
                              </span>
                            </div>
                            <div className="font-bold text-white text-sm mt-1 truncate">{d.title}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenDeck(d.id, "learn")}
                            className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-[11px] font-semibold cursor-pointer"
                          >
                            <Layers className="w-3.5 h-3.5" /> Học thẻ
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenDeck(d.id, "quiz")}
                            className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-[11px] font-semibold cursor-pointer"
                          >
                            <ClipboardCheck className="w-3.5 h-3.5" /> Kiểm tra
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenDeck(d.id, "listening")}
                            className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-[#2a2c34] hover:bg-[#3b66f5] text-zinc-200 hover:text-white text-[11px] font-semibold cursor-pointer"
                          >
                            <Headphones className="w-3.5 h-3.5" /> Nghe chép
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==================== TAB 4: LEADERBOARD, WEEKLY GOAL & NUDGE ==================== */}
              {activeTab === "leaderboard" && (
                <div className="p-5 space-y-5">
                  {/* Weekly Group Goal Card */}
                  <div className="p-4 rounded-2xl bg-[#1a1b20] border border-[#2c2e36] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-1.5">
                          <Trophy className="w-4 h-4 text-amber-400" />
                          Mục tiêu XP tuần của nhóm
                        </div>
                        <div className="text-xs text-zinc-400 mt-0.5">
                          Điểm danh (+25 XP), trả lời đố nhanh (+15 XP) và hoàn thành Pomodoro để kéo thanh mục tiêu chung!
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-extrabold text-amber-400">
                          {activeGroup.summary.totalWeeklyXp.toLocaleString("vi-VN")}{" "}
                          <span className="text-xs font-medium text-zinc-400">
                            / {weeklyGoal.toLocaleString("vi-VN")} XP
                          </span>
                        </div>
                        <div className="text-[11px] text-emerald-400 font-semibold">{weeklyPct}% hoàn thành</div>
                      </div>
                    </div>

                    <div className="h-2.5 w-full rounded-full bg-[#141518] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#3b66f5] via-indigo-400 to-amber-400 transition-all"
                        style={{ width: `${Math.max(weeklyPct, 5)}%` }}
                      />
                    </div>
                  </div>

                  {/* Member Leaderboard */}
                  <div className="space-y-2.5">
                    {activeGroup.members.map((mem, idx) => {
                      const isSelf = currentUser && mem.userId === currentUser.id;
                      const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
                      return (
                        <div
                          key={mem.userId}
                          className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                            idx === 0
                              ? "bg-amber-500/10 border-amber-500/35"
                              : "bg-[#1a1b20] border-[#2c2e36]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-sm font-extrabold w-6 text-center shrink-0 text-amber-400">
                              {medal}
                            </span>
                            <div
                              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                              style={{ backgroundColor: mem.avatarColor }}
                            >
                              {mem.displayName.slice(0, 1).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm font-bold text-white truncate">
                                  {mem.displayName} {isSelf ? "(Bạn)" : ""}
                                </span>
                                {mem.role === "Owner" && (
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                                    <Crown className="w-2.5 h-2.5" /> Trưởng nhóm
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-zinc-400">
                                Lv.{mem.level} · Tổng {mem.totalXp.toLocaleString("vi-VN")} XP
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <div className="text-right">
                              <div className="text-xs font-extrabold text-[#8ab4f8]">
                                +{mem.weeklyXp.toLocaleString("vi-VN")} XP tuần
                              </div>
                              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-400">
                                <Flame className="w-3.5 h-3.5" /> Streak {mem.currentStreak} ngày
                              </div>
                            </div>

                            {!isSelf && (
                              <button
                                type="button"
                                disabled={busyAction === `nudge-${mem.userId}`}
                                onClick={() => handleNudge(mem.userId)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                              >
                                <Bell className="w-3.5 h-3.5" /> Nhắc học
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-10 text-center rounded-2xl border border-[#2c2e36] bg-[#1e1f24] text-zinc-400 text-sm">
              Chọn 1 nhóm học bên trái hoặc nhập mã mời để vào phòng học nhóm!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
