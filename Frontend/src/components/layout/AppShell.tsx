"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import TopHeader from "@/components/layout/TopHeader";
import LanguageOnboardingGate from "@/components/layout/LanguageOnboardingGate";
import CreateDeckModal from "@/components/CreateDeckModal";
import SmartImportModal from "@/components/SmartImportModal";
import AuthModal from "@/components/AuthModal";
import AuthGateScreen from "@/components/auth/AuthGateScreen";
import FloatingAiTutor from "@/components/FloatingAiTutor";
import { useDVocab } from "@/context/DVocabContext";
import { API_BASE } from "@/lib/api";
import { isLanguageCode } from "@/lib/routes";

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    user,
    setUser,
    selectedLanguage,
    languageReady,
    selectLanguage,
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
    closeAuth,
    navigateToDeck,
  } = useDVocab();

  const segments = pathname.split("/").filter(Boolean);
  const urlLang = segments[0] === "vocabulary" && isLanguageCode(segments[1]) ? segments[1] : null;

  // Auto-sync global workspace language when landing directly on /vocabulary/[lang]/...
  useEffect(() => {
    if (urlLang && urlLang !== selectedLanguage) {
      selectLanguage(urlLang, false);
    }
  }, [urlLang, selectedLanguage, selectLanguage]);

  const isAuthenticated = Boolean(user && !user.isGuestDemo);

  // Brief clean loading screen while checking existing JWT session
  if (loading && !user) {
    return (
      <div className="min-h-screen bg-[#141518] text-zinc-300 flex flex-col items-center justify-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#3b66f5] flex items-center justify-center font-extrabold text-white text-base shadow-lg">
          DV
        </div>
        <div className="text-xs text-zinc-400">Đang kiểm tra phiên đăng nhập DVocab...</div>
      </div>
    );
  }

  // Mandatory Auth Gate: must register & log in before accessing any learning page!
  if (!isAuthenticated) {
    return (
      <AuthGateScreen
        initialNotice={authNotice}
        apiError={apiError}
        onRetryConnection={() => loadAll()}
        onAuthenticated={(u) => {
          setUser(u);
          refreshProgress();
        }}
      />
    );
  }

  // Focused Language Gate: user picks ONE study language first before entering the workspace!
  if (languageReady && !selectedLanguage && !urlLang) {
    return <LanguageOnboardingGate />;
  }

  const isAiChatPage = pathname === "/ai-chat" || pathname.startsWith("/ai-chat/");

  return (
    <div className="min-h-screen flex bg-[#141518] text-zinc-100">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 bg-study-grid flex flex-col">
        <TopHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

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

          {children}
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
            navigateToDeck(deckId, null);
          }}
        />
      )}

      {showAuth && (
        <AuthModal
          currentUser={user}
          initialNotice={authNotice}
          onClose={closeAuth}
          onAuthenticated={(u) => {
            setUser(u);
            refreshProgress();
          }}
          onLoggedOut={() => {
            setUser(null);
            refreshProgress();
          }}
        />
      )}

      {!isAiChatPage && (
        <FloatingAiTutor
          activeLanguage={urlLang || selectedLanguage || user?.activeLanguageCode || "en"}
          onOpenFullStudio={() => router.push("/ai-chat")}
          onStreakUpdated={refreshProgress}
        />
      )}
    </div>
  );
}
