"use client";

import { type ChangeEvent, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { LOCALES, LOCALE_META, type Locale } from "@/libs/types/i18n.types";
import { LOCALE_COOKIE } from "@/libs/i18n/locale-cookie";
import { useI18n } from "@/libs/i18n/I18nProvider";
import styles from "@/scss/language-switcher.module.scss";

export function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const next = event.target.value as Locale;
    // Tanlovni cookie'ga yozamiz va serverni qayta render qilamiz —
    // shunda layout yangi tilni aniqlaydi.
    document.cookie = `${LOCALE_COOKIE}=${next};path=/;max-age=31536000`;
    startTransition(() => router.refresh());
  };

  return (
    <div className={styles.switcher}>
      <select
        className={styles.select}
        value={locale}
        onChange={handleChange}
        disabled={isPending}
        aria-label={t.switcher.label}
      >
        {LOCALES.map((code) => (
          <option key={code} value={code}>
            {LOCALE_META[code].flag} {LOCALE_META[code].label}
          </option>
        ))}
      </select>
      <ChevronDown size={15} className={styles.chevron} />
    </div>
  );
}
