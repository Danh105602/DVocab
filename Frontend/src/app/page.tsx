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
  Bot,
  BookMarked,
  AlertCircle,
  Sparkles,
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
import RoadmapHub from "@/components/RoadmapHub";
import SkillPracticeHub from "@/components/SkillPracticeHub";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import AiRoleplayStudio from "@/components/AiRoleplayStudio";
import GrammarLibrary from "@/components/GrammarLibrary";
import MistakeNotebook from "@/components/MistakeNotebook";
import SmartImportModal from "@/components/SmartImportModal";
import PwaManager from "@/components/PwaManager";
import FloatingAiTutor from "@/components/FloatingAiTutor";
import DeckTopicList from "@/components/DeckTopicList";
import { loadMistakes } from "@/lib/mistakes";
import { getEquippedFrameClass } from "@/lib/cosmetics";
import {
  LANG_META,
  type DeckTopicsResponseDto,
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
  | "pronunciation_writing"
  | "roleplay"
  | "grammar"
  | "mistakes";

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
  const [sectionLangFilter, setSectionLangFilter] = useState<LanguageCode | "all">("all");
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

  // Active Deck / Topics / Study Arena
  const [activeDeckTopics, setActiveDeckTopics] = useState<DeckTopicsResponseDto | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [selectedDeck, setSelectedDeck] = useState<VocabularyDeckDetailDto | null>(null);
  const [deckPage, setDeckPage] = useState(1);
  const [deckSearch, setDeckSearch] = useState("");
  const [loadingDeckPage, setLoadingDeckPage] = useState(false);
  const [arenaMode, setArenaMode] = useState<ArenaMode | null>(null);

  // Modals & errors
  const [showCreateDeck, setShowCreateDeck] = useState(false);
  const [showSmartImport, setShowSmartImport] = useState(false);
  const [grammarInitLevel, setGrammarInitLevel] = useState<string | undefined>(undefined);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [avatarFrameClass, setAvatarFrameClass] = useState("");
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

    const syncMistakes = () => setMistakeCount(loadMistakes().length);
    const syncFrame = () => setAvatarFrameClass(getEquippedFrameClass());
    syncMistakes();
    syncFrame();
    window.addEventListener("dvocab:mistakes-updated", syncMistakes);
    window.addEventListener("dvocab:frame-updated", syncFrame);
    return () => {
      window.removeEventListener("dvocab:mistakes-updated", syncMistakes);
      window.removeEventListener("dvocab:frame-updated", syncFrame);
    };
  }, [loadAll]);

  function refreshProgress() {
    loadAll();
    if (selectedDeck && selectedDeck.summary.id !== "srs-queue") {
      api
        .getDeckDetail(selectedDeck.summary.id, deckPage, activeTopicId ? 50 : 25, deckSearch, activeTopicId)
        .then(setSelectedDeck)
        .catch(() => {});
    }
    if (activeDeckTopics) {
      api.getDeckTopics(activeDeckTopics.deck.id).then(setActiveDeckTopics).catch(() => {});
    }
  }

  async function openDeck(deckId: string, startMode: ArenaMode | null = null, page = 1, q = "") {
    setLoadingDeckPage(true);
    try {
      // When entering a level deck normally (no direct study mode forced), show clear numbered Topics first!
      if (!startMode && !q && page === 1) {
        const topicsRes = await api.getDeckTopics(deckId);
        if (topicsRes.topics.length > 1) {
          setActiveDeckTopics(topicsRes);
          setActiveTopicId(null);
          setSelectedDeck(null);
          setFolderLang(topicsRes.deck.languageCode);
          setArenaMode(null);
          setSection("decks");
          return;
        }
      }

      const detail = await api.getDeckDetail(deckId, page, 25, q);
      setActiveDeckTopics(null);
      setActiveTopicId(null);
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

  async function openDeckTopic(deckId: string, topicId: string | null, startMode: ArenaMode | null = null) {
    setLoadingDeckPage(true);
    try {
      const detail = await api.getDeckDetail(deckId, 1, topicId ? 50 : 25, "", topicId);
      setActiveTopicId(topicId);
      setSelectedDeck(detail);
      setDeckPage(detail.page || 1);
      setDeckSearch("");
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
      const detail = await api.getDeckDetail(
        selectedDeck.summary.id,
        nextPage,
        activeTopicId ? 50 : 25,
        q,
        activeTopicId
      );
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
      setActiveDeckTopics(null);
      setActiveTopicId(null);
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

  const skillNav: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: "listen_speak", label: "Nghe chép & Nói theo", icon: Headphones },
    { id: "pronunciation_writing", label: "Phát âm & chữ viết", icon: AudioLines },
    { id: "roleplay", label: "Trò chuyện với AI", icon: Bot },
    { id: "grammar", label: "Thư viện Ngữ pháp", icon: BookMarked },
    { id: "mistakes", label: "Sổ tay Lỗi sai", icon: AlertCircle, badge: mistakeCount },
  ];

  const sectionLabel: Record<NavSection, string> = {
    overview: "Tổng quan",
    decks: "Bộ từ vựng",
    roadmap: "Học theo lộ trình",
    reading: "Đọc hiểu",
    exams: "Phòng thi",
    groups: "Học nhóm",
    myfolder: "Thư mục của bạn",
    store: "Cửa hàng",
    listen_speak: "Nghe chép & Nói theo",
    pronunciation_writing: "Phát âm & chữ viết",
    roleplay: "Trò chuyện với AI",
    grammar: "Thư viện Ngữ pháp",
    mistakes: "Sổ tay Lỗi sai",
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
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                      {item.badge}
                    </span>
                  )}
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
                  className={`w-5 h-5 rounded-full object-cover shrink-0 ${avatarFrameClass}`}
                />
              ) : (
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 ${avatarFrameClass}`}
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
                setActiveDeckTopics(null);
                setActiveTopicId(null);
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
                    setActiveDeckTopics(null);
                    setActiveTopicId(null);
                    setArenaMode(null);
                  }}
                  className="hover:text-white cursor-pointer flex items-center gap-1.5"
                >
                  <FlagIcon code={folderLang} className="w-4 h-3 rounded-[2px]" />
                  <span>{LANG_META[folderLang].name}</span>
                </button>
              </>
            )}

            {section === "decks" && activeDeckTopics && !selectedDeck && (
              <>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
                <span className="text-[#8ab4f8] font-semibold truncate max-w-[240px]">
                  Từ vựng {activeDeckTopics.deck.levelTag} ({activeDeckTopics.topics.length} chủ đề)
                </span>
              </>
            )}

            {section === "decks" && selectedDeck && (
              <>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
                {activeDeckTopics ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDeck(null);
                        setActiveTopicId(null);
                        setArenaMode(null);
                      }}
                      className="hover:text-white cursor-pointer truncate max-w-[160px]"
                    >
                      Từ vựng {activeDeckTopics.deck.levelTag}
                    </button>
                    <ChevronRight className="w-4 h-4 text-zinc-600" />
                    <span className="text-[#8ab4f8] font-semibold truncate max-w-[240px]">
                      {selectedDeck.activeTopicTitle || "Tất cả từ vựng"}
                    </span>
                  </>
                ) : (
                  <span className="text-[#8ab4f8] font-semibold truncate max-w-[240px]">
                    {selectedDeck.summary.levelTag} · {selectedDeck.summary.title}
                  </span>
                )}
              </>
            )}
          </div>

          {/* Right Compact Status (PWA, Theme, Streak, Gems, Create Deck) */}
          <div className="flex items-center gap-2">
            <PwaManager />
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

              {/* Analytics Dashboard: 16-week Heatmap, 4-Skill Radar & Cert Predictor */}
              <AnalyticsDashboard onNavigate={(target) => navigateSection(target)} />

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
                /* LEVEL 3: CRYSTAL-CLEAR VOCABULARY DECK VIEW (SCOPED BY TOPIC OR FULL DECK) */
                <div className="space-y-5">
                  {activeDeckTopics && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDeck(null);
                          setActiveTopicId(null);
                          setArenaMode(null);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8ab4f8] hover:underline cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" /> Quay lại danh sách chủ đề Từ vựng {activeDeckTopics.deck.levelTag}
                      </button>
                      {selectedDeck.activeTopicTitle && (
                        <button
                          type="button"
                          onClick={() => openDeckTopic(selectedDeck.summary.id, null, null)}
                          className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                        >
                          Xem tất cả {selectedDeck.summary.wordCount.toLocaleString("vi-VN")} từ của {selectedDeck.summary.levelTag}
                        </button>
                      )}
                    </div>
                  )}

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
                            {selectedDeck.activeTopicTitle && (
                              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold">
                                Chủ đề · {selectedDeck.totalItems} thẻ
                              </span>
                            )}
                            <h1 className="text-xl font-bold text-white">
                              {selectedDeck.activeTopicTitle || selectedDeck.summary.title}
                            </h1>
                          </div>
                          <p className="text-sm text-zinc-400 mt-1">
                            {selectedDeck.activeTopicTitle
                              ? `${selectedDeck.summary.title} — Luyện tập tập trung đúng ${selectedDeck.totalItems} từ vựng thuộc chủ đề này.`
                              : selectedDeck.summary.description}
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
              ) : activeDeckTopics ? (
                /* LEVEL 2.5: CLEAR NUMBERED VOCABULARY TOPICS LIST (MATCHING REFERENCE SCREENSHOT!) */
                <DeckTopicList
                  data={activeDeckTopics}
                  loading={loadingDeckPage}
                  onBack={() => {
                    setActiveDeckTopics(null);
                    setActiveTopicId(null);
                  }}
                  onSelectTopic={(topic, mode) =>
                    openDeckTopic(activeDeckTopics.deck.id, topic.topicId, mode ?? null)
                  }
                  onViewAllWords={() => openDeckTopic(activeDeckTopics.deck.id, null, null)}
                />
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

          {/* ==================== 3. HỌC THEO LỘ TRÌNH (SKILL + 6-TIER ROADMAP + SRS) ==================== */}
          {section === "roadmap" && (
            <RoadmapHub
              initialLanguage={user?.activeLanguageCode || "en"}
              allDecks={allDecks}
              srsDashboard={srsDashboard}
              onOpenDeck={(deckId, startMode) => openDeck(deckId, startMode ?? null)}
              onOpenReading={(lang) => {
                setSectionLangFilter(lang);
                setSection("reading");
              }}
              onOpenExams={(lang) => {
                setSectionLangFilter(lang);
                setSection("exams");
              }}
              onOpenGrammar={(lang, level) => {
                setSectionLangFilter(lang);
                setGrammarInitLevel(level);
                setSection("grammar");
              }}
              onStartGlobalSrs={startGlobalSrs}
            />
          )}

          {/* ==================== 4. ĐỌC HIỂU ==================== */}
          {section === "reading" && (
            <ReadingCenter activeLanguage={sectionLangFilter} onStreakUpdated={refreshProgress} />
          )}

          {/* ==================== 5. PHÒNG THI ==================== */}
          {section === "exams" && (
            <ExamCenter activeLanguage={sectionLangFilter} onStreakUpdated={refreshProgress} />
          )}

          {/* ==================== 6. HỌC NHÓM ==================== */}
          {section === "groups" && (
            <GroupsHub
              activeLanguage="all"
              currentUser={user}
              availableDecks={allDecks}
              onOpenDeck={(deckId, startMode) => openDeck(deckId, startMode ?? null)}
              onStreakUpdated={refreshProgress}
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
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSmartImport(true)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#243451] hover:bg-[#3b66f5] border border-[#3d5b8c] text-[#93b8fa] hover:text-white text-sm font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" /> Nhập thông minh (Đoạn văn / CSV)
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateDeck(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Tạo bộ từ mới
                  </button>
                </div>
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
            <SkillPracticeHub
              variant="listen_speak"
              allDecks={allDecks}
              initialLanguage={user?.activeLanguageCode || "en"}
              onOpenDeck={(deckId, mode) => openDeck(deckId, mode)}
            />
          )}

          {/* ==================== 10. PHÁT ÂM & CHỮ VIẾT ==================== */}
          {section === "pronunciation_writing" && (
            <SkillPracticeHub
              variant="pronunciation_writing"
              allDecks={allDecks}
              initialLanguage={user?.activeLanguageCode || "zh"}
              onOpenDeck={(deckId, mode) => openDeck(deckId, mode)}
            />
          )}

          {/* ==================== 11. AI HỘI THOẠI NHẬP VAI ==================== */}
          {section === "roleplay" && (
            <AiRoleplayStudio
              initialLanguage={user?.activeLanguageCode || "en"}
              onStreakUpdated={refreshProgress}
            />
          )}

          {/* ==================== 12. THƯ VIỆN NGỮ PHÁP ==================== */}
          {section === "grammar" && (
            <GrammarLibrary
              initialLanguage={sectionLangFilter === "all" ? (user?.activeLanguageCode || "en") : sectionLangFilter}
              initialLevel={grammarInitLevel}
              onStreakUpdated={refreshProgress}
            />
          )}

          {/* ==================== 13. SỔ TAY LỖI SAI ==================== */}
          {section === "mistakes" && <MistakeNotebook />}
        </main>
      </div>

      {showCreateDeck && (
        <CreateDeckModal onClose={() => setShowCreateDeck(false)} onCreated={loadAll} />
      )}
      {showSmartImport && (
        <SmartImportModal
          onClose={() => setShowSmartImport(false)}
          onDeckCreated={(deckId) => {
            loadAll();
            openDeck(deckId, null);
          }}
        />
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

      {/* Floating AI Chat Bubble (accessible on every page except when already inside full AI Studio) */}
      {section !== "roleplay" && (
        <FloatingAiTutor
          activeLanguage={folderLang || user?.activeLanguageCode || "en"}
          onOpenFullStudio={() => navigateSection("roleplay")}
          onStreakUpdated={refreshProgress}
        />
      )}
    </div>
  );
}
