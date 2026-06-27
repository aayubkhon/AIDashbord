"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "@/libs/i18n/I18nProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import styles from "@/scss/topbar.module.scss";

export function Topbar() {
  const pathname = usePathname();
  const { t } = useI18n();

  // Route bo'yicha sarlavha — sidebar bilan bir xil tartibda.
  const title = pathname.startsWith("/chat")
    ? t.nav.chat
    : pathname.startsWith("/documents")
      ? t.nav.documents
      : t.nav.home;

  return (
    <header className={styles.topbar}>
      <span className={styles.title}>{title}</span>
      <div className={styles.right}>
        <LanguageSwitcher />
        <span className={styles.badge}>
          <span className={styles.dot} />
          Gemini
        </span>
      </div>
    </header>
  );
}
