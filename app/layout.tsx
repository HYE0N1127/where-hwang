import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import BottomNavigation from "@/components/bottom-navigation";
import Header from "@/components/header";
import ThemeSync from "@/components/theme";
import { THEME_STORAGE_KEY } from "@/constants/key";
import Footer from "@/components/footer/index";
import AuthSync from "@/components/auth/index";

export const metadata: Metadata = {
  title: {
    default: "웨얼황",
    template: "%s | 웨얼황",
  },
  description:
    "로스트아크 황금어장이 지금 어디에 떠 있는지 실시간으로 알려드려요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="antialiased" suppressHydrationWarning>
      <head>
        {/* 화면이 그려지기 전에 테마를 정해서 깜빡이지 않게 한다. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = JSON.parse(localStorage.getItem('${THEME_STORAGE_KEY}'));
                const t = saved?.state?.theme ?? 'system';
                const isDark = t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                document.documentElement.classList.toggle('dark', isDark);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <ThemeSync />
        <AuthSync />
        <Header />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4.5 py-6 md:px-7">
          {children}
        </main>
        <BottomNavigation />
        <Footer />
      </body>
    </html>
  );
}
