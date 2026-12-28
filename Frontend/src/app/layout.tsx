import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  title: "DVocab — Học 4 Ngoại Ngữ Anh · Trung · Hàn · Đức",
  description:
    "Nền tảng học tiếng Anh, Trung, Hàn, Đức với 24 bộ từ vựng đủ 6 mức hạng, 9 chế độ học, cách viết chữ Hán từng nét, SRS, Thi thử, Nhóm học và Chuỗi Streak.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnam.variable}>
      <body className="antialiased min-h-screen bg-[#141518] text-zinc-100 selection:bg-blue-500/30">
        {children}
      </body>
    </html>
  );
}
