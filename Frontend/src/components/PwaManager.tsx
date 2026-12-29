"use client";

import { useEffect, useState } from "react";
import { Download, Bell, BellRing } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PwaManager() {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [notifEnabled, setNotifEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    if ("Notification" in window && Notification.permission === "granted") {
      setNotifEnabled(true);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleInstall() {
    if (!installEvent) return;
    await installEvent.prompt();
    const res = await installEvent.userChoice;
    if (res.outcome === "accepted") {
      setInstallEvent(null);
    }
  }

  async function toggleReminder() {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission === "granted") {
      new Notification("DVocab · Nhắc giữ chuỗi Streak 🔥", {
        body: "Bạn đã bật nhắc nhở học mỗi ngày! Vào ôn 5 thẻ SRS để giữ lửa nhé.",
        icon: "/icon.svg",
      });
      setNotifEnabled(true);
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      setNotifEnabled(true);
      new Notification("DVocab · Đã bật nhắc học hàng ngày 🔥", {
        body: "Tuyệt vời! DVocab sẽ nhắc bạn giữ chuỗi Streak mỗi ngày.",
        icon: "/icon.svg",
      });
    }
  }

  return (
    <div className="flex items-center gap-1.5">
      {installEvent && (
        <button
          type="button"
          onClick={handleInstall}
          title="Cài DVocab như ứng dụng điện thoại / máy tính"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/35 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" /> Cài App
        </button>
      )}
      <button
        type="button"
        onClick={toggleReminder}
        title={notifEnabled ? "Đã bật nhắc học giữ Streak" : "Bật thông báo nhắc giữ Streak"}
        className={`hidden md:inline-flex items-center justify-center p-1.5 rounded-lg border transition-colors cursor-pointer ${
          notifEnabled
            ? "bg-[#243451] border-[#3d5b8c] text-[#8ab4f8]"
            : "bg-[#1e1f24] border-[#2c2e36] text-zinc-400 hover:text-white"
        }`}
      >
        {notifEnabled ? <BellRing className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
      </button>
    </div>
  );
}
