"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  LayoutGrid,
  BookCopy,
  Route,
  Users,
  Folder,
  Store,
  Headphones,
  AudioLines,
  Settings,
  Home,
  ChevronRight,
  ChevronLeft,
  Search,
  Pin,
  BadgeCheck,
  Plus,
  Flame,
  Gem,
  BookOpen,
  Award,
  Layers,
  Grid2x2,
  Link2,
  ClipboardCheck,
  Brain,
  PenTool,
  MessageSquare,
  Copy,
  List,
  LayoutList,
  Menu,
  X,
} from "lucide-react";
import { API_BASE, api, setAuthToken } from "@/lib/api";
import FlagIcon from "@/components/FlagIcon";
import StreakBanner from "@/components/StreakBanner";
import VocabTableView from "@/components/VocabTableView";
import VocabDetailCard from "@/components/VocabDetailCard";
import StudyArena, { type ArenaMode } from "@/components/StudyArena";
import ReadingCenter from "@/components/ReadingCenter";
import ExamCenter from "@/components/ExamCenter";
import GroupsHub from "@/components/GroupsHub";
import StoreView from "@/components/StoreView";
import CreateDeckModal from "@/components/CreateDeckModal";
import AuthModal from "@/components/AuthModal";
import ThemeToggle from "@/components/ThemeToggle";
import {
  LANG_META,
  type LanguageCode,
  type LanguageDto,
  type SrsDashboardDto,
  type StreakSummaryDto,
  type UserProfileDto,
  type VocabularyDeckDetailDto,
  type VocabularyDeckSummaryDto,
} from "@/lib/types";

type NavSection =
  | "overview"
  | "decks"
  | "roadmap"
  | "reading"
  | "exams"
  | "groups"
  | "myfolder"
  | "store"
  | "listen_speak"
  | "pronunciation_writing";

const LANGUAGE_ORDER: LanguageCode[] = ["en", "zh", "ko", "de"];

const LEVEL_TIERS: Record<LanguageCode, string[]> = {
  en: ["A1", "A2", "B1", "B2", "C1", "C2"],
  zh: ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6"],
  ko: ["TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6"],
  de: ["A1", "A2", "B1", "B2", "C1", "C2"],
};

export default function HomePage() {
  const [section, setSection] = useState<NavSection>("decks");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Drill-down navigation inside "Bộ từ vựng"
  const [folderLang, setFolderLang] = useState<LanguageCode | null>(null);
  const [activeLevel, setActiveLevel] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [pinnedLangs, setPinnedLangs] = useState<LanguageCode[]>([]);
  const [vocabViewMode, setVocabViewMode] = useState<"table" | "cards">("table");

  // Data state
  const [user, setUser] = useState<UserProfileDto | null>(null);
  const [streak, setStreak] = useState<StreakSummaryDto | null>(null);
  const [languages, setLanguages] = useState<LanguageDto[]>([]);
  const [allDecks, setAllDecks] = useState<VocabularyDeckSummaryDto[]>([]);
  const [srsDashboard, setSrsDashboard] = useState<SrsDashboardDto | null>(null);

  // Active Deck / Study Arena
  const [selectedDeck, setSelectedDeck] = useState<VocabularyDeckDetailDto | null>(null);
  const [deckPage, setDeckPage] = useState(1);
  const [deckSearch, setDeckSearch] = useState("");
  const [loadingDeckPage, setLoadingDeckPage] = useState(false);
  const [arenaMode, setArenaMode] = useState<ArenaMode | null>(null);

  // Modals & errors
  const [showCreateDeck, setShowCreateDeck] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [oauthToast, setOauthToast] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    try {
      setApiError(null);
      const [u, st, langs, decks, srs] = await Promise.all([
        api.me(),
        api.getStreak(),
        api.getLanguages(),
        api.getDecks(),
        api.getSrs(),
      ]);
      setUser(u);
      setStreak(st);
      setLanguages(langs);
      setAllDecks(decks);
      setSrsDashboard(srs);
    } catch (e) {
      setApiError(
        e instanceof Error
          ? e.message
          : `Không thể kết nối Backend .NET API (${API_BASE})`
      );
    }
  }, []);

  useEffect(() => {
    // Capture OAuth 2.0 callback token from URL fragment (#oauth_token=...) or error query (?authError=...)
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash && hash.includes("oauth_token=")) {
        const hp = new URLSearchParams(hash.slice(1));
        const tok = hp.get("oauth_token");
        const prov = hp.get("provider") || "OAuth";
        if (tok) {
          setAuthToken(tok);
          setOauthToast(`🎉 Đăng nhập bằng ${prov.toUpperCase()} thành công!`);
          setTimeout(() => setOauthToast(null), 5000);
        }
        window.history.replaceState(null, "", window.location.pathname);
      }

      const qp = new URLSearchParams(window.location.search);
      const authErr = qp.get("authError");
      const prov = qp.get("provider");
      if (authErr) {
        setAuthNotice(
          authErr === "not_configured"
            ? `Chưa cấu hình khóa OAuth cho ${prov?.toUpperCase()}. Hãy điền ClientId & ClientSecret trong biến môi trường Backend.`
            : authErr === "cancelled"
            ? `Bạn đã hủy đăng nhập bằng ${prov?.toUpperCase()}.`
            : `Đăng nhập bằng ${prov?.toUpperCase()} thất bại. Vui lòng thử lại.`
        );
        setShowAuth(true);
        window.history.replaceState(null, "", window.location.pathname);
      }
    }
    loadAll();
  }, [loadAll]);

  function refreshProgress() {
    loadAll();
    if (selectedDeck && selectedDeck.summary.id !== "srs-queue") {
      api
        .getDeckDetail(selectedDeck.summary.id, deckPage, 25, deckSearch)
        .then(setSelectedDeck)
        .catch(() => {});
    }
  }

  async function openDeck(deckId: string, startMode: ArenaMode | null = null, page = 1, q = "") {
    setLoadingDeckPage(true);
    try {
      const detail = await api.getDeckDetail(deckId, page, 25, q);
      setSelectedDeck(detail);
      setDeckPage(detail.page || 1);
      setDeckSearch(q);
      setFolderLang(detail.summary.languageCode);
      setArenaMode(startMode);
      setSection("decks");
    } finally {
      setLoadingDeckPage(false);
    }
  }

  async function changeDeckPage(nextPage: number, q = deckSearch) {
    if (!selectedDeck || selectedDeck.summary.id === "srs-queue") return;
    setLoadingDeckPage(true);
    try {
      const detail = await api.getDeckDetail(selectedDeck.summary.id, nextPage, 25, q);
      setSelectedDeck(detail);
      setDeckPage(detail.page);
    } finally {
      setLoadingDeckPage(false);
    }
  }

  async function handleClone(deckId: string) {
    await api.cloneDeck(deckId);
    loadAll();
  }

  function togglePin(code: LanguageCode) {
    setPinnedLangs((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [code, ...prev]
    );
  }

  function navigateSection(next: NavSection) {
    setSection(next);
    setArenaMode(null);
    if (next === "decks") {
      setSelectedDeck(null);
    }
    setMobileMenuOpen(false);
  }

  function startGlobalSrs() {
    if (!srsDashboard || srsDashboard.dueItems.length === 0) return;
    const firstLang = srsDashboard.dueItems[0].languageCode;
    const syntheticDeck: VocabularyDeckDetailDto = {
      summary: {
        id: "srs-queue",
        title: `Ôn tập Lặp Ngắt Quãng SRS hôm nay (${srsDashboard.dueItems.length} thẻ)`,
        description: "Hàng đợi từ đến hạn theo thuật toán SuperMemo-2",
        languageCode: firstLang,
        category: "SRS",
        levelTag: "SM-2",
        visibility: "Private",
        tags: ["SRS", "SM-2"],
        authorName: "DVocab SRS",
        coverColor: "#3b66f5",
        wordCount: srsDashboard.dueItems.length,
        masteredCount: srsDashboard.masteredCount,
        dueCount: srsDashboard.dueNowCount,
        cloneCount: 0,
        createdAtUtc: new Date().toISOString(),
      },
      items: srsDashboard.dueItems.map((q) => q.item),
      page: 1,
      pageSize: srsDashboard.dueItems.length,
      totalItems: srsDashboard.dueItems.length,
      totalPages: 1,
    };
    setSelectedDeck(syntheticDeck);
    setArenaMode("srs");
    setSection("decks");
  }

  // Ordered official language folders (pinned first, then EN, ZH, KO, DE matching clean 2-col layout)
  const orderedLanguages = useMemo(() => {
    const map = new Map(languages.map((l) => [l.code, l]));
    const base = LANGUAGE_ORDER.map((c) => map.get(c)).filter(Boolean) as LanguageDto[];
    return [
      ...base.filter((l) => pinnedLangs.includes(l.code)),
      ...base.filter((l) => !pinnedLangs.includes(l.code)),
    ];
  }, [languages, pinnedLangs]);

  // Filtered decks when inside a language folder or searching globally
  const visibleDecks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allDecks.filter((d) => {
      if (folderLang && d.languageCode !== folderLang) return false;
      if (activeLevel !== "all" && d.levelTag !== activeLevel) return false;
      if (q) {
        return (
          d.title.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.levelTag.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [allDecks, folderLang, activeLevel, search]);

  const myCustomDecks = useMemo(
    () => allDecks.filter((d) => d.visibility !== "Official"),
    [allDecks]
  );

  const primaryNav: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: "overview", label: "Tổng quan", icon: LayoutGrid },
    { id: "decks", label: "Bộ từ vựng", icon: BookCopy },
    { id: "roadmap", label: "Học theo lộ trình", icon: Route, badge: srsDashboard?.dueNowCount },
    { id: "reading", label: "Đọc hiểu", icon: BookOpen },
    { id: "exams", label: "Phòng thi", icon: Award },
    { id: "groups", label: "Học nhóm", icon: Users },
    { id: "myfolder", label: "Thư mục của bạn", icon: Folder },
    { id: "store", label: "Cửa hàng", icon: Store },
  ];

  const skillNav: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "listen_speak", label: "Nghe chép & Nói theo", icon: Headphones },
    { id: "pronunciation_writing", label: "Phát âm & chữ viết", icon: AudioLines },
  ];

  const sectionLabel: Record<NavSection, string> = {
    overview: "Tổng quan",
    decks: "Bộ từ vựng",
    roadmap: "Học theo lộ trình (SRS)",
    reading: "Đọc hiểu",
    exams: "Phòng thi",
    groups: "Học nhóm",
    myfolder: "Thư mục của bạn",
    store: "Cửa hàng",
    listen_speak: "Nghe chép & Nói theo",
    pronunciation_writing: "Phát âm & chữ viết",
  };

  return (
    <div className="min-h-screen flex bg-[#141518] text-zinc-100">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR (Clean matte dark charcoal matching reference layout) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#202126] border-r border-[#2d2f37] flex flex-col justify-between transition-all duration-200 ${
          sidebarCollapsed ? "w-[72px]" : "w-[238px]"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Edge Collapse Toggle Button (<) */}
        <button
          type="button"
          onClick={() => setSidebarCollapsed((c) => !c)}
          title={sidebarCollapsed ? "Mở rộng thanh bên" : "Thu gọn thanh bên"}
          className="hidden lg:flex items-center justify-center w-6 h-6 rounded-full bg-[#2a2c34] border border-[#3a3d48] text-zinc-300 hover:text-white hover:border-zinc-500 absolute -right-3 top-4 z-10 cursor-pointer shadow"
        >
          {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        <div className="p-3 space-y-1 overflow-y-auto">
          {/* Brand Row (Mobile close button included) */}
          <div className="flex items-center justify-between px-2 py-2 mb-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#3b66f5] flex items-center justify-center font-extrabold text-white text-sm shrink-0">
                DV
              </div>
              {!sidebarCollapsed && (
                <div className="truncate">
                  <div className="text-sm font-bold text-white leading-tight">DVocab</div>
                  <div className="text-[10px] text-zinc-400">Anh · Trung · Hàn · Đức</div>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Primary Menu */}
          <nav className="space-y-1">
            {primaryNav.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateSection(item.id)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#243451] text-[#8ab4f8] border border-[#3d5b8c]"
                      : "text-zinc-300 hover:bg-[#2a2c33] hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!sidebarCollapsed && item.badge != null && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-[#3b66f5]/25 text-[#8ab4f8] text-[11px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Divider */}
          <div className="my-3 border-t border-[#2e3038]" />

          {/* Skill Practice Quick Nav */}
          <nav className="space-y-1">
            {skillNav.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateSection(item.id)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#243451] text-[#8ab4f8] border border-[#3d5b8c]"
                      : "text-zinc-300 hover:bg-[#2a2c33] hover:text-white border border-transparent"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Theme Toggle & Settings / Account */}
        <div className="p-3 border-t border-[#2d2f37] space-y-1">
          <ThemeToggle variant="sidebar" collapsed={sidebarCollapsed} />
          <button
            type="button"
            onClick={() => {
              setAuthNotice(null);
              setShowAuth(true);
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium text-zinc-300 hover:bg-[#2a2c33] hover:text-white transition-colors cursor-pointer"
          >
            {user && !user.isGuestDemo ? (
              user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.displayName}
                  className="w-5 h-5 rounded-full object-cover shrink-0"
                />
              ) : (
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                  style={{ backgroundColor: user.avatarColor }}
                >
                  {user.displayName.slice(0, 1).toUpperCase()}
                </span>
              )
            ) : (
              <Settings className="w-[18px] h-[18px] shrink-0" />
            )}
            {!sidebarCollapsed && (
              <span className="truncate">
                {user && !user.isGuestDemo ? user.displayName : "Đăng nhập / Đăng ký"}
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA WITH SUBTLE TECHNICAL GRID */}
      <div className="flex-1 min-w-0 bg-study-grid flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="sticky top-0 z-20 px-4 sm:px-8 py-3.5 bg-[#141518]/85 backdrop-blur-md border-b border-[#22242b] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-zinc-300 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-lg bg-[#202126] border border-[#2e3038] text-zinc-300"
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setSection("decks");
                setFolderLang(null);
                setSelectedDeck(null);
                setArenaMode(null);
                setActiveLevel("all");
              }}
              className="flex items-center gap-1.5 hover:text-white font-medium cursor-pointer"
            >
              <Home className="w-4 h-4 text-zinc-400" />
              <span>Trang chủ</span>
            </button>

            {section !== "decks" && (
              <>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
                <span className="text-zinc-200 font-medium">{sectionLabel[section]}</span>
              </>
            )}

            {section === "decks" && folderLang && (
              <>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDeck(null);
                    setArenaMode(null);
                  }}
                  className="hover:text-white cursor-pointer flex items-center gap-1.5"
                >
                  <FlagIcon code={folderLang} className="w-4 h-3 rounded-[2px]" />
                  <span>{LANG_META[folderLang].name}</span>
                </button>
              </>
            )}

            {section === "decks" && selectedDeck && (
              <>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
                <span className="text-[#8ab4f8] font-semibold truncate max-w-[240px]">
                  {selectedDeck.summary.levelTag} · {selectedDeck.summary.title}
                </span>
              </>
            )}
          </div>

          {/* Right Compact Status (Theme, Streak, Gems, Create Deck) */}
          <div className="flex items-center gap-2">
            <ThemeToggle variant="compact" />
            {streak && (
              <button
                type="button"
                onClick={() => navigateSection("overview")}
                title="Chuỗi Streak học liên tiếp"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] hover:border-orange-500/50 text-xs font-bold text-orange-400 cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 fill-orange-500/30" />
                <span>{streak.currentStreak} ngày</span>
              </button>
            )}
            {user && (
              <button
                type="button"
                onClick={() => navigateSection("store")}
                title="Gems mua Băng bảo vệ Streak"
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] hover:border-cyan-500/50 text-xs font-bold text-cyan-300 cursor-pointer"
              >
                <Gem className="w-3.5 h-3.5" />
                <span>{user.gems}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowCreateDeck(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Tạo bộ từ
            </button>
          </div>
        </header>

        {/* Main Scrollable Container */}
        <main className="flex-1 px-4 sm:px-8 py-6 max-w-6xl w-full">
          {oauthToast && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-sm font-semibold">
              {oauthToast}
            </div>
          )}
          {apiError && (
            <div className="mb-5 p-4 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-sm flex flex-wrap items-center justify-between gap-3">
              <span>
                ⚠️ {apiError} — Máy chủ API: <code>{API_BASE}</code>.
              </span>
              <button
                type="button"
                onClick={() => loadAll()}
                className="px-3 py-1 rounded-lg bg-rose-500/30 hover:bg-rose-500/45 text-white text-xs font-bold cursor-pointer"
              >
                Thử kết nối lại
              </button>
            </div>
          )}

          {/* ==================== 1. TỔNG QUAN (DASHBOARD) ==================== */}
          {section === "overview" && (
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

              {/* Quick SRS Reminder */}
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

              {/* Quick Language Folders */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                  <h2 className="text-base font-bold text-white">Tiếp tục theo ngôn ngữ</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {orderedLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setFolderLang(lang.code);
                        setSelectedDeck(null);
                        setSection("decks");
                      }}
                      className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <FlagIcon code={lang.code} />
                        <div>
                          <div className="font-bold text-white text-[15px]">{lang.name}</div>
                          <div className="text-xs text-zinc-400 mt-0.5">
                            {lang.deckCount} mức hạng · {lang.wordCount} thẻ · {lang.proficiencySystem}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-500" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. BỘ TỪ VỰNG (EXACT REFERENCE STYLE!) ==================== */}
          {section === "decks" && (
            <>
              {/* Active Study Arena (8 modes) */}
              {selectedDeck && arenaMode ? (
                <StudyArena
                  deck={selectedDeck}
                  initialMode={arenaMode}
                  onExit={() => {
                    setArenaMode(null);
                    if (selectedDeck.summary.id === "srs-queue") setSelectedDeck(null);
                  }}
                  onStreakUpdated={refreshProgress}
                />
              ) : selectedDeck ? (
                /* LEVEL 3: CRYSTAL-CLEAR VOCABULARY DECK VIEW */
                <div className="space-y-5">
                  <div className="rounded-xl bg-[#1e1f24] border border-[#2c2e36] p-5 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <FlagIcon
                          code={selectedDeck.summary.languageCode}
                          className="w-9 h-6 rounded mt-1 shrink-0"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] border border-[#3d5b8c] text-xs font-bold">
                              {selectedDeck.summary.levelTag}
                            </span>
                            <h1 className="text-xl font-bold text-white">
                              {selectedDeck.summary.title}
                            </h1>
                          </div>
                          <p className="text-sm text-zinc-400 mt-1">
                            {selectedDeck.summary.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleClone(selectedDeck.summary.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#272931] hover:bg-[#323540] border border-[#353844] text-xs font-medium text-zinc-200 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" /> Lưu vào thư mục
                        </button>
                      </div>
                    </div>

                    {/* All 8 Interactive Study Modes Bar */}
                    <div className="pt-3 border-t border-[#2c2e36]">
                      <div className="text-xs text-zinc-400 mb-2 font-medium">
                        Chọn chế độ học trên bộ từ này:
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                        {[
                          { id: "learn" as const, label: "Học thẻ", icon: Layers },
                          { id: "cardflip" as const, label: "Ghép thẻ", icon: Grid2x2 },
                          { id: "pairmatch" as const, label: "Ghép cặp", icon: Link2 },
                          { id: "quiz" as const, label: "Kiểm tra", icon: ClipboardCheck },
                          { id: "srs" as const, label: "Lặp SRS", icon: Brain },
                          { id: "listening" as const, label: "Luyện nghe", icon: Headphones },
                          { id: "writing" as const, label: "Luyện viết", icon: PenTool },
                          { id: "speaking" as const, label: "Luyện nói", icon: MessageSquare },
                        ].map((m) => {
                          const Icon = m.icon;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setArenaMode(m.id)}
                              className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#17181c] hover:bg-[#243451] border border-[#2c2e36] hover:border-[#4c72b8] text-zinc-200 hover:text-[#93b8fa] text-xs font-semibold transition-all cursor-pointer"
                            >
                              <Icon className="w-4 h-4" />
                              <span>{m.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Vocabulary List Header + Search + Lesson Pagination + View Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                      <h2 className="text-base font-bold text-white">
                        Bài {selectedDeck.page} / {selectedDeck.totalPages} ({selectedDeck.totalItems.toLocaleString("vi-VN")} từ vựng)
                      </h2>
                      {selectedDeck.summary.languageCode === "zh" && (
                        <span className="text-xs text-zinc-400 hidden sm:inline">
                          · Nhấn &quot;Cách viết&quot; để xem hoạt ảnh từng nét
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          value={deckSearch}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDeckSearch(val);
                            changeDeckPage(1, val);
                          }}
                          placeholder="Tìm từ trong bộ này..."
                          className="pl-8 pr-3 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] focus:border-[#5b8def] outline-none text-xs text-zinc-100 w-48 sm:w-56"
                        />
                      </div>

                      <div className="flex items-center gap-1 p-1 rounded-lg bg-[#1e1f24] border border-[#2c2e36]">
                        <button
                          type="button"
                          onClick={() => setVocabViewMode("table")}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                            vocabViewMode === "table"
                              ? "bg-[#243451] text-[#8ab4f8]"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <List className="w-3.5 h-3.5" /> Bảng
                        </button>
                        <button
                          type="button"
                          onClick={() => setVocabViewMode("cards")}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                            vocabViewMode === "cards"
                              ? "bg-[#243451] text-[#8ab4f8]"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <LayoutList className="w-3.5 h-3.5" /> Thẻ
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Lesson / Page Selector Bar (25 words per lesson for easy study!) */}
                  {selectedDeck.totalPages > 1 && (
                    <div className="p-3 rounded-xl bg-[#1a1b20] border border-[#2a2c35] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-zinc-400">
                        Đang xem từ <strong className="text-zinc-100">{(selectedDeck.page - 1) * selectedDeck.pageSize + 1}</strong> –{" "}
                        <strong className="text-zinc-100">{Math.min(selectedDeck.page * selectedDeck.pageSize, selectedDeck.totalItems)}</strong>{" "}
                        (các chế độ Học / Ghép thẻ / Kiểm tra phía trên sẽ luyện đúng 25 từ của Bài {selectedDeck.page})
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={loadingDeckPage || selectedDeck.page <= 1}
                          onClick={() => changeDeckPage(selectedDeck.page - 1)}
                          className="px-3 py-1.5 rounded-lg bg-[#252730] hover:bg-[#323542] disabled:opacity-40 text-zinc-200 font-semibold cursor-pointer"
                        >
                          ← Bài trước
                        </button>

                        <select
                          value={selectedDeck.page}
                          onChange={(e) => changeDeckPage(Number(e.target.value))}
                          className="px-2.5 py-1.5 rounded-lg bg-[#141518] border border-[#323542] text-zinc-100 font-semibold"
                        >
                          {Array.from({ length: selectedDeck.totalPages }, (_, i) => i + 1).map((p) => (
                            <option key={p} value={p}>
                              Bài {p} (Từ {(p - 1) * selectedDeck.pageSize + 1}–{Math.min(p * selectedDeck.pageSize, selectedDeck.totalItems)})
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          disabled={loadingDeckPage || selectedDeck.page >= selectedDeck.totalPages}
                          onClick={() => changeDeckPage(selectedDeck.page + 1)}
                          className="px-3 py-1.5 rounded-lg bg-[#252730] hover:bg-[#323542] disabled:opacity-40 text-zinc-200 font-semibold cursor-pointer"
                        >
                          Bài sau →
                        </button>
                      </div>
                    </div>
                  )}

                  {vocabViewMode === "table" ? (
                    <VocabTableView
                      items={selectedDeck.items}
                      languageCode={selectedDeck.summary.languageCode}
                      startIndex={(selectedDeck.page - 1) * selectedDeck.pageSize}
                    />
                  ) : (
                    <div className="grid grid-cols-1 gap-3.5">
                      {selectedDeck.items.map((item) => (
                        <VocabDetailCard
                          key={item.id}
                          item={item}
                          languageCode={selectedDeck.summary.languageCode}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : folderLang ? (
                /* LEVEL 2: INSIDE A LANGUAGE FOLDER (ALL 6 PROFICIENCY TIERS!) */
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <FlagIcon code={folderLang} className="w-10 h-7 rounded shadow" />
                      <div>
                        <h1 className="text-2xl font-bold text-[#7aa2f7]">
                          {LANG_META[folderLang].name} ({LANG_META[folderLang].native})
                        </h1>
                        <p className="text-sm text-zinc-400 mt-0.5">
                          Đầy đủ 6 mức hạng ({LEVEL_TIERS[folderLang].join(" · ")}) — mỗi từ gồm phát âm, nghĩa Việt, câu ví dụ
                          {folderLang === "zh" ? " và hướng dẫn viết từng nét chữ Hán." : "."}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFolderLang(null);
                        setActiveLevel("all");
                      }}
                      className="px-3.5 py-2 rounded-lg bg-[#1e1f24] hover:bg-[#272931] border border-[#2c2e36] text-xs font-semibold text-zinc-200 cursor-pointer"
                    >
                      ← Tất cả ngôn ngữ
                    </button>
                  </div>

                  {/* Level Filter Pills */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveLevel("all")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        activeLevel === "all"
                          ? "bg-[#243451] text-[#8ab4f8] border-[#3d5b8c]"
                          : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-zinc-500"
                      }`}
                    >
                      Tất cả mức hạng
                    </button>
                    {LEVEL_TIERS[folderLang].map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => setActiveLevel(activeLevel === lv ? "all" : lv)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          activeLevel === lv
                            ? "bg-[#243451] text-[#8ab4f8] border-[#3d5b8c]"
                            : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-zinc-500"
                        }`}
                      >
                        {lv}
                      </button>
                    ))}
                  </div>

                  {/* Clean 2-column Level Deck List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {visibleDecks.map((d) => {
                      const pct = d.wordCount > 0 ? Math.round((d.masteredCount / d.wordCount) * 100) : 0;
                      return (
                        <div
                          key={d.id}
                          onClick={() => openDeck(d.id, null)}
                          className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all cursor-pointer flex flex-col justify-between gap-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-xs font-bold">
                                  {d.levelTag}
                                </span>
                                <span className="text-xs text-zinc-400">{d.wordCount} thẻ</span>
                              </div>
                              <h3 className="font-bold text-white text-[15px]">{d.title}</h3>
                              <p className="text-xs text-zinc-400 line-clamp-2">{d.description}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0 mt-1" />
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#282a32]">
                            <div className="flex-1">
                              <div className="h-1.5 rounded-full bg-[#2a2c35] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#5b8def]"
                                  style={{ width: `${Math.max(6, pct)}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-[11px] text-zinc-400 shrink-0">
                              Thành thạo {pct}%
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openDeck(d.id, "learn");
                              }}
                              className="px-2.5 py-1 rounded-md bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-semibold cursor-pointer"
                            >
                              Học ngay
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* LEVEL 1: OFFICIAL LANGUAGE FOLDERS (EXACTLY LIKE USER'S SCREENSHOT!) */
                <div className="space-y-6">
                  <div>
                    <h1 className="text-2xl font-bold text-[#7aa2f7]">Bộ từ vựng</h1>
                    <p className="text-sm text-zinc-400 mt-1">
                      Từ vựng DVocab biên soạn rõ ràng cho giao tiếp và luyện thi IELTS, TOPIK, HSK, Goethe.
                    </p>
                  </div>

                  {/* Clean Search Bar */}
                  <div className="relative max-w-xl">
                    <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Tìm học phần công khai, cấp độ (HSK 1, TOPIK 2, B1...)..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1c1d22] border border-[#2e3038] focus:border-[#5b8def] outline-none text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>

                  {/* If searching, show matching decks right away */}
                  {search.trim() ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                        <h2 className="text-sm font-bold text-white">
                          Kết quả tìm kiếm ({visibleDecks.length} bộ từ)
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {visibleDecks.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => openDeck(d.id, null)}
                            className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] flex items-center justify-between text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <FlagIcon code={d.languageCode} />
                              <div>
                                <div className="font-semibold text-white text-sm">{d.title}</div>
                                <div className="text-xs text-zinc-400 mt-0.5">
                                  {d.levelTag} · {d.wordCount} thẻ
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-zinc-500" />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Official Folders Section Header with Amber Bar & Verified Blue Badge */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                          <h2 className="text-[15px] font-bold text-white">Thư mục chính thức</h2>
                          <BadgeCheck className="w-4 h-4 text-[#7aa2f7] fill-[#7aa2f7]/20" />
                        </div>

                        {/* Clean 2-Column Language Folder Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {orderedLanguages.map((lang) => {
                            const isPinned = pinnedLangs.includes(lang.code);
                            return (
                              <div
                                key={lang.code}
                                onClick={() => {
                                  setFolderLang(lang.code);
                                  setActiveLevel("all");
                                }}
                                className="group px-5 py-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c] transition-all flex items-center justify-between cursor-pointer"
                              >
                                <div className="flex items-center gap-3.5">
                                  <FlagIcon code={lang.code} className="w-8 h-5 rounded-[3px] shadow-sm" />
                                  <div>
                                    <div className="font-bold text-white text-[15px] group-hover:text-[#93b8fa] transition-colors">
                                      {lang.name}
                                    </div>
                                    <div className="text-xs text-zinc-400 mt-0.5">
                                      {lang.deckCount} mức hạng · {lang.wordCount.toLocaleString("vi-VN")} thẻ
                                    </div>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  title={isPinned ? "Bỏ ghim" : "Ghim lên đầu"}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    togglePin(lang.code);
                                  }}
                                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                                    isPinned
                                      ? "text-[#7aa2f7] bg-[#243451]"
                                      : "text-zinc-500 hover:text-zinc-200 hover:bg-[#2a2c34]"
                                  }`}
                                >
                                  <Pin className="w-4 h-4" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Quick Preview of Popular Level Decks */}
                      <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
                            <h2 className="text-[15px] font-bold text-white">
                              Lộ trình đề xuất bắt đầu ngay
                            </h2>
                          </div>
                          <span className="text-xs text-zinc-500">
                            Tổng {allDecks.length} bộ · {languages.reduce((s, l) => s + l.wordCount, 0).toLocaleString("vi-VN")} thẻ
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {allDecks
                            .filter((d) => ["A1", "HSK 1", "TOPIK 1"].includes(d.levelTag))
                            .slice(0, 4)
                            .map((d) => (
                              <div
                                key={d.id}
                                onClick={() => openDeck(d.id, null)}
                                className="px-4 py-3.5 rounded-xl bg-[#1a1b20] border border-[#282a32] hover:border-[#4b6cb7] flex items-center justify-between cursor-pointer transition-colors"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <FlagIcon code={d.languageCode} className="w-6 h-4 rounded-[2px]" />
                                  <div className="min-w-0">
                                    <div className="text-sm font-semibold text-zinc-100 truncate">
                                      {d.title}
                                    </div>
                                    <div className="text-xs text-zinc-400">
                                      {d.levelTag} · {d.wordCount} từ đầy đủ ví dụ &amp; phát âm
                                    </div>
                                  </div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                              </div>
                            ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </>
          )}

          {/* ==================== 3. HỌC THEO LỘ TRÌNH (SRS SM-2) ==================== */}
          {section === "roadmap" && srsDashboard && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-[#7aa2f7]">Học theo lộ trình &amp; Lặp ngắt quãng (SRS)</h1>
                <p className="text-sm text-zinc-400 mt-1">
                  Thuật toán SuperMemo-2 tự động nhắc ôn đúng lúc trước khi bạn quên từ vựng.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {[
                  { label: "Cần ôn ngay", val: srsDashboard.dueNowCount, cls: "text-amber-300" },
                  { label: "Đang học", val: srsDashboard.learningCount, cls: "text-[#8ab4f8]" },
                  { label: "Đang ôn định kỳ", val: srsDashboard.reviewingCount, cls: "text-sky-300" },
                  { label: "Đã thành thạo", val: srsDashboard.masteredCount, cls: "text-emerald-300" },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36]">
                    <div className={`text-2xl font-extrabold ${s.cls}`}>{s.val}</div>
                    <div className="text-xs text-zinc-400 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-bold text-white text-base">
                    Hàng đợi ôn tập hôm nay ({srsDashboard.dueItems.length} thẻ)
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Hoàn thành phiên SRS để cộng XP và giữ chuỗi Streak mỗi ngày.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={srsDashboard.dueItems.length === 0}
                  onClick={startGlobalSrs}
                  className="px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-40 text-white text-sm font-semibold cursor-pointer"
                >
                  Bắt đầu ôn tập ngay
                </button>
              </div>

              <div className="p-5 rounded-xl bg-[#1e1f24] border border-[#2c2e36]">
                <div className="text-xs font-semibold text-zinc-400 mb-3">Dự báo lịch ôn 7 ngày tới</div>
                <div className="grid grid-cols-7 gap-2">
                  {srsDashboard.next7DaysForecast.map((f) => (
                    <div key={f.date} className="p-3 rounded-lg bg-[#16171b] border border-[#262830] text-center">
                      <div className="text-[11px] text-zinc-400">{f.date.slice(5)}</div>
                      <div className="text-lg font-bold text-[#8ab4f8] mt-1">{f.dueCount}</div>
                      <div className="text-[10px] text-zinc-500">thẻ</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 4. ĐỌC HIỂU ==================== */}
          {section === "reading" && (
            <ReadingCenter activeLanguage="all" onStreakUpdated={refreshProgress} />
          )}

          {/* ==================== 5. PHÒNG THI ==================== */}
          {section === "exams" && (
            <ExamCenter activeLanguage="all" onStreakUpdated={refreshProgress} />
          )}

          {/* ==================== 6. HỌC NHÓM ==================== */}
          {section === "groups" && (
            <GroupsHub
              activeLanguage="all"
              availableDecks={allDecks}
              onOpenDeck={(deckId) => openDeck(deckId, null)}
            />
          )}

          {/* ==================== 7. THƯ MỤC CỦA BẠN ==================== */}
          {section === "myfolder" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-[#7aa2f7]">Thư mục của bạn</h1>
                  <p className="text-sm text-zinc-400 mt-1">
                    Các bộ từ vựng bạn tự biên soạn hoặc sao chép về để học riêng.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateDeck(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Tạo bộ từ mới
                </button>
              </div>

              {myCustomDecks.length === 0 ? (
                <div className="p-10 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center space-y-3">
                  <p className="text-zinc-300 font-medium">Bạn chưa có bộ từ cá nhân nào.</p>
                  <p className="text-xs text-zinc-400">
                    Nhấn &quot;Tạo bộ từ mới&quot; hoặc vào một bộ từ chính thức rồi bấm &quot;Lưu vào thư mục&quot;.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {myCustomDecks.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => openDeck(d.id, null)}
                      className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <FlagIcon code={d.languageCode} />
                        <div>
                          <div className="font-bold text-white text-sm">{d.title}</div>
                          <div className="text-xs text-zinc-400">{d.levelTag} · {d.wordCount} thẻ</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-500" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================== 8. CỬA HÀNG ==================== */}
          {section === "store" && (
            <StoreView streak={streak} user={user} onRefresh={refreshProgress} />
          )}

          {/* ==================== 9. NGHE CHÉP & NÓI THEO ==================== */}
          {section === "listen_speak" && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-bold text-[#7aa2f7]">Nghe chép &amp; Nói theo</h1>
                <p className="text-sm text-zinc-400 mt-1">
                  Chọn nhanh bất kỳ bộ từ vựng nào để luyện nghe chép chính tả (0.75x / 1x / 1.25x) hoặc chấm điểm phát âm.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {allDecks.map((d) => (
                  <div
                    key={d.id}
                    className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FlagIcon code={d.languageCode} />
                      <div className="min-w-0">
                        <div className="font-semibold text-white text-sm truncate">{d.title}</div>
                        <div className="text-xs text-zinc-400">{d.levelTag} · {d.wordCount} thẻ</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => openDeck(d.id, "listening")}
                        className="px-2.5 py-1.5 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-semibold cursor-pointer"
                      >
                        Nghe chép
                      </button>
                      <button
                        type="button"
                        onClick={() => openDeck(d.id, "speaking")}
                        className="px-2.5 py-1.5 rounded-lg bg-[#2a2c34] hover:bg-[#3b66f5] text-zinc-200 hover:text-white text-xs font-semibold cursor-pointer"
                      >
                        Nói theo
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 10. PHÁT ÂM & CHỮ VIẾT ==================== */}
          {section === "pronunciation_writing" && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-bold text-[#7aa2f7]">Phát âm &amp; Chữ viết (Đặc biệt chữ Hán &amp; Hangul)</h1>
                <p className="text-sm text-zinc-400 mt-1">
                  Luyện viết từng nét chữ Hán theo hoạt ảnh bút thuận chuẩn, tập viết tay lưới chữ điền và chấm câu bằng AI.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {allDecks
                  .slice()
                  .sort((a, b) => (a.languageCode === "zh" ? -1 : b.languageCode === "zh" ? 1 : 0))
                  .map((d) => (
                    <div
                      key={d.id}
                      className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FlagIcon code={d.languageCode} />
                        <div className="min-w-0">
                          <div className="font-semibold text-white text-sm truncate">{d.title}</div>
                          <div className="text-xs text-zinc-400">
                            {d.levelTag} · {d.languageCode === "zh" ? "Có hoạt ảnh viết từng nét chữ Hán" : `${d.wordCount} thẻ`}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openDeck(d.id, "writing")}
                        className="px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        Luyện viết
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {showCreateDeck && (
        <CreateDeckModal onClose={() => setShowCreateDeck(false)} onCreated={loadAll} />
      )}
      {showAuth && (
        <AuthModal
          currentUser={user}
          initialNotice={authNotice}
          onClose={() => {
            setShowAuth(false);
            setAuthNotice(null);
          }}
          onAuthenticated={(u) => {
            setUser(u);
            refreshProgress();
          }}
          onLoggedOut={() => {
            refreshProgress();
          }}
        />
      )}
    </div>
  );
}
