"use client";

import { FileText, Trash2, Loader2 } from "lucide-react";
import { IngestSource } from "@/libs/types/rag.types";
import type { DocumentDto } from "@/libs/types/document.types";
import styles from "@/scss/documents.module.scss";

interface DocumentListProps {
  documents: DocumentDto[];
  deletingId: number | null;
  onDelete: (id: number) => void;
}

const SOURCE_LABEL: Record<IngestSource, string> = {
  [IngestSource.Seed]: "Boshlang'ich",
  [IngestSource.Upload]: "Yuklangan",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("uz-UZ", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function DocumentList({ documents, deletingId, onDelete }: DocumentListProps) {
  if (documents.length === 0) {
    return <p className={styles.muted}>Hozircha hujjat yo'q. Birinchisini yuklang.</p>;
  }

  return (
    <div className={styles.list}>
      <span className={styles.sectionTitle}>Hujjatlar ({documents.length})</span>

      {documents.map((doc) => {
        const isDeleting = deletingId === doc.id;
        return (
          <div key={doc.id} className={styles.item}>
            <span className={styles.itemIcon}>
              <FileText size={20} />
            </span>

            <div className={styles.itemBody}>
              <div className={styles.itemTitle}>{doc.title}</div>
              <div className={styles.itemMeta}>
                <span className={styles.badge}>{SOURCE_LABEL[doc.source]}</span>
                <span>{doc.chunkCount} ta bo'lak</span>
                <span>·</span>
                <span>{formatDate(doc.createdAt)}</span>
              </div>
            </div>

            <button
              className={styles.delete}
              onClick={() => onDelete(doc.id)}
              disabled={isDeleting}
              aria-label="O'chirish"
            >
              {isDeleting ? (
                <Loader2 size={16} className={styles.spin} />
              ) : (
                <Trash2 size={16} />
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
