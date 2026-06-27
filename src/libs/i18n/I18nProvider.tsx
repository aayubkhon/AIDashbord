"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/libs/types/i18n.types";
import { getDictionary } from "./get-dictionary";

interface I18nValue {
  locale: Locale;
  t: Dictionary;
}

const I18nContext = createContext<I18nValue | null>(null);

/**
 * Lug'at funksiyalarni o'z ichiga olgani uchun server->client prop sifatida
 * uzatilmaydi. Shuning uchun provider faqat locale'ni oladi va lug'atni
 * klient tomonida tuzadi.
 */
export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const value = useMemo<I18nValue>(
    () => ({ locale, t: getDictionary(locale) }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n faqat I18nProvider ichida ishlatiladi.");
  return ctx;
}
