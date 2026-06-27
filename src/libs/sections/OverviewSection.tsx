"use client";

import Link from "next/link";
import { FileText, Layers, MessageSquare, Upload } from "lucide-react";
import { StatCard } from "@/libs/components/StatCard";
import { useI18n } from "@/libs/i18n/I18nProvider";
import styles from "@/scss/overview.module.scss";

interface OverviewSectionProps {
  stats: { documents: number; chunks: number };
  dbError: boolean;
}

/** Bosh sahifa mazmuni: salomlash, ko'rsatkichlar va tezkor harakatlar. */
export function OverviewSection({ stats, dbError }: OverviewSectionProps) {
  const { t } = useI18n();

  return (
    <div className={styles.wrap}>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>{t.home.greeting}</h1>
        <p className={styles.heroText}>{t.home.intro}</p>
      </section>

      {dbError && <div className={styles.notice}>{t.home.dbError}</div>}

      <div className={styles.grid}>
        <StatCard icon={FileText} value={stats.documents} label={t.home.statDocuments} />
        <StatCard icon={Layers} value={stats.chunks} label={t.home.statChunks} />
      </div>

      <div className={styles.actions}>
        <Link href="/chat" className={`${styles.action} ${styles.actionPrimary}`}>
          <MessageSquare size={18} />
          {t.home.startChat}
        </Link>
        <Link href="/documents" className={styles.action}>
          <Upload size={18} />
          {t.home.uploadDoc}
        </Link>
      </div>
    </div>
  );
}
