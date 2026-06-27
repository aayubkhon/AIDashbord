import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/libs/sections/AppShell";
import { I18nProvider } from "@/libs/i18n/I18nProvider";
import { detectLocale } from "@/libs/i18n/detect-locale";
import "@/scss/globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AIdashbord",
  description: "AIdashbord — Gemini va RAG asosidagi AI boshqaruv paneli",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Til cookie yoki brauzer/qurilma tili (location) bo'yicha aniqlanadi.
  const locale = await detectLocale();

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <I18nProvider locale={locale}>
          <AppShell>{children}</AppShell>
        </I18nProvider>
      </body>
    </html>
  );
}
