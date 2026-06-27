"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Bot } from "lucide-react";
import { ChatMessageItem } from "@/libs/components/ChatMessageItem";
import { ChatComposer } from "@/libs/components/ChatComposer";
import styles from "@/scss/chat.module.scss";

export function ChatSection() {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Yangi xabar yoki oqim kelganda pastga avtomatik aylantiramiz.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const isBusy = status === "submitted" || status === "streaming";

  const handleSubmit = () => {
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className={styles.chat}>
      <div className={styles.messages}>
        {messages.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyTitle}>Suhbatni boshlang</div>
            Yuklangan hujjatlaringiz asosida savol bering. Masalan: “Bu loyiha
            qanday texnologiyalardan foydalanadi?”
          </div>
        )}

        {messages.map((message) => (
          <ChatMessageItem key={message.id} message={message} />
        ))}

        {/* Birinchi token kelguncha "yozmoqda" indikatori */}
        {status === "submitted" && (
          <div className={styles.row}>
            <span className={`${styles.avatar} ${styles.avatarBot}`}>
              <Bot size={17} />
            </span>
            <div className={styles.bubble}>
              <span className={styles.typing}>
                <span />
                <span />
                <span />
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <ChatComposer
        value={input}
        disabled={isBusy}
        onChange={setInput}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
