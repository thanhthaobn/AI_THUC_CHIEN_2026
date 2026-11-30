import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Thực Chiến Team — Giới thiệu Team (PM, BA, FE, BE)",
  description:
    "Website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết từng thành viên (PM, BA, FE, BE).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
