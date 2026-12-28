"use client";

import { useEffect, useState } from "react";
import {
  X,
  LogIn,
  UserPlus,
  Zap,
  Eye,
  EyeOff,
  LogOut,
  KeyRound,
  User as UserIcon,
  Copy,
  Check,
  ShieldCheck,
  Info,
  Loader2,
  Sparkles,
} from "lucide-react";
import { api, setAuthToken } from "@/lib/api";
import FlagIcon from "@/components/FlagIcon";
import ThemeToggle from "@/components/ThemeToggle";
import type { LanguageCode, OAuthProviderStatusDto, UserProfileDto } from "@/lib/types";

interface Props {
  currentUser: UserProfileDto | null;
  initialNotice?: string | null;
  onClose: () => void;
  onAuthenticated: (user: UserProfileDto) => void;
  onLoggedOut: () => void;
}

const DEMO_PRESETS: {
  username: string;
  name: string;
  subtitle: string;
  lang: LanguageCode;
  color: string;
}[] = [
  {
    username: "demo",
    name: "Minh Anh",
    subtitle: "Tiếng Anh · Streak 7 ngày",
    lang: "en",
    color: "#3b66f5",
  },
  {
    username: "linh_polyglot",
    name: "Khánh Linh",
    subtitle: "Tiếng Hàn · TOPIK · 19 ngày",
    lang: "ko",
    color: "#ec4899",
  },
  {
    username: "nam_hsk",
    name: "Hoàng Nam",
    subtitle: "Tiếng Trung · HSK · 11 ngày",
    lang: "zh",
    color: "#ef4444",
  },
  {
    username: "duc_berlin",
    name: "Quang Đức",
    subtitle: "Tiếng Đức · Goethe · 9 ngày",
    lang: "de",
    color: "#f59e0b",
  },
];

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
      <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.08.72-2.45 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.05 21.18 7.21 24 12 24z" />
      <path fill="#FBBC05" d="M5.03 14.02c-.25-.72-.39-1.5-.39-2.3s.14-1.58.39-2.3V6.28H1.03C.37 7.6 0 9.09 0 10.72v2.56c0 1.63.37 3.12 1.03 4.44l4-3.7z" />
      <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.5-3.5C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.82 1.03 6.84l4 3.14C6.01 6.94 8.76 4.75 12 4.75z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.514c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-white" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function AuthModal({
  currentUser,
  initialNotice,
  onClose,
  onAuthenticated,
  onLoggedOut,
}: Props) {
  const isSignedIn = Boolean(currentUser && !currentUser.isGuestDemo);

  const [tab, setTab] = useState<"login" | "quick" | "register" | "account">(
    isSignedIn ? "account" : "login"
  );
  const [providers, setProviders] = useState<OAuthProviderStatusDto[]>([]);
  const [setupGuideProvider, setSetupGuideProvider] = useState<OAuthProviderStatusDto | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Login / Register / Quick state
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState(
    currentUser && !currentUser.isGuestDemo ? currentUser.displayName : ""
  );
  const [quickName, setQuickName] = useState("");
  const [activeLanguageCode, setActiveLanguageCode] = useState<LanguageCode>(
    currentUser?.activeLanguageCode || "en"
  );

  // Change Password state
  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");

  const [error, setError] = useState<string | null>(initialNotice || null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyPreset, setBusyPreset] = useState<string | null>(null);

  useEffect(() => {
    api.getAuthProviders().then(setProviders).catch(() => {});
  }, []);

  function getProviderStatus(id: "google" | "facebook" | "github") {
    return providers.find((p) => p.provider === id);
  }

  function handleOAuthClick(id: "google" | "facebook" | "github") {
    setError(null);
    const info = getProviderStatus(id);
    if (info && !info.configured) {
      setSetupGuideProvider(info);
      return;
    }
    if (!info) {
      // Providers chưa tải xong hoặc backend vừa khởi động -> mở tab đăng nhập nhanh thay vì redirect lỗi
      setSetupGuideProvider({
        provider: id,
        displayName: id === "google" ? "Google" : id === "facebook" ? "Facebook" : "GitHub",
        configured: false,
        callbackPath: `https://dvocab-api.onrender.com/api/auth/oauth/${id}/callback`,
      });
      return;
    }
    window.location.href = api.getOAuthStartUrl(id);
  }

  function copyCallback(url: string) {
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  }

  async function submitAuth(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (tab === "register") {
      if (password.length < 6) {
        setError("Mật khẩu phải có ít nhất 6 ký tự.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Mật khẩu xác nhận không khớp.");
        return;
      }
    }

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
      setError(err instanceof Error ? err.message : "Lỗi xác thực tài khoản.");
    } finally {
      setLoading(false);
    }
  }

  async function loginPresetAccount(presetUsername: string) {
    setError(null);
    setSuccess(null);
    setLoading(true);
    setBusyPreset(presetUsername);
    try {
      const res = await api.quickLogin({ presetUsername });
      setAuthToken(res.token);
      onAuthenticated(res.user);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể đăng nhập nhanh. Vui lòng thử lại sau vài giây."
      );
    } finally {
      setLoading(false);
      setBusyPreset(null);
    }
  }

  async function submitQuickCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const trimmed = quickName.trim();
    if (trimmed.length < 2) {
      setError("Vui lòng nhập tên hiển thị từ 2 ký tự trở lên.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.quickLogin({
        displayName: trimmed,
        activeLanguageCode,
      });
      setAuthToken(res.token);
      onAuthenticated(res.user);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể tạo phiên đăng nhập nhanh. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  }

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
    if (newPass.length < 6) {
      setError("Mật khẩu mới phải có ít nhất 6 ký tự.");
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

  const passStrength =
    password.length === 0
      ? 0
      : password.length < 6
      ? 1
      : /[A-Z]/.test(password) && /[0-9]/.test(password) && password.length >= 8
      ? 3
      : 2;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl border border-[#2f323c] bg-[#1e1f24] p-6 space-y-5 shadow-2xl my-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">
              {tab === "account"
                ? "Tài khoản DVocab"
                : tab === "quick"
                ? "Đăng nhập nhanh 1 chạm"
                : tab === "login"
                ? "Đăng nhập DVocab"
                : "Tạo tài khoản miễn phí"}
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Đồng bộ chuỗi Streak, SRS, phòng thi &amp; nhóm học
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

        {/* Mode Switch Tabs */}
        {!isSignedIn ? (
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#15161a] border border-[#2a2c34]">
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                tab === "login" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <LogIn className="w-3.5 h-3.5" /> Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("quick");
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                tab === "quick" ? "bg-amber-500 text-zinc-950" : "text-amber-300/90 hover:text-amber-200"
              }`}
            >
              <Zap className="w-3.5 h-3.5" /> Nhanh 1 chạm
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("register");
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                tab === "register" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" /> Đăng ký
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#15161a] border border-[#2a2c34]">
            <div className="flex items-center gap-3 min-w-0">
              {currentUser?.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.displayName}
                  className="w-10 h-10 rounded-full object-cover border border-[#3d5b8c]"
                />
              ) : (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0"
                  style={{ backgroundColor: currentUser?.avatarColor || "#3b66f5" }}
                >
                  {currentUser?.displayName.slice(0, 1).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="font-bold text-white text-sm truncate">{currentUser?.displayName}</div>
                <div className="text-xs text-zinc-400 truncate">
                  @{currentUser?.username} · {currentUser?.email}
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-[11px] font-bold uppercase shrink-0">
              {currentUser?.authProvider}
            </span>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs leading-relaxed">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs">
            ✅ {success}
          </div>
        )}

        {/* ==================== QUICK 1-CLICK LOGIN TAB ==================== */}
        {!isSignedIn && tab === "quick" && (
          <div className="space-y-4">
            {/* Instant personal account by name */}
            <form
              onSubmit={submitQuickCreate}
              className="p-4 rounded-xl bg-[#15161a] border border-amber-500/35 space-y-3"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Sparkles className="w-4 h-4" />
                <span>Tạo tài khoản cá nhân tức thì (không cần mật khẩu)</span>
              </div>
              <input
                required
                value={quickName}
                onChange={(e) => setQuickName(e.target.value)}
                placeholder="Nhập tên của bạn (vd: Thanh Danh)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#1e1f24] border border-[#2f323c] focus:border-amber-400 text-white text-sm outline-none"
              />
              <div className="flex gap-2">
                <select
                  value={activeLanguageCode}
                  onChange={(e) => setActiveLanguageCode(e.target.value as LanguageCode)}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[#1e1f24] border border-[#2f323c] text-white text-xs"
                >
                  <option value="en">Học chính: Tiếng Anh (CEFR/IELTS)</option>
                  <option value="zh">Học chính: Tiếng Trung (HSK 1–6)</option>
                  <option value="ko">Học chính: Tiếng Hàn (TOPIK 1–6)</option>
                  <option value="de">Học chính: Tiếng Đức (Goethe A1–C2)</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {loading && !busyPreset ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Zap className="w-3.5 h-3.5" />
                  )}
                  Vào học ngay
                </button>
              </div>
            </form>

            {/* 4 Preset Accounts */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                Hoặc đăng nhập nhanh 1 chạm vào hồ sơ mẫu
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DEMO_PRESETS.map((p) => (
                  <button
                    key={p.username}
                    type="button"
                    disabled={loading}
                    onClick={() => loginPresetAccount(p.username)}
                    className="p-2.5 rounded-xl bg-[#16181f] hover:bg-[#222634] border border-[#2c2f3b] hover:border-[#4b6cb7] flex items-center gap-2.5 text-left transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{ backgroundColor: p.color }}
                    >
                      {busyPreset === p.username ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        p.name.slice(0, 1)
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                        <span>{p.name}</span>
                        <FlagIcon code={p.lang} className="w-4 h-3 rounded-[2px] shrink-0" />
                      </div>
                      <div className="text-[10px] text-zinc-400 truncate">{p.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== LOGIN / REGISTER VIEW ==================== */}
        {!isSignedIn && (tab === "login" || tab === "register") && (
          <>
            {/* Social Login Buttons (Google · Facebook · GitHub) */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleOAuthClick("google")}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-100 text-zinc-900 font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <GoogleIcon />
                <span>Tiếp tục với Google</span>
                {getProviderStatus("google")?.configured && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="Đã kết nối OAuth" />
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleOAuthClick("facebook")}
                  className="py-2.5 px-3 rounded-xl bg-[#182235] hover:bg-[#1f2e48] border border-[#2d4470] text-zinc-100 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FacebookIcon />
                  <span>Facebook</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOAuthClick("github")}
                  className="py-2.5 px-3 rounded-xl bg-[#25272e] hover:bg-[#2f323b] border border-[#3a3e49] text-zinc-100 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                </button>
              </div>
            </div>

            {/* OAuth Setup Helper (when ClientId/Secret not yet added on Render/appsettings) */}
            {setupGuideProvider && (
              <div className="p-3.5 rounded-xl bg-[#161a24] border border-[#3b5998]/50 space-y-2.5 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-bold text-[#8ab4f8]">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{setupGuideProvider.displayName} OAuth chưa gắn khóa API</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSetupGuideProvider(null)}
                    className="text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-zinc-300 leading-relaxed">
                  Để bật đăng nhập thật bằng <strong>{setupGuideProvider.displayName}</strong>, quản trị viên điền{" "}
                  <code>
                    {setupGuideProvider.provider === "facebook"
                      ? "OAuth__Facebook__AppId & AppSecret"
                      : `OAuth__${setupGuideProvider.displayName}__ClientId & ClientSecret`}
                  </code>{" "}
                  trên Render với Callback URL:
                </p>
                <div className="flex items-center gap-1.5 bg-[#101218] border border-[#2b2e3a] rounded-lg px-2.5 py-1.5">
                  <code className="text-[11px] text-emerald-300 truncate flex-1">
                    {setupGuideProvider.callbackPath}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyCallback(setupGuideProvider.callbackPath)}
                    className="p-1 rounded bg-[#252833] hover:bg-[#3b66f5] text-zinc-200 cursor-pointer"
                    title="Sao chép Callback URL"
                  >
                    {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSetupGuideProvider(null);
                    setTab("quick");
                  }}
                  className="w-full py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" /> Dùng Đăng nhập nhanh 1 chạm ngay
                </button>
              </div>
            )}

            {/* Divider */}
            <div className="flex items-center gap-3 text-[11px] text-zinc-500">
              <div className="flex-1 h-px bg-[#2c2e36]" />
              <span>hoặc bằng Email / Tài khoản</span>
              <div className="flex-1 h-px bg-[#2c2e36]" />
            </div>

            <form onSubmit={submitAuth} className="space-y-3">
              {tab === "login" ? (
                <>
                  <input
                    required
                    value={emailOrUsername}
                    onChange={(e) => setEmailOrUsername(e.target.value)}
                    placeholder="Email hoặc tên đăng nhập (vd: demo)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141519] border border-[#2e313b] focus:border-[#5b8def] text-white text-sm outline-none"
                  />
                  <div className="relative">
                    <input
                      required
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mật khẩu"
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#141519] border border-[#2e313b] focus:border-[#5b8def] text-white text-sm outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 cursor-pointer"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <input
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Tên hiển thị (vd: Minh Khôi)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141519] border border-[#2e313b] focus:border-[#5b8def] text-white text-sm outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Tên đăng nhập"
                      className="px-3.5 py-2.5 rounded-xl bg-[#141519] border border-[#2e313b] focus:border-[#5b8def] text-white text-sm outline-none"
                    />
                    <select
                      value={activeLanguageCode}
                      onChange={(e) => setActiveLanguageCode(e.target.value as LanguageCode)}
                      className="px-3 py-2.5 rounded-xl bg-[#141519] border border-[#2e313b] text-white text-xs"
                    >
                      <option value="en">Tiếng Anh</option>
                      <option value="zh">Tiếng Trung</option>
                      <option value="ko">Tiếng Hàn</option>
                      <option value="de">Tiếng Đức</option>
                    </select>
                  </div>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Địa chỉ Email"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141519] border border-[#2e313b] focus:border-[#5b8def] text-white text-sm outline-none"
                  />
                  <div className="relative">
                    <input
                      required
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mật khẩu (tối thiểu 6 ký tự)"
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#141519] border border-[#2e313b] focus:border-[#5b8def] text-white text-sm outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 cursor-pointer"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {password.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3].map((lvl) => (
                        <div
                          key={lvl}
                          className={`h-1 flex-1 rounded-full ${
                            passStrength >= lvl
                              ? passStrength === 1
                                ? "bg-rose-500"
                                : passStrength === 2
                                ? "bg-amber-400"
                                : "bg-emerald-500"
                              : "bg-[#2a2c35]"
                          }`}
                        />
                      ))}
                      <span className="text-[10px] text-zinc-400 ml-1">
                        {passStrength === 1 ? "Yếu" : passStrength === 2 ? "Khá" : "Mạnh"}
                      </span>
                    </div>
                  )}

                  <input
                    required
                    type={showPass ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Nhập lại mật khẩu"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141519] border border-[#2e313b] focus:border-[#5b8def] text-white text-sm outline-none"
                  />
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4d76ff] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading && !busyPreset && <Loader2 className="w-4 h-4 animate-spin" />}
                {loading && !busyPreset
                  ? "Đang xác thực..."
                  : tab === "login"
                  ? "Đăng nhập"
                  : "Đăng ký & Bắt đầu giữ Streak"}
              </button>

              {tab === "login" && (
                <button
                  type="button"
                  onClick={() => loginPresetAccount("demo")}
                  disabled={loading}
                  className="w-full py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                  {busyPreset === "demo" ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  {busyPreset === "demo"
                    ? "Đang đăng nhập nhanh..."
                    : "Đăng nhập nhanh 1 chạm (tài khoản trải nghiệm demo)"}
                </button>
              )}
            </form>
          </>
        )}

        {/* ==================== SIGNED-IN ACCOUNT MANAGEMENT ==================== */}
        {isSignedIn && (
          <div className="space-y-4">
            <div className="space-y-2 p-3.5 rounded-xl bg-[#15161a] border border-[#2a2c34]">
              <div className="text-xs font-bold text-zinc-300">Giao diện hiển thị (Sáng / Tối)</div>
              <ThemeToggle variant="segmented" />
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3 p-3.5 rounded-xl bg-[#15161a] border border-[#2a2c34]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-300">
                <UserIcon className="w-3.5 h-3.5 text-[#7aa2f7]" /> Thông tin hồ sơ
              </div>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Tên hiển thị"
                className="w-full px-3 py-2 rounded-lg bg-[#1e1f24] border border-[#2f323c] text-sm text-white outline-none"
              />
              <div className="flex gap-2">
                <select
                  value={activeLanguageCode}
                  onChange={(e) => setActiveLanguageCode(e.target.value as LanguageCode)}
                  className="flex-1 px-3 py-2 rounded-lg bg-[#1e1f24] border border-[#2f323c] text-xs text-white"
                >
                  <option value="en">Ngôn ngữ chính: Tiếng Anh</option>
                  <option value="zh">Ngôn ngữ chính: Tiếng Trung</option>
                  <option value="ko">Ngôn ngữ chính: Tiếng Hàn</option>
                  <option value="de">Ngôn ngữ chính: Tiếng Đức</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4d76ff] text-white text-xs font-bold cursor-pointer"
                >
                  Lưu
                </button>
              </div>
            </form>

            {(currentUser?.authProvider === "local" || currentUser?.authProvider === "quick") && (
              <form onSubmit={handleChangePassword} className="space-y-2.5 p-3.5 rounded-xl bg-[#15161a] border border-[#2a2c34]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-300">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  {currentUser.authProvider === "quick"
                    ? "Đặt mật khẩu (để đăng nhập trên thiết bị khác)"
                    : "Đổi mật khẩu"}
                </div>
                {currentUser.authProvider === "local" && (
                  <input
                    type="password"
                    required
                    value={curPass}
                    onChange={(e) => setCurPass(e.target.value)}
                    placeholder="Mật khẩu hiện tại"
                    className="w-full px-3 py-2 rounded-lg bg-[#1e1f24] border border-[#2f323c] text-xs text-white outline-none"
                  />
                )}
                <input
                  type="password"
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Mật khẩu mới (tối thiểu 6 ký tự)"
                  className="w-full px-3 py-2 rounded-lg bg-[#1e1f24] border border-[#2f323c] text-xs text-white outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 rounded-lg bg-[#272a34] hover:bg-[#323644] text-zinc-200 text-xs font-semibold cursor-pointer"
                >
                  {currentUser.authProvider === "quick" ? "Lưu mật khẩu mới" : "Cập nhật mật khẩu"}
                </button>
              </form>
            )}

            <div className="flex items-center justify-between pt-1">
              <span className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> Phiên đăng nhập JWT an toàn
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/35 border border-rose-500/40 text-rose-300 text-xs font-bold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Đăng xuất
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
