"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MessageSquare, FileText, Sparkles } from "lucide-react";
import styles from "@/scss/sidebar.module.scss";

// Navigatsiya elementlari bitta joyda — yangi sahifa qo'shish oson.
const NAV_ITEMS = [
  { href: "/", label: "Bosh sahifa", icon: LayoutDashboard },
  { href: "/chat", label: "Chat", icon: MessageSquare },
  { href: "/documents", label: "Hujjatlar", icon: FileText },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.logo}>
          <Sparkles size={18} />
        </span>
        <span>AIdashbord</span>
      </div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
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

      <div className={styles.footer}>Gemini bilan ishlaydi</div>
    </aside>
  );
}
