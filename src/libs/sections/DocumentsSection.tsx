"use client";

import { useCallback, useEffect, useState } from "react";
import { UploadDropzone } from "@/libs/components/UploadDropzone";
import { DocumentList } from "@/libs/components/DocumentList";
import type { DocumentDto } from "@/libs/types/document.types";
import { useI18n } from "@/libs/i18n/I18nProvider";
import styles from "@/scss/documents.module.scss";

export function DocumentsSection() {
  const { t } = useI18n();
  const [documents, setDocuments] = useState<DocumentDto[]>([]);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  // Ro'yxatni serverdan qayta o'qiydi (yuklash/o'chirishdan keyin chaqiriladi).
  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/documents");
      if (!res.ok) throw new Error(t.documents.errorList);
      const data = await res.json();
      setDocuments(data.documents);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.documents.errorList);
    }
  }, [t]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    setError("");
    try {
      const res = await fetch(`/api/documents?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(t.documents.errorDelete);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.documents.errorDelete);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className={styles.wrap}>
      <UploadDropzone onUploaded={refresh} onError={setError} />

      {error && <div className={styles.error}>{error}</div>}

      <DocumentList
        documents={documents}
        deletingId={deletingId}
        onDelete={handleDelete}
      />
    </div>
  );
}
