import type { UIMessage } from "ai";
import type { RetrievedChunk } from "@/libs/types/rag.types";
import type { ChatSource } from "@/libs/types/chat.types";
import { DEFAULT_LOCALE, Locale } from "@/libs/types/i18n.types";

// Javob qaysi tilda yozilishini locale belgilaydi.
const LANGUAGE_NAME: Record<Locale, string> = {
  [Locale.Uz]: "o'zbek",
  [Locale.En]: "English",
  [Locale.Ko]: "Korean (한국어)",
};

// Modelni javobni faqat kontekstdan olishga undaydigan ko'rsatma.
function baseRules(locale: Locale): string {
  return [
    "Sen AIdashbord ilovasining yordamchisisan.",
    "Javobni FAQAT quyida berilgan kontekst asosida ber.",
    "Agar javob kontekstda bo'lmasa, to'qib chiqarma — shu ma'noda ochiq ayt: \"ma'lumot topilmadi\".",
    `Javobni ${LANGUAGE_NAME[locale]} tilida yoz.`,
    "Qisqa va aniq yoz.",
  ].join(" ");
}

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
export function buildContext(
  chunks: RetrievedChunk[],
  locale: Locale = DEFAULT_LOCALE,
): {
  system: string;
  sources: ChatSource[];
} {
  const rules = baseRules(locale);

  if (chunks.length === 0) {
    return {
      system: `${rules}\n\nKontekst: (bo'sh — hech qanday mos hujjat topilmadi)`,
      sources: [],
    };
  }

  const contextText = chunks
    .map((chunk, index) => `[${index + 1}] (${chunk.title})\n${chunk.content}`)
    .join("\n\n");

  return {
    system: `${rules}\n\nKontekst:\n${contextText}`,
    sources: dedupeSources(chunks),
  };
}
