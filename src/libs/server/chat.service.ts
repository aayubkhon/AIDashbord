import type { UIMessage } from "ai";
import type { RetrievedChunk } from "@/libs/types/rag.types";
import type { ChatSource } from "@/libs/types/chat.types";

// Modelni javobni faqat kontekstdan olishga undaydigan ko'rsatma.
const BASE_RULES = [
  "Sen AIdashbord ilovasining yordamchisisan.",
  "Javobni FAQAT quyida berilgan kontekst asosida ber.",
  "Agar javob kontekstda bo'lmasa, to'qib chiqarma — ochiq ayt: \"Berilgan hujjatlarda bu haqida ma'lumot topilmadi.\"",
  "Foydalanuvchi qaysi tilda yozsa, o'sha tilda javob ber.",
  "Qisqa va aniq yoz.",
].join(" ");

/** Oxirgi foydalanuvchi xabaridagi matnni ajratib oladi (retrieval so'rovi uchun). */
export function extractLatestUserText(messages: UIMessage[]): string {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) return "";

  return lastUser.parts
    .filter((part) => part.type === "text")
    .map((part) => (part as { text: string }).text)
    .join(" ")
    .trim();
}

/** Bir xil hujjatni takrorlamay, manbalar ro'yxatini tuzadi. */
function dedupeSources(chunks: RetrievedChunk[]): ChatSource[] {
  const seen = new Map<number, ChatSource>();
  for (const chunk of chunks) {
    if (!seen.has(chunk.documentId)) {
      seen.set(chunk.documentId, {
        documentId: chunk.documentId,
        title: chunk.title,
      });
    }
  }
  return [...seen.values()];
}

/** Topilgan bo'laklardan system prompt va manbalar ro'yxatini quradi. */
export function buildContext(chunks: RetrievedChunk[]): {
  system: string;
  sources: ChatSource[];
} {
  if (chunks.length === 0) {
    return {
      system: `${BASE_RULES}\n\nKontekst: (bo'sh — hech qanday mos hujjat topilmadi)`,
      sources: [],
    };
  }

  const contextText = chunks
    .map((chunk, index) => `[${index + 1}] (${chunk.title})\n${chunk.content}`)
    .join("\n\n");

  return {
    system: `${BASE_RULES}\n\nKontekst:\n${contextText}`,
    sources: dedupeSources(chunks),
  };
}
