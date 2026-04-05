import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "권중우 | CEO of Convengers",
  description: "컨벤져스 대표 권중우의 공식 프로필, AI 실전 비즈니스 및 솔루션을 확인하세요.",
  openGraph: {
    title: "권중우 | CEO of Convengers",
    description: "컨벤져스 대표 권중우의 공식 프로필, AI 실전 비즈니스 및 솔루션을 확인하세요.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
