import { FileText } from "lucide-react";
import type { ChatSource } from "@/libs/types/chat.types";
import styles from "@/scss/chat.module.scss";

/** Javob ostida ishlatilgan hujjat manbalarini chip ko'rinishida chiqaradi. */
export function SourceChips({ sources }: { sources: ChatSource[] }) {
  if (sources.length === 0) return null;

  return (
    <div className={styles.sources}>
      {sources.map((source) => (
        <span key={source.documentId} className={styles.sourceChip}>
          <FileText size={12} />
          {source.title}
        </span>
      ))}
    </div>
  );
}
