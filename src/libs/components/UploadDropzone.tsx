"use client";

import { type ChangeEvent, type DragEvent, useRef, useState } from "react";
import { CloudUpload, Loader2 } from "lucide-react";
import { useI18n } from "@/libs/i18n/I18nProvider";
import styles from "@/scss/documents.module.scss";

interface UploadDropzoneProps {
  // Yuklash tugagach, ro'yxatni yangilash uchun ota-komponentga xabar beradi.
  onUploaded: () => void;
  onError: (message: string) => void;
}

export function UploadDropzone({ onUploaded, onError }: UploadDropzoneProps) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setDragging] = useState(false);
  const [isUploading, setUploading] = useState(false);

  const upload = async (file: File) => {
    setUploading(true);
    onError("");
    try {
      const form = new FormData();
      form.append("file", file);

      const res = await fetch("/api/documents", { method: "POST", body: form });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? t.documents.errorUpload);
      }
      onUploaded();
    } catch (err) {
      onError(err instanceof Error ? err.message : t.documents.errorUpload);
    } finally {
      setUploading(false);
    }
  };

  const handleSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) upload(file);
    event.target.value = ""; // bir xil faylni qayta yuklash mumkin bo'lsin
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) upload(file);
  };

  return (
    <div
      className={`${styles.dropzone} ${isDragging ? styles.dropzoneActive : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <span className={styles.dropIcon}>
        {isUploading ? <Loader2 size={28} className={styles.spin} /> : <CloudUpload size={28} />}
      </span>
      <span className={styles.dropTitle}>
        {isUploading ? t.documents.uploading : t.documents.uploadTitle}
      </span>
      <span className={styles.hint}>{t.documents.uploadHint}</span>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt,.md"
        className={styles.hiddenInput}
        onChange={handleSelect}
      />
    </div>
  );
}
