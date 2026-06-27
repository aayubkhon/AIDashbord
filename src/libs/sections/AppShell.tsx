import type { ReactNode } from "react";
import { Sidebar } from "@/libs/components/Sidebar";
import { Topbar } from "@/libs/components/Topbar";
import styles from "@/scss/app-shell.module.scss";

// Ilovaning umumiy karkasi: chap menyu + tepa panel + kontent.
// Barcha sahifalar shu section ichida ko'rsatiladi.
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.main}>
        <Topbar />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
