import { cookies, headers } from "next/headers";
import { DEFAULT_LOCALE, Locale, LOCALES } from "@/libs/types/i18n.types";
import { LOCALE_COOKIE } from "./locale-cookie";

/** Accept-Language sarlavhasidan eng mos tilni tanlaydi. */
function matchAcceptLanguage(header: string): Locale {
  const langs = header
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase());

  for (const lang of langs) {
    if (lang.startsWith("ko")) return Locale.Ko;
    if (lang.startsWith("en")) return Locale.En;
    if (lang.startsWith("uz")) return Locale.Uz;
  }
  return DEFAULT_LOCALE;
}

/**
 * Joriy tilni aniqlaydi: avval cookie (foydalanuvchi tanlovi), bo'lmasa
 * brauzer/qurilma tili (location) bo'yicha Accept-Language.
 */
export async function detectLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const fromCookie = cookieStore.get(LOCALE_COOKIE)?.value as Locale | undefined;
  if (fromCookie && LOCALES.includes(fromCookie)) return fromCookie;

  const headerStore = await headers();
  return matchAcceptLanguage(headerStore.get("accept-language") ?? "");
}
