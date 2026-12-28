"use client";

import { useState } from "react";
import { X, LogIn, UserPlus } from "lucide-react";
import { api, setAuthToken } from "@/lib/api";
import type { LanguageCode, UserProfileDto } from "@/lib/types";

interface Props {
  onClose: () => void;
  onAuthenticated: (user: UserProfileDto) => void;
}

export default function AuthModal({ onClose, onAuthenticated }: Props) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [emailOrUsername, setEmailOrUsername] = useState("demo");
  const [password, setPassword] = useState("Demo@123");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [activeLanguageCode, setActiveLanguageCode] = useState<LanguageCode>("en");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res =
        tab === "login"
          ? await api.login(emailOrUsername, password)
          : await api.register({
              username,
              email,
              password,
              displayName: displayName || username,
              activeLanguageCode,
            });
      setAuthToken(res.token);
      onAuthenticated(res.user);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi xác thực");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">Tài khoản DVocab</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl bg-slate-800 text-slate-300 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            type="button"
            onClick={() => setTab("login")}
            className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === "login" ? "bg-indigo-600 text-white" : "text-slate-400"
            }`}
          >
            <LogIn className="w-4 h-4" /> Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => setTab("register")}
            className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === "register" ? "bg-indigo-600 text-white" : "text-slate-400"
            }`}
          >
            <UserPlus className="w-4 h-4" /> Đăng ký mới
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="space-y-3">
          {tab === "login" ? (
            <>
              <input
                required
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                placeholder="Email hoặc tên đăng nhập"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
              />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
              />
              <p className="text-[11px] text-slate-400">
                Tài khoản trải nghiệm có sẵn: <code>demo</code> / <code>Demo@123</code>
              </p>
            </>
          ) : (
            <>
              <input
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Tên hiển thị (vd: Minh Khôi)"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
              />
              <input
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Tên đăng nhập"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
              />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu (tối thiểu 6 ký tự)"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
              />
              <select
                value={activeLanguageCode}
                onChange={(e) => setActiveLanguageCode(e.target.value as LanguageCode)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm"
              >
                <option value="en">🇬🇧 Tiếng Anh</option>
                <option value="ko">🇰🇷 Tiếng Hàn</option>
                <option value="zh">🇨🇳 Tiếng Trung</option>
                <option value="de">🇩🇪 Tiếng Đức</option>
              </select>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm cursor-pointer"
          >
            {loading ? "Đang xử lý..." : tab === "login" ? "Đăng nhập" : "Tạo tài khoản & Bắt đầu Streak"}
          </button>
        </form>
      </div>
    </div>
  );
}
