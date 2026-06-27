import type { UIMessage } from "ai";
import { Bot, User } from "lucide-react";
import { SourceChips } from "./SourceChips";
import type { ChatMessageMetadata } from "@/libs/types/chat.types";
import styles from "@/scss/chat.module.scss";

/** Xabar parts'laridan faqat matnni yig'adi. */
function getText(message: UIMessage): string {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => (part as { text: string }).text)
    .join("");
}

export function ChatMessageItem({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";
  const text = getText(message);
  const sources = (message.metadata as ChatMessageMetadata | undefined)?.sources ?? [];

  return (
    <div className={`${styles.row} ${isUser ? styles.rowUser : ""}`}>
      <span
        className={`${styles.avatar} ${isUser ? styles.avatarUser : styles.avatarBot}`}
      >
        {isUser ? <User size={17} /> : <Bot size={17} />}
      </span>

      <div>
        <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : ""}`}>
          {text}
        </div>
        {!isUser && <SourceChips sources={sources} />}
      </div>
    </div>
  );
}
