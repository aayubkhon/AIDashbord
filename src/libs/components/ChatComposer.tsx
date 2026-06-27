"use client";

import { type FormEvent, type KeyboardEvent } from "react";
import { SendHorizontal } from "lucide-react";
import { useI18n } from "@/libs/i18n/I18nProvider";
import styles from "@/scss/chat.module.scss";

interface ChatComposerProps {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

/** Xabar kiritish maydoni. Enter — yuborish, Shift+Enter — yangi qator. */
export function ChatComposer({
  value,
  disabled,
  onChange,
  onSubmit,
}: ChatComposerProps) {
  const { t } = useI18n();

  const submit = () => {
    if (!disabled && value.trim()) onSubmit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submit();
  };

  return (
    <form className={styles.composer} onSubmit={handleSubmit}>
      <textarea
        className={styles.input}
        rows={1}
        value={value}
        placeholder={t.chat.placeholder}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        type="submit"
        className={styles.send}
        disabled={disabled || !value.trim()}
        aria-label={t.chat.send}
      >
        <SendHorizontal size={18} />
      </button>
    </form>
  );
}
