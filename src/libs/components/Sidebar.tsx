"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MessageSquare, FileText, Sparkles } from "lucide-react";
import { useI18n } from "@/libs/i18n/I18nProvider";
import styles from "@/scss/sidebar.module.scss";

export function Sidebar() {
  const pathname = usePathname();
  const { t } = useI18n();

  // Navigatsiya elementlari bitta joyda — yangi sahifa qo'shish oson.
  const navItems = [
    { href: "/", label: t.nav.home, icon: LayoutDashboard },
    { href: "/chat", label: t.nav.chat, icon: MessageSquare },
    { href: "/documents", label: t.nav.documents, icon: FileText },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.logo}>
          <Sparkles size={18} />
        </span>
        <span>AIdashbord</span>
      </div>

      <nav className={styles.nav}>
        {navItems.map(({ href, label, icon: Icon }) => {
          // "/" faqat aniq mos kelganda, qolganlari prefiks bo'yicha faollashadi
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`${styles.link} ${isActive ? styles.active : ""}`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>{t.sidebar.poweredBy}</div>
    </aside>
  );
}
