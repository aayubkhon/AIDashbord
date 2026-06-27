import type { LucideIcon } from "lucide-react";
import styles from "@/scss/stat-card.module.scss";

interface StatCardProps {
  icon: LucideIcon;
  value: number | string;
  label: string;
}

/** Bosh sahifadagi bitta ko'rsatkich (hujjatlar/bo'laklar soni). */
export function StatCard({ icon: Icon, value, label }: StatCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.icon}>
        <Icon size={22} />
      </span>
      <span className={styles.body}>
        <span className={styles.value}>{value}</span>
        <span className={styles.label}>{label}</span>
      </span>
    </div>
  );
}
