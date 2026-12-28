"use client";

import { useEffect, useRef, useState } from "react";
import * as signalR from "@microsoft/signalr";
import { Users, Send, Flame, Trophy, Plus, Share2, KeyRound, BookOpen } from "lucide-react";
import { API_BASE, api } from "@/lib/api";
import {
  LANG_META,
  type GroupMessageDto,
  type LanguageCode,
  type StudyGroupDetailDto,
  type StudyGroupSummaryDto,
  type VocabularyDeckSummaryDto,
} from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode | "all";
  availableDecks: VocabularyDeckSummaryDto[];
  onOpenDeck: (deckId: string) => void;
}

export default function GroupsHub({ activeLanguage, availableDecks, onOpenDeck }: Props) {
  const [groups, setGroups] = useState<StudyGroupSummaryDto[]>([]);
  const [activeGroup, setActiveGroup] = useState<StudyGroupDetailDto | null>(null);
  const [messages, setMessages] = useState<GroupMessageDto[]>([]);
  const [msgText, setMsgText] = useState("");
  const [inviteInput, setInviteInput] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newLang, setNewLang] = useState<LanguageCode>("en");
  const [newLevel, setNewLevel] = useState("B1");
  const [shareDeckId, setShareDeckId] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const hubRef = useRef<signalR.HubConnection | null>(null);

  useEffect(() => {
    api.getGroups(activeLanguage).then((list) => {
      setGroups(list);
      if (list.length > 0 && !activeGroup) {
        openGroup(list[0].id);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLanguage]);

  useEffect(() => {
    if (!activeGroup) return;
    const gid = activeGroup.summary.id;
    const conn = new signalR.HubConnectionBuilder()
      .withUrl(`${API_BASE}/hubs/study-group`)
      .withAutomaticReconnect()
      .build();

    conn.on("ReceiveGroupMessage", (incoming: GroupMessageDto) => {
      if (incoming.studyGroupId === gid) {
        setMessages((prev) => (prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming]));
      }
    });

    conn
      .start()
      .then(() => conn.invoke("JoinGroupRoom", gid))
      .catch(() => {
        // REST fallback still delivers messages smoothly
      });

    hubRef.current = conn;
    return () => {
      conn.stop().catch(() => {});
    };
  }, [activeGroup?.summary.id]);

  async function openGroup(groupId: string) {
    const detail = await api.getGroupDetail(groupId);
    setActiveGroup(detail);
    setMessages(detail.recentMessages);
  }

  async function handleJoin(groupId: string) {
    const detail = await api.joinGroup(groupId);
    setActiveGroup(detail);
    setMessages(detail.recentMessages);
    api.getGroups(activeLanguage).then(setGroups);
  }

  async function handleJoinByCode() {
    if (!inviteInput.trim()) return;
    try {
      const detail = await api.joinGroupByCode(inviteInput.trim());
      setActiveGroup(detail);
      setMessages(detail.recentMessages);
      setInviteInput("");
      setStatusMsg(`✅ Đã tham gia nhóm "${detail.summary.name}"!`);
      api.getGroups(activeLanguage).then(setGroups);
    } catch (e) {
      setStatusMsg(e instanceof Error ? e.message : "Mã mời không hợp lệ");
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
    api.getGroups(activeLanguage).then(setGroups);
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!activeGroup || !msgText.trim()) return;
    const saved = await api.postGroupMessage(activeGroup.summary.id, msgText.trim());
    setMessages((prev) => (prev.some((m) => m.id === saved.id) ? prev : [...prev, saved]));
    setMsgText("");
  }

  async function handleShareDeck() {
    if (!activeGroup || !shareDeckId) return;
    await api.shareDeckToGroup(activeGroup.summary.id, shareDeckId);
    setShareDeckId("");
    openGroup(activeGroup.summary.id);
  }

  return (
    <div className="space-y-5">
      {/* Top Bar: Join by Code + Create Group */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            Nhóm Giao Lưu Học Cùng & Đua Chuỗi Streak (SignalR Realtime)
          </h2>
          <p className="text-xs text-slate-400">
            Chat trực tiếp, chia sẻ Bộ từ vựng và cùng nhau giữ lửa Streak trên Bảng xếp hạng tuần!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1">
            <KeyRound className="w-4 h-4 text-slate-400" />
            <input
              value={inviteInput}
              onChange={(e) => setInviteInput(e.target.value)}
              placeholder="Nhập mã (vd: EN-7500)"
              className="bg-transparent text-xs text-white outline-none w-36"
            />
            <button
              type="button"
              onClick={handleJoinByCode}
              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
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

      {statusMsg && (
        <div className="text-xs px-4 py-2 rounded-xl bg-indigo-500/15 border border-indigo-500/40 text-indigo-200">
          {statusMsg}
        </div>
      )}

      {showCreate && (
        <form onSubmit={handleCreateGroup} className="rounded-2xl border border-indigo-500/40 bg-slate-900 p-5 grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Tên nhóm học (vd: Luyện HSK 4 mỗi tối)"
            className="md:col-span-2 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white outline-none"
          />
          <select
            value={newLang}
            onChange={(e) => setNewLang(e.target.value as LanguageCode)}
            className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
          >
            <option value="en">🇬🇧 Tiếng Anh</option>
            <option value="ko">🇰🇷 Tiếng Hàn</option>
            <option value="zh">🇨🇳 Tiếng Trung</option>
            <option value="de">🇩🇪 Tiếng Đức</option>
          </select>
          <input
            value={newLevel}
            onChange={(e) => setNewLevel(e.target.value)}
            placeholder="Mục tiêu (B1, HSK4...)"
            className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white outline-none"
          />
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Mô tả mục tiêu của nhóm..."
            className="md:col-span-3 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold cursor-pointer"
          >
            Tạo nhóm ngay
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Group List */}
        <div className="lg:col-span-4 space-y-3">
          {groups.map((g) => {
            const lang = LANG_META[g.languageCode];
            const isSel = activeGroup?.summary.id === g.id;
            return (
              <div
                key={g.id}
                onClick={() => openGroup(g.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSel
                    ? "bg-indigo-600/20 border-indigo-500 shadow-lg"
                    : "bg-slate-900/75 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold border ${lang.badge}`}>
                    {lang.emoji} {g.targetLevel}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Mã: {g.inviteCode}</span>
                </div>
                <h3 className="font-bold text-white">{g.name}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{g.description}</p>
                <div className="flex items-center justify-between mt-3 text-xs">
                  <span className="text-slate-300">👥 {g.memberCount} thành viên · ⚡ {g.totalWeeklyXp} XP tuần</span>
                  {!g.isMember && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJoin(g.id);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
                    >
                      Tham gia
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Group Room */}
        <div className="lg:col-span-8">
          {activeGroup ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Chat Room */}
              <div className="xl:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 flex flex-col h-[540px]">
                <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white">{activeGroup.summary.name}</h3>
                    <p className="text-xs text-slate-400">Mã mời: <strong className="text-indigo-300">{activeGroup.summary.inviteCode}</strong></p>
                  </div>
                  {!activeGroup.summary.isMember && (
                    <button
                      type="button"
                      onClick={() => handleJoin(activeGroup.summary.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                    >
                      Tham gia nhóm
                    </button>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map((m) => (
                    <div key={m.id} className="flex items-start gap-2.5">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ backgroundColor: m.senderAvatarColor || "#6366f1" }}
                      >
                        {m.senderName.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="bg-slate-800/80 border border-slate-700/60 rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[85%]">
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-0.5">
                          <strong className="text-slate-200">{m.senderName}</strong>
                          <span>{new Date(m.sentAtUtc).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}</span>
                        </div>
                        <p className="text-sm text-slate-100">{m.content}</p>
                        {m.sharedDeckId && (
                          <button
                            type="button"
                            onClick={() => onOpenDeck(m.sharedDeckId!)}
                            className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white text-xs font-semibold cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" /> Mở bộ từ: {m.sharedDeckTitle || "Học ngay"}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={sendMessage} className="p-3 border-t border-slate-800 flex gap-2">
                  <input
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder="Nhắn tin cổ vũ nhóm hoặc hỏi bài..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Leaderboard & Shared Decks */}
              <div className="xl:col-span-5 space-y-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-400" /> Bảng xếp hạng Streak & XP tuần
                  </h4>
                  <div className="space-y-2">
                    {activeGroup.members.map((mem, i) => (
                      <div key={mem.userId} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-extrabold text-amber-400 w-4">#{i + 1}</span>
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                            style={{ backgroundColor: mem.avatarColor }}
                          >
                            {mem.displayName.slice(0, 1).toUpperCase()}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">{mem.displayName}</div>
                            <div className="text-[11px] text-slate-400">Lv.{mem.level} · {mem.weeklyXp} XP tuần</div>
                          </div>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full">
                          <Flame className="w-3.5 h-3.5" /> {mem.currentStreak}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shared Decks */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Share2 className="w-4 h-4 text-indigo-400" /> Bộ từ vựng học chung ({activeGroup.sharedDecks.length})
                  </h4>
                  <div className="space-y-2">
                    {activeGroup.sharedDecks.map((d) => (
                      <div key={d.id} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-white">{d.title}</div>
                          <div className="text-[11px] text-slate-400">{d.wordCount} từ · {d.levelTag}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenDeck(d.id)}
                          className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold cursor-pointer"
                        >
                          Học
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <select
                      value={shareDeckId}
                      onChange={(e) => setShareDeckId(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    >
                      <option value="">Chọn bộ từ để chia sẻ...</option>
                      {availableDecks.map((d) => (
                        <option key={d.id} value={d.id}>
                          {LANG_META[d.languageCode].emoji} {d.title}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={!shareDeckId}
                      onClick={handleShareDeck}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                    >
                      Chia sẻ
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center rounded-2xl border border-slate-800 text-slate-400">
              Chọn 1 nhóm học bên trái để giao lưu ngay!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
