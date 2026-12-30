import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { DVocabProvider } from "@/context/DVocabContext";
import AppShell from "@/components/layout/AppShell";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dvocab.vercel.app"),
  title: "DVocab — Học 4 Ngoại Ngữ Anh · Trung · Hàn · Đức",
  description:
    "Nền tảng học tiếng Anh, Trung, Hàn, Đức với 37 bộ từ vựng (50.000+ từ không trùng lặp) chuẩn CEFR · IELTS · TOEIC · HSK 1–9 · TOPIK · Goethe phân theo chủ đề rõ ràng, 9 chế độ học, cách viết chữ Hán từng nét, SRS, Thi thử, AI Gia sư, Nhóm học và Chuỗi Streak.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "DVocab — Học 4 Ngoại Ngữ Anh · Trung · Hàn · Đức",
    description:
      "50.000+ từ vựng chuẩn 37 bộ chuyên đề & cấp độ không trùng lặp, 120 bài đọc hiểu, 120 bộ đề thi quốc tế (IELTS · HSK · TOPIK · Goethe), Gõ câu 3 bước, Video 4 chế độ, Từ điển 50k & AI Gia sư.",
    url: "https://dvocab.vercel.app",
    siteName: "DVocab",
    locale: "vi_VN",
    type: "website",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DVocab",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var m=localStorage.getItem('dvocab_theme')||'dark';var r=m==='system'?(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):(m==='light'?'light':'dark');document.documentElement.dataset.theme=r;document.documentElement.dataset.themeMode=m;document.documentElement.style.colorScheme=r;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnam.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased min-h-screen bg-[#141518] text-zinc-100 selection:bg-blue-500/30">
        <DVocabProvider>
          <AppShell>{children}</AppShell>
        </DVocabProvider>
      </body>
    </html>
  );
}
