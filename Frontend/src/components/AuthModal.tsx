"use client";

import { useState } from "react";
import { X, LogOut, KeyRound, User as UserIcon, Loader2 } from "lucide-react";
import { api, setAuthToken } from "@/lib/api";
import ThemeToggle from "@/components/ThemeToggle";
import type { LanguageCode, UserProfileDto } from "@/lib/types";

interface Props {
  currentUser: UserProfileDto | null;
  initialNotice?: string | null;
  onClose: () => void;
  onAuthenticated: (user: UserProfileDto) => void;
  onLoggedOut: () => void;
}

export default function AuthModal({
  currentUser,
  initialNotice,
  onClose,
  onAuthenticated,
  onLoggedOut,
}: Props) {
  const [displayName, setDisplayName] = useState(currentUser?.displayName || "");
  const [activeLanguageCode, setActiveLanguageCode] = useState<LanguageCode>(
    currentUser?.activeLanguageCode || "en"
  );

  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [error, setError] = useState<string | null>(initialNotice || null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const updated = await api.updateProfile({ displayName, activeLanguageCode });
      onAuthenticated(updated);
      setSuccess("Đã cập nhật hồ sơ học tập!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể cập nhật hồ sơ.");
    } finally {
      setLoading(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (newPass.length < 6 || !/[A-Za-z]/.test(newPass) || !/[0-9]/.test(newPass)) {
      setError("Mật khẩu mới phải từ 6 ký tự trở lên và bắt buộc có cả chữ cái lẫn chữ số.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.changePassword(curPass, newPass);
      setSuccess(res.message);
      setCurPass("");
      setNewPass("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể đổi mật khẩu.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken(null);
    onLoggedOut();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl border border-[#2f323c] bg-[#1e1f24] p-6 space-y-5 shadow-2xl my-auto">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Tài khoản DVocab</h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Quản lý hồ sơ học tập, đổi mật khẩu &amp; giao diện
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#282a32] hover:bg-[#343742] text-zinc-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {currentUser && (
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#15161a] border border-[#2a2c34]">
            <div className="flex items-center gap-3 min-w-0">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.displayName}
                  className="w-10 h-10 rounded-full object-cover border border-[#3d5b8c]"
                />
              ) : (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0"
                  style={{ backgroundColor: currentUser.avatarColor || "#3b66f5" }}
                >
                  {currentUser.displayName.slice(0, 1).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="font-bold text-white text-sm truncate">{currentUser.displayName}</div>
                <div className="text-xs text-zinc-400 truncate">
                  @{currentUser.username} · {currentUser.email}
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-[11px] font-bold uppercase shrink-0">
              {currentUser.authProvider}
            </span>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs">
            ✅ {success}
          </div>
        )}

        {/* Profile Form */}
        <form onSubmit={handleSaveProfile} className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-300">
            <UserIcon className="w-3.5 h-3.5 text-[#7aa2f7]" /> Thông tin cá nhân
          </div>
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Tên hiển thị"
            className="w-full px-3.5 py-2 rounded-xl bg-[#15161a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
          />
          <select
            value={activeLanguageCode}
            onChange={(e) => setActiveLanguageCode(e.target.value as LanguageCode)}
            className="w-full px-3 py-2 rounded-xl bg-[#15161a] border border-[#2f323c] text-white text-xs"
          >
            <option value="en">🇬🇧 Tiếng Anh</option>
            <option value="zh">🇨🇳 Tiếng Trung</option>
            <option value="ko">🇰🇷 Tiếng Hàn</option>
            <option value="de">🇩🇪 Tiếng Đức</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Lưu thay đổi
          </button>
        </form>

        {/* Change Password Form */}
        <form onSubmit={handleChangePassword} className="space-y-2.5 pt-3 border-t border-[#2c2e36]">
          <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-300">
            <KeyRound className="w-3.5 h-3.5 text-amber-400" /> Đổi mật khẩu (chữ + số)
          </div>
          <input
            type="password"
            value={curPass}
            onChange={(e) => setCurPass(e.target.value)}
            placeholder="Mật khẩu hiện tại"
            className="w-full px-3.5 py-2 rounded-xl bg-[#15161a] border border-[#2f323c] text-white text-sm outline-none"
          />
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            placeholder="Mật khẩu mới (tối thiểu 6 ký tự, có chữ và số)"
            className="w-full px-3.5 py-2 rounded-xl bg-[#15161a] border border-[#2f323c] text-white text-sm outline-none"
          />
          <button
            type="submit"
            disabled={loading || !newPass}
            className="w-full py-2 rounded-xl bg-[#272a34] hover:bg-[#323644] border border-[#3a3e4d] text-zinc-100 text-xs font-semibold cursor-pointer"
          >
            Cập nhật mật khẩu
          </button>
        </form>

        {/* Theme & Logout */}
        <div className="pt-3 border-t border-[#2c2e36] flex items-center justify-between gap-3">
          <ThemeToggle variant="compact" />
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-bold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Đăng xuất
          </button>
        </div>
      </div>
    </div>
  );
}
