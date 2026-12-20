import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/components/global/I18nProvider";
import LanguageSwitcher from "@/components/global/LanguageSwitcher";
import { getRequestLocale } from "@/lib/i18n/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tools",
    template: "%s — Tools",
  },
  description:
    "Kumpulan tools browser-based yang memproses file sepenuhnya di perangkatmu — tanpa upload ke server.",
};

// Locale dibaca dari cookie request di server supaya HTML langsung dirender
// dalam bahasa yang benar. cookies() adalah runtime API — wajib di dalam
// Suspense (Cache Components).
async function LocalizedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  return (
    <I18nProvider initialLocale={locale}>
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 pt-6">
        <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
          Tools
        </span>
        <LanguageSwitcher />
      </header>
      <main className="mx-auto w-full max-w-3xl px-5 pb-16 pt-6">{children}</main>
    </I18nProvider>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Suspense fallback={null}>
          <LocalizedShell>{children}</LocalizedShell>
        </Suspense>
      </body>
    </html>
  );
}
