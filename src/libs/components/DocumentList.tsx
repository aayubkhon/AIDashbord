"use client";

import { FileText, Trash2, Loader2 } from "lucide-react";
import { IngestSource } from "@/libs/types/rag.types";
import type { DocumentDto } from "@/libs/types/document.types";
import { LOCALE_META } from "@/libs/types/i18n.types";
import { useI18n } from "@/libs/i18n/I18nProvider";
import styles from "@/scss/documents.module.scss";

interface DocumentListProps {
  documents: DocumentDto[];
  deletingId: number | null;
  onDelete: (id: number) => void;
}

export function DocumentList({ documents, deletingId, onDelete }: DocumentListProps) {
  const { t, locale } = useI18n();

  const sourceLabel: Record<IngestSource, string> = {
    [IngestSource.Seed]: t.documents.sourceSeed,
    [IngestSource.Upload]: t.documents.sourceUpload,
  };

  const formatDate = (iso: string): string =>
    new Date(iso).toLocaleDateString(LOCALE_META[locale].bcp47, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  if (documents.length === 0) {
    return <p className={styles.muted}>{t.documents.empty}</p>;
  }

  return (
    <div className={styles.list}>
      <span className={styles.sectionTitle}>{t.documents.listTitle(documents.length)}</span>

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
                <span className={styles.badge}>{sourceLabel[doc.source]}</span>
                <span>{t.documents.chunks(doc.chunkCount)}</span>
                <span>·</span>
                <span>{formatDate(doc.createdAt)}</span>
              </div>
            </div>

            <button
              className={styles.delete}
              onClick={() => onDelete(doc.id)}
              disabled={isDeleting}
              aria-label={t.documents.delete}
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
