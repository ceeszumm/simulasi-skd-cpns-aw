import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Simulasi SKD CPNS — Tes CPNS Online dengan Kunci Jawaban & Pembahasan",
  description:
    "Website latihan tes CPNS: 50 soal SKD (TIU, TWK, TBM) mode simulasi ujian dan latihan, lengkap dengan skor, kunci jawaban, pembahasan, dan analisis per kategori.",
  keywords: ["tes CPNS", "simulasi SKD", "latihan CPNS", "TIU", "TWK", "TBM", "kunci jawaban CPNS"],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
