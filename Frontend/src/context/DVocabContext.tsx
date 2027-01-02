"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { API_BASE, api, setAuthToken } from "@/lib/api";
import { loadMistakes } from "@/lib/mistakes";
import { getEquippedFrameClass } from "@/lib/cosmetics";
import { deckUrl, LANGUAGE_ORDER, topicUrl } from "@/lib/routes";
import type { ArenaMode } from "@/components/StudyArena";
import type {
  LanguageCode,
  LanguageDto,
  SrsDashboardDto,
  StreakSummaryDto,
  UserProfileDto,
  VocabularyDeckSummaryDto,
} from "@/lib/types";

interface DVocabContextValue {
  user: UserProfileDto | null;
  setUser: (u: UserProfileDto | null) => void;
  streak: StreakSummaryDto | null;
  languages: LanguageDto[];
  orderedLanguages: LanguageDto[];
  allDecks: VocabularyDeckSummaryDto[];
  scopedDecks: VocabularyDeckSummaryDto[];
  selectedLanguage: LanguageCode | null;
  languageReady: boolean;
  selectLanguage: (code: LanguageCode, redirectIfVocab?: boolean) => void;
  clearSelectedLanguage: () => void;
  srsDashboard: SrsDashboardDto | null;
  pinnedLangs: LanguageCode[];
  togglePin: (code: LanguageCode) => void;
  mistakeCount: number;
  avatarFrameClass: string;
  apiError: string | null;
  oauthToast: string | null;
  loading: boolean;
  loadAll: () => Promise<void>;
  refreshProgress: () => void;
  // Shared modals
  showCreateDeck: boolean;
  setShowCreateDeck: (open: boolean) => void;
  showSmartImport: boolean;
  setShowSmartImport: (open: boolean) => void;
  showAuth: boolean;
  authNotice: string | null;
  openAuth: (notice?: string | null) => void;
  closeAuth: () => void;
  // Smart cross-route helpers
  navigateToDeck: (deckId: string, startMode?: ArenaMode | null) => void;
  startGlobalSrs: () => void;
  // Optional active topic breadcrumb label set by deck pages
  activeTopicTitle: string | null;
  setActiveTopicTitle: (title: string | null) => void;
}

const DVocabContext = createContext<DVocabContextValue | null>(null);

export function DVocabProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [user, setUser] = useState<UserProfileDto | null>(null);
  const [streak, setStreak] = useState<StreakSummaryDto | null>(null);
  const [languages, setLanguages] = useState<LanguageDto[]>([]);
  const [allDecks, setAllDecks] = useState<VocabularyDeckSummaryDto[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode | null>(null);
  const [languageReady, setLanguageReady] = useState(false);
  const [srsDashboard, setSrsDashboard] = useState<SrsDashboardDto | null>(null);
  const [pinnedLangs, setPinnedLangs] = useState<LanguageCode[]>([]);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [avatarFrameClass, setAvatarFrameClass] = useState("");
  const [apiError, setApiError] = useState<string | null>(null);
  const [oauthToast, setOauthToast] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [showCreateDeck, setShowCreateDeck] = useState(false);
  const [showSmartImport, setShowSmartImport] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [activeTopicTitle, setActiveTopicTitle] = useState<string | null>(null);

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
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Restore pinned languages & focused study language
      try {
        const savedPins = JSON.parse(localStorage.getItem("dvocab_pinned_langs") || "[]");
        if (Array.isArray(savedPins)) setPinnedLangs(savedPins);
      } catch {
        // ignore
      }
      try {
        const savedLang = localStorage.getItem("dvocab_focus_lang_v1");
        if (savedLang === "en" || savedLang === "zh" || savedLang === "ko" || savedLang === "de") {
          setSelectedLanguage(savedLang);
        }
      } catch {
        // ignore
      }
      setLanguageReady(true);

      // Capture OAuth 2.0 callback token from URL fragment (#oauth_token=...) or error query (?authError=...)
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
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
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

  const refreshProgress = useCallback(() => {
    void loadAll();
  }, [loadAll]);

  const togglePin = useCallback((code: LanguageCode) => {
    setPinnedLangs((prev) => {
      const next = prev.includes(code) ? prev.filter((c) => c !== code) : [code, ...prev];
      try {
        localStorage.setItem("dvocab_pinned_langs", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const openAuth = useCallback((notice: string | null = null) => {
    setAuthNotice(notice);
    setShowAuth(true);
  }, []);

  const closeAuth = useCallback(() => {
    setShowAuth(false);
    setAuthNotice(null);
  }, []);

  const navigateToDeck = useCallback(
    (deckId: string, startMode: ArenaMode | null = null) => {
      const found = allDecks.find((d) => d.id === deckId);
      const lang: LanguageCode = found?.languageCode || user?.activeLanguageCode || "en";
      if (startMode) {
        router.push(topicUrl(lang, deckId, "all", startMode));
      } else {
        router.push(deckUrl(lang, deckId));
      }
    },
    [allDecks, router, user?.activeLanguageCode]
  );

  const startGlobalSrs = useCallback(() => {
    router.push("/srs");
  }, [router]);

  const selectLanguage = useCallback(
    (code: LanguageCode, redirectIfVocab = false) => {
      setSelectedLanguage(code);
      try {
        localStorage.setItem("dvocab_focus_lang_v1", code);
      } catch {
        // ignore
      }
      if (redirectIfVocab && typeof window !== "undefined") {
        const p = window.location.pathname;
        if (p === "/" || p === "/vocabulary" || p.startsWith("/vocabulary/")) {
          router.push(`/vocabulary/${code}`);
        }
      }
    },
    [router]
  );

  const clearSelectedLanguage = useCallback(() => {
    setSelectedLanguage(null);
    try {
      localStorage.removeItem("dvocab_focus_lang_v1");
    } catch {
      // ignore
    }
  }, []);

  const scopedDecks = useMemo(() => {
    if (!selectedLanguage) return allDecks;
    return allDecks.filter((d) => d.languageCode === selectedLanguage);
  }, [allDecks, selectedLanguage]);

  const orderedLanguages = useMemo(() => {
    const map = new Map(languages.map((l) => [l.code, l]));
    const base = LANGUAGE_ORDER.map((c) => map.get(c)).filter(Boolean) as LanguageDto[];
    return [
      ...base.filter((l) => pinnedLangs.includes(l.code)),
      ...base.filter((l) => !pinnedLangs.includes(l.code)),
    ];
  }, [languages, pinnedLangs]);

  const value = useMemo<DVocabContextValue>(
    () => ({
      user,
      setUser,
      streak,
      languages,
      orderedLanguages,
      allDecks,
      scopedDecks,
      selectedLanguage,
      languageReady,
      selectLanguage,
      clearSelectedLanguage,
      srsDashboard,
      pinnedLangs,
      togglePin,
      mistakeCount,
      avatarFrameClass,
      apiError,
      oauthToast,
      loading,
      loadAll,
      refreshProgress,
      showCreateDeck,
      setShowCreateDeck,
      showSmartImport,
      setShowSmartImport,
      showAuth,
      authNotice,
      openAuth,
      closeAuth,
      navigateToDeck,
      startGlobalSrs,
      activeTopicTitle,
      setActiveTopicTitle,
    }),
    [
      user,
      streak,
      languages,
      orderedLanguages,
      allDecks,
      scopedDecks,
      selectedLanguage,
      languageReady,
      selectLanguage,
      clearSelectedLanguage,
      srsDashboard,
      pinnedLangs,
      togglePin,
      mistakeCount,
      avatarFrameClass,
      apiError,
      oauthToast,
      loading,
      loadAll,
      refreshProgress,
      showCreateDeck,
      showSmartImport,
      showAuth,
      authNotice,
      openAuth,
      closeAuth,
      navigateToDeck,
      startGlobalSrs,
      activeTopicTitle,
    ]
  );

  return <DVocabContext.Provider value={value}>{children}</DVocabContext.Provider>;
}

export function useDVocab() {
  const ctx = useContext(DVocabContext);
  if (!ctx) throw new Error("useDVocab must be used inside DVocabProvider");
  return ctx;
}
