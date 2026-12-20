import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/components/global/I18nProvider";
import LanguageSwitcher from "@/components/global/LanguageSwitcher";
import CookieConsent from "@/components/global/CookieConsent";
import Analytics from "@/components/global/Analytics";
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
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Tools",
    template: "%s — Tools",
  },
  description:
    "Kumpulan tools browser-based yang memproses file sepenuhnya di perangkatmu — tanpa upload ke server.",
};

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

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
      <CookieConsent />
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
        {/* Google Consent Mode v2 — default 'denied' harus dieksekusi SEBELUM
            script gtag/adsbygoogle supaya consent state terbaca saat tag init.
            CookieConsent.tsx meng-update ke 'granted' saat user setuju. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];" +
              "function gtag(){dataLayer.push(arguments);}" +
              "gtag('consent','default',{" +
              "ad_storage:'denied',ad_user_data:'denied'," +
              "ad_personalization:'denied',analytics_storage:'denied'," +
              "functionality_storage:'granted',security_storage:'granted'," +
              "wait_for_update:500});",
          }}
        />
        {/* Google AdSense — hanya dimuat kalau client ID tersedia. */}
        {adsenseClient ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        ) : null}
        <Suspense fallback={null}>
          <LocalizedShell>{children}</LocalizedShell>
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
