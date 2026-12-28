"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import {
  applyTheme,
  getActiveResolvedTheme,
  getStoredTheme,
  type ResolvedTheme,
  type ThemeMode,
} from "@/lib/theme";

interface Props {
  variant?: "compact" | "sidebar" | "segmented";
  collapsed?: boolean;
}

export default function ThemeToggle({ variant = "compact", collapsed = false }: Props) {
  const [mode, setMode] = useState<ThemeMode>("dark");
  const [resolved, setResolved] = useState<ResolvedTheme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = getStoredTheme();
    setMode(stored);
    setResolved(getActiveResolvedTheme());

    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<{ mode: ThemeMode; resolved: ResolvedTheme }>).detail;
      if (detail) {
        setMode(detail.mode);
        setResolved(detail.resolved);
      }
    };

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = () => {
      if (getStoredTheme() === "system") {
        setResolved(applyTheme("system"));
      }
    };

    window.addEventListener("dvocab-theme-change", onThemeChange);
    media.addEventListener?.("change", onSystemChange);
    return () => {
      window.removeEventListener("dvocab-theme-change", onThemeChange);
      media.removeEventListener?.("change", onSystemChange);
    };
  }, []);

  function toggleQuick() {
    const next: ThemeMode = resolved === "dark" ? "light" : "dark";
    const nextResolved = applyTheme(next);
    setMode(next);
    setResolved(nextResolved);
  }

  function selectMode(next: ThemeMode) {
    const nextResolved = applyTheme(next);
    setMode(next);
    setResolved(nextResolved);
  }

  const isLight = mounted && resolved === "light";

  if (variant === "segmented") {
    const options: { id: ThemeMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
      { id: "dark", label: "Tối", icon: Moon },
      { id: "light", label: "Sáng", icon: Sun },
      { id: "system", label: "Hệ thống", icon: Monitor },
    ];
    return (
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#15161a] border border-[#2a2c34]">
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = mounted && mode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => selectMode(opt.id)}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                active
                  ? "bg-[#3b66f5] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <button
        type="button"
        onClick={toggleQuick}
        title={isLight ? "Chuyển sang giao diện Tối" : "Chuyển sang giao diện Sáng"}
        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-[13px] font-medium text-zinc-300 hover:bg-[#2a2c33] hover:text-white transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          {isLight ? (
            <Sun className="w-[18px] h-[18px] text-amber-500 shrink-0" />
          ) : (
            <Moon className="w-[18px] h-[18px] text-[#8ab4f8] shrink-0" />
          )}
          {!collapsed && (
            <span className="truncate">
              {isLight ? "Giao diện Sáng" : "Giao diện Tối"}
            </span>
          )}
        </div>
        {!collapsed && (
          <span
            className={`w-8 h-4.5 rounded-full p-0.5 flex items-center transition-colors shrink-0 ${
              isLight ? "bg-amber-400 justify-end" : "bg-[#343744] justify-start"
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-white shadow-sm" />
          </span>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleQuick}
      title={isLight ? "Chuyển sang giao diện Tối" : "Chuyển sang giao diện Sáng"}
      aria-label={isLight ? "Chuyển sang giao diện Tối" : "Chuyển sang giao diện Sáng"}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] text-xs font-semibold text-zinc-200 transition-colors cursor-pointer"
    >
      {isLight ? (
        <Sun className="w-3.5 h-3.5 text-amber-500" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-[#8ab4f8]" />
      )}
      <span className="hidden sm:inline">{isLight ? "Sáng" : "Tối"}</span>
    </button>
  );
}
