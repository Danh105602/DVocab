"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  BookCopy,
  Route,
  BookOpen,
  Award,
  Users,
  Folder,
  Store,
  Headphones,
  AudioLines,
  Bot,
  BookMarked,
  AlertCircle,
  Settings,
  ChevronRight,
  ChevronLeft,
  X,
  Keyboard,
  Film,
  Languages,
  BookA,
  CaseSensitive,
  ArrowLeftRight,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import ThemeToggle from "@/components/ThemeToggle";
import { useDVocab } from "@/context/DVocabContext";
import { LANG_META } from "@/lib/types";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  matchAlso?: string[];
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const {
    user,
    srsDashboard,
    mistakeCount,
    avatarFrameClass,
    openAuth,
    selectedLanguage,
    clearSelectedLanguage,
  } = useDVocab();

  const vocabHref = selectedLanguage ? `/vocabulary/${selectedLanguage}` : "/vocabulary";

  const primaryNav: NavItem[] = [
    { href: "/overview", label: "Tổng quan", icon: LayoutGrid },
    { href: "/alphabet", label: "Bảng chữ cái", icon: CaseSensitive },
    { href: vocabHref, label: "Bộ từ vựng", icon: BookCopy, matchAlso: ["/", "/vocabulary"] },
    { href: "/roadmap", label: "Học theo lộ trình", icon: Route, badge: srsDashboard?.dueNowCount },
    { href: "/reading", label: "Đọc hiểu", icon: BookOpen },
    { href: "/exams", label: "Phòng thi", icon: Award },
    { href: "/groups", label: "Học nhóm", icon: Users },
    { href: "/my-folder", label: "Thư mục của bạn", icon: Folder },
    { href: "/store", label: "Cửa hàng", icon: Store },
  ];

  const skillNav: NavItem[] = [
    { href: "/sentence-typing", label: "Gõ câu 3 bước", icon: Keyboard },
    { href: "/video", label: "Học qua Video", icon: Film },
    { href: "/translation", label: "Đọc & Luyện dịch", icon: Languages },
    { href: "/dictionary", label: "Từ điển 82k từ", icon: BookA },
    { href: "/listen-speak", label: "Nghe chép & Nói theo", icon: Headphones },
    { href: "/pronunciation", label: "Phát âm & chữ viết", icon: AudioLines },
    { href: "/ai-chat", label: "Trò chuyện với AI", icon: Bot },
    { href: "/grammar", label: "Thư viện Ngữ pháp", icon: BookMarked },
    { href: "/mistakes", label: "Sổ tay Lỗi sai", icon: AlertCircle, badge: mistakeCount },
  ];

  function isActive(item: NavItem) {
    if (pathname === item.href) return true;
    if (item.href.startsWith("/vocabulary") && (pathname === "/" || pathname.startsWith("/vocabulary"))) return true;
    if (item.href !== "/" && pathname.startsWith(`${item.href}/`)) return true;
    if (item.matchAlso?.includes(pathname)) return true;
    return false;
  }

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#202126] border-r border-[#2d2f37] flex flex-col justify-between transition-all duration-200 ${
          collapsed ? "w-[72px]" : "w-[238px]"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <button
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? "Mở rộng thanh bên" : "Thu gọn thanh bên"}
          className="hidden lg:flex items-center justify-center w-6 h-6 rounded-full bg-[#2a2c34] border border-[#3a3d48] text-zinc-300 hover:text-white hover:border-zinc-500 absolute -right-3 top-4 z-10 cursor-pointer shadow"
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        <div className="p-3 space-y-1 overflow-y-auto">
          <div className="flex items-center justify-between px-2 py-2 mb-2">
            <Link href="/overview" onClick={onCloseMobile} className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#3b66f5] flex items-center justify-center font-extrabold text-white text-sm shrink-0">
                DV
              </div>
              {!collapsed && (
                <div className="truncate">
                  <div className="text-sm font-bold text-white leading-tight">DVocab</div>
                  <div className="text-[10px] text-zinc-400">
                    {selectedLanguage ? `Đang học ${LANG_META[selectedLanguage].name}` : "Chọn ngôn ngữ học"}
                  </div>
                </div>
              )}
            </Link>
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {selectedLanguage && (
            <button
              type="button"
              onClick={() => {
                clearSelectedLanguage();
                onCloseMobile();
              }}
              title="Đổi ngôn ngữ đang học"
              className={`w-full mb-2.5 rounded-xl bg-[#182235] hover:bg-[#22324f] border border-[#324a73] transition-colors cursor-pointer flex items-center ${
                collapsed ? "justify-center p-2" : "justify-between px-3 py-2"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <FlagIcon code={selectedLanguage} className="w-5 h-3.5 rounded-[2px] shrink-0" />
                {!collapsed && (
                  <span className="text-xs font-bold text-[#9fc1ff] truncate">
                    {LANG_META[selectedLanguage].name}
                  </span>
                )}
              </div>
              {!collapsed && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-zinc-300 hover:text-white shrink-0">
                  <ArrowLeftRight className="w-3 h-3" /> Đổi
                </span>
              )}
            </button>
          )}

          <nav className="space-y-1">
            {primaryNav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobile}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-all ${
                    active
                      ? "bg-[#243451] text-[#8ab4f8] border border-[#3d5b8c]"
                      : "text-zinc-300 hover:bg-[#2a2c33] hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && item.badge != null && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-[#3b66f5]/25 text-[#8ab4f8] text-[11px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="my-3 border-t border-[#2e3038]" />

          <nav className="space-y-1">
            {skillNav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobile}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-all ${
                    active
                      ? "bg-[#243451] text-[#8ab4f8] border border-[#3d5b8c]"
                      : "text-zinc-300 hover:bg-[#2a2c33] hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && item.badge != null && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-[#2d2f37] space-y-1">
          <ThemeToggle variant="sidebar" collapsed={collapsed} />
          <button
            type="button"
            onClick={() => openAuth(null)}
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
            {!collapsed && (
              <span className="truncate">
                {user && !user.isGuestDemo ? user.displayName : "Đăng nhập / Đăng ký"}
              </span>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
