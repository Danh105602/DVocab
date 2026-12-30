"use client";

import { useEffect, useState } from "react";
import {
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  Check,
  ShieldCheck,
  Loader2,
  BookOpen,
  Keyboard,
  Film,
  Award,
  Copy,
  Info,
} from "lucide-react";
import { api, API_BASE, setAuthToken } from "@/lib/api";
import FlagIcon from "@/components/FlagIcon";
import ThemeToggle from "@/components/ThemeToggle";
import type { LanguageCode, OAuthProviderStatusDto, UserProfileDto } from "@/lib/types";

interface AuthGateScreenProps {
  initialNotice?: string | null;
  apiError?: string | null;
  onRetryConnection?: () => void;
  onAuthenticated: (user: UserProfileDto) => void;
}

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
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function AuthGateScreen({
  initialNotice,
  apiError,
  onRetryConnection,
  onAuthenticated,
}: AuthGateScreenProps) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [providers, setProviders] = useState<OAuthProviderStatusDto[]>([]);
  const [setupGuideProvider, setSetupGuideProvider] = useState<OAuthProviderStatusDto | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Login fields
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  // Register fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [activeLanguageCode, setActiveLanguageCode] = useState<LanguageCode>("en");

  const [error, setError] = useState<string | null>(initialNotice || null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getAuthProviders().then(setProviders).catch(() => {});
  }, []);

  const hasMinLen = regPassword.length >= 6;
  const hasLetter = /[A-Za-z]/.test(regPassword);
  const hasDigit = /[0-9]/.test(regPassword);
  const isRegPasswordValid = hasMinLen && hasLetter && hasDigit;

  function handleOAuthClick(id: "google" | "facebook" | "github") {
    setError(null);
    const info = providers.find((p) => p.provider === id);
    if (!info || !info.configured) {
      setSetupGuideProvider(
        info || {
          provider: id,
          displayName: id === "google" ? "Google" : id === "facebook" ? "Facebook" : "GitHub",
          configured: false,
          callbackPath: `${API_BASE}/api/auth/oauth/${id}/callback`,
        }
      );
      return;
    }
    window.location.href = api.getOAuthStartUrl(id);
  }

  function copyCallback(url: string) {
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  }

  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!emailOrUsername.trim() || !password) {
      setError("Vui lòng nhập đầy đủ tên đăng nhập/email và mật khẩu.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.login(emailOrUsername.trim(), password);
      setAuthToken(res.token);
      onAuthenticated(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (username.trim().length < 3 || !/^[a-zA-Z0-9._-]+$/.test(username.trim())) {
      setError("Tên đăng nhập phải từ 3 ký tự trở lên (chỉ gồm chữ cái, số, dấu chấm hoặc gạch dưới).");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Vui lòng nhập địa chỉ email hợp lệ.");
      return;
    }
    if (!isRegPasswordValid) {
      setError("Mật khẩu phải từ 6 ký tự trở lên và bắt buộc có cả chữ cái và chữ số (VD: dvocab123).");
      return;
    }
    if (regPassword !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }

    setLoading(true);
    try {
      const cleanUser = username.trim().toLowerCase();
      await api.register({
        username: cleanUser,
        email: email.trim().toLowerCase(),
        password: regPassword,
        displayName: displayName.trim() || username.trim(),
        activeLanguageCode,
      });

      // Strictly require logging in right after registering!
      setEmailOrUsername(cleanUser);
      setPassword("");
      setRegPassword("");
      setConfirmPassword("");
      setTab("login");
      setSuccess(
        `Đăng ký tài khoản @${cleanUser} thành công! Vui lòng nhập mật khẩu để đăng nhập và bắt đầu học.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể đăng ký tài khoản.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#141518] bg-study-grid text-zinc-100 flex flex-col">
      {/* Top Bar */}
      <header className="px-5 sm:px-10 py-4 flex items-center justify-between border-b border-[#22242b] bg-[#141518]/80 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#3b66f5] flex items-center justify-center font-extrabold text-white text-sm shadow">
            DV
          </div>
          <div>
            <div className="text-base font-extrabold text-white leading-tight">DVocab</div>
            <div className="text-[11px] text-zinc-400">Anh · Trung · Hàn · Đức</div>
          </div>
        </div>
        <ThemeToggle variant="compact" />
      </header>

      {/* Main Split Auth Gate */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Platform Showcase */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#243451]/70 border border-[#3d5b8c] text-xs font-semibold text-[#93b8fa]">
              <ShieldCheck className="w-4 h-4" />
              <span>Đăng ký &amp; Đăng nhập để mở khóa toàn bộ lộ trình học</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Chinh phục <span className="text-[#7aa2f7]">4 Ngoại Ngữ</span> chuẩn quốc tế mỗi ngày
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Hệ sinh thái học ngoại ngữ toàn diện với hơn <strong className="text-zinc-200">50.000 từ vựng không trùng lặp</strong>, Gõ câu 3 bước, Video 4 chế độ, Đọc &amp; Luyện dịch chấm điểm, 120 bài Đọc hiểu và 120 bộ đề Phòng thi quốc tế.
              </p>
            </div>

            {/* 4 Languages Strip */}
            <div className="flex flex-wrap items-center gap-2.5">
              {(
                [
                  { code: "en", label: "Tiếng Anh · IELTS / TOEIC" },
                  { code: "zh", label: "Tiếng Trung · HSK 1–9" },
                  { code: "ko", label: "Tiếng Hàn · TOPIK 1–6" },
                  { code: "de", label: "Tiếng Đức · Goethe A1–C2" },
                ] as const
              ).map((item) => (
                <div
                  key={item.code}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-xs font-semibold text-zinc-200"
                >
                  <FlagIcon code={item.code} className="w-4 h-3 rounded-[2px]" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              {[
                { icon: BookOpen, title: "50.000+ Từ vựng", sub: "37 bộ · Từ điển 20ms · SRS" },
                { icon: Keyboard, title: "Gõ câu 3 bước", sub: "Tô màu từ loại · Phím tắt" },
                { icon: Film, title: "Video 4 chế độ", sub: "Subtitles · Dictation · Shadowing" },
                { icon: Award, title: "120 Đề thi & 120 Đọc", sub: "Chuẩn IELTS · HSK · TOPIK · Goethe" },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="p-3.5 rounded-xl bg-[#1a1c22] border border-[#2a2d38] space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <Icon className="w-4 h-4 text-[#7aa2f7]" />
                      <span>{f.title}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400">{f.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Auth Form Card (STRICTLY Login & Register ONLY — No Quick Login!) */}
          <div className="lg:col-span-6">
            <div className="w-full max-w-md mx-auto rounded-2xl border border-[#2f323c] bg-[#1e1f24] p-6 sm:p-7 space-y-5 shadow-2xl">
              <div>
                <h2 className="text-xl font-bold text-white">
                  {tab === "login" ? "Đăng nhập vào DVocab" : "Đăng ký tài khoản mới"}
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  {tab === "login"
                    ? "Nhập tên đăng nhập (hoặc email) và mật khẩu để vào trang học."
                    : "Tạo tài khoản riêng (mật khẩu bắt buộc có chữ và số), sau đó đăng nhập để vào học."}
                </p>
              </div>

              {/* 2 Tabs ONLY: Đăng nhập | Đăng ký */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#14151a] border border-[#2a2c34]">
                <button
                  type="button"
                  onClick={() => {
                    setTab("login");
                    setError(null);
                  }}
                  className={`py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    tab === "login"
                      ? "bg-[#3b66f5] text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" /> Đăng nhập
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("register");
                    setError(null);
                    setSuccess(null);
                  }}
                  className={`py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    tab === "register"
                      ? "bg-[#3b66f5] text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" /> Đăng ký
                </button>
              </div>

              {apiError && (
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs flex items-center justify-between gap-2">
                  <span>Máy chủ API đang khởi động...</span>
                  {onRetryConnection && (
                    <button
                      type="button"
                      onClick={onRetryConnection}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/30 hover:bg-amber-500/50 text-white font-bold cursor-pointer shrink-0"
                    >
                      Thử lại
                    </button>
                  )}
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs leading-relaxed">
                  {error}
                </div>
              )}

              {success && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs leading-relaxed">
                  🎉 {success}
                </div>
              )}

              {/* ==================== LOGIN FORM ==================== */}
              {tab === "login" && (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">
                      Tên đăng nhập hoặc Email
                    </label>
                    <input
                      required
                      value={emailOrUsername}
                      onChange={(e) => setEmailOrUsername(e.target.value)}
                      placeholder="Nhập tên đăng nhập hoặc email..."
                      autoComplete="username"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Mật khẩu</label>
                    <div className="relative">
                      <input
                        required
                        type={showPass ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Nhập mật khẩu..."
                        autoComplete="current-password"
                        className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                      >
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-50 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow"
                  >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{loading ? "Đang đăng nhập..." : "Đăng nhập vào trang học"}</span>
                  </button>

                  <p className="text-center text-xs text-zinc-400">
                    Chưa có tài khoản?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setTab("register");
                        setError(null);
                        setSuccess(null);
                      }}
                      className="text-[#8ab4f8] hover:underline font-semibold cursor-pointer"
                    >
                      Đăng ký tài khoản ngay
                    </button>
                  </p>
                </form>
              )}

              {/* ==================== REGISTER FORM ==================== */}
              {tab === "register" && (
                <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-zinc-300">Tên đăng nhập *</label>
                      <input
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="vd: HoangVy2101"
                        className="w-full px-3 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-zinc-300">Tên hiển thị</label>
                      <input
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="vd: Hoàng Vy"
                        className="w-full px-3 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300">Email *</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ban@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300">
                      Mật khẩu * (bắt buộc có chữ và số)
                    </label>
                    <div className="relative">
                      <input
                        required
                        type={showPass ? "text" : "password"}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Tối thiểu 6 ký tự, gồm chữ và số (vd: hocvien123)"
                        className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                      >
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Live Password Requirements Checklist */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px]">
                      <span className={hasMinLen ? "text-emerald-400 font-semibold" : "text-zinc-500"}>
                        {hasMinLen ? "✓" : "○"} Tối thiểu 6 ký tự
                      </span>
                      <span className={hasLetter ? "text-emerald-400 font-semibold" : "text-zinc-500"}>
                        {hasLetter ? "✓" : "○"} Có chữ cái (a–z)
                      </span>
                      <span className={hasDigit ? "text-emerald-400 font-semibold" : "text-zinc-500"}>
                        {hasDigit ? "✓" : "○"} Có chữ số (0–9)
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300">Xác nhận mật khẩu *</label>
                    <input
                      required
                      type={showPass ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Nhập lại mật khẩu..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] focus:border-[#5b8def] text-white text-sm outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300">Ngôn ngữ muốn bắt đầu</label>
                    <select
                      value={activeLanguageCode}
                      onChange={(e) => setActiveLanguageCode(e.target.value as LanguageCode)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#14151a] border border-[#2f323c] text-white text-xs font-semibold"
                    >
                      <option value="en">🇬🇧 Tiếng Anh (CEFR · IELTS · TOEIC)</option>
                      <option value="zh">🇨🇳 Tiếng Trung (HSK 1–9)</option>
                      <option value="ko">🇰🇷 Tiếng Hàn (TOPIK 1–6)</option>
                      <option value="de">🇩🇪 Tiếng Đức (Goethe A1–C2)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-50 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow"
                  >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{loading ? "Đang tạo tài khoản..." : "Đăng ký tài khoản"}</span>
                  </button>
                </form>
              )}

              {/* OAuth Real Social Login */}
              <div className="pt-2 border-t border-[#2c2e36] space-y-2.5">
                <div className="text-center text-[11px] text-zinc-500">
                  Hoặc đăng nhập bằng tài khoản liên kết
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleOAuthClick("google")}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#14151a] hover:bg-[#262832] border border-[#2f323c] text-xs font-semibold text-zinc-200 cursor-pointer"
                  >
                    <GoogleIcon /> Google
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOAuthClick("facebook")}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#14151a] hover:bg-[#262832] border border-[#2f323c] text-xs font-semibold text-zinc-200 cursor-pointer"
                  >
                    <FacebookIcon /> Facebook
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOAuthClick("github")}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#14151a] hover:bg-[#262832] border border-[#2f323c] text-xs font-semibold text-zinc-200 cursor-pointer"
                  >
                    <GitHubIcon /> GitHub
                  </button>
                </div>

                {setupGuideProvider && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Info className="w-3.5 h-3.5 shrink-0" />
                      <span>{setupGuideProvider.displayName} OAuth chưa gắn khóa API</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <code className="flex-1 truncate px-2 py-1 rounded bg-black/40 text-[10px]">
                        {setupGuideProvider.callbackPath}
                      </code>
                      <button
                        type="button"
                        onClick={() => copyCallback(setupGuideProvider.callbackPath)}
                        className="p-1.5 rounded bg-amber-500/20 hover:bg-amber-500/35 cursor-pointer"
                      >
                        {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
