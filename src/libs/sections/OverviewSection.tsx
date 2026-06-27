import Link from "next/link";
import { FileText, Layers, MessageSquare, Upload } from "lucide-react";
import { StatCard } from "@/libs/components/StatCard";
import styles from "@/scss/overview.module.scss";

interface OverviewSectionProps {
  stats: { documents: number; chunks: number };
  dbError: boolean;
}

/** Bosh sahifa mazmuni: salomlash, ko'rsatkichlar va tezkor harakatlar. */
export function OverviewSection({ stats, dbError }: OverviewSectionProps) {
  return (
    <div className={styles.wrap}>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Xush kelibsiz 👋</h1>
        <p className={styles.heroText}>
          AIdashbord — hujjatlaringiz asosida javob beradigan Gemini yordamchisi.
          Hujjat yuklang, so'ng chat orqali ulardagi ma'lumotni so'rang.
        </p>
      </section>

      {dbError && (
        <div className={styles.notice}>
          Bazaga ulanib bo'lmadi. <code>docker compose up -d</code> ishga
          tushiring va <code>.env.local</code> dagi <code>DATABASE_URL</code> ni
          tekshiring.
        </div>
      )}

      <div className={styles.grid}>
        <StatCard icon={FileText} value={stats.documents} label="Hujjatlar" />
        <StatCard icon={Layers} value={stats.chunks} label="Bo'laklar (chunk)" />
      </div>

      <div className={styles.actions}>
        <Link href="/chat" className={`${styles.action} ${styles.actionPrimary}`}>
          <MessageSquare size={18} />
          Chatni boshlash
        </Link>
        <Link href="/documents" className={styles.action}>
          <Upload size={18} />
          Hujjat yuklash
        </Link>
      </div>
    </div>
  );
}
