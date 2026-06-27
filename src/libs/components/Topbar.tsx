"use client";

import { usePathname } from "next/navigation";
import styles from "@/scss/topbar.module.scss";

// Route bo'yicha sarlavha — sidebar bilan bir xil tartibda.
const TITLES: Record<string, string> = {
  "/": "Bosh sahifa",
  "/chat": "Chat",
  "/documents": "Hujjatlar",
};

function resolveTitle(pathname: string): string {
  if (pathname.startsWith("/chat")) return TITLES["/chat"];
  if (pathname.startsWith("/documents")) return TITLES["/documents"];
  return TITLES["/"];
}

export function Topbar() {
  const pathname = usePathname();

  return (
    <header className={styles.topbar}>
      <span className={styles.title}>{resolveTitle(pathname)}</span>
      <span className={styles.badge}>
        <span className={styles.dot} />
        Gemini
      </span>
    </header>
  );
}
