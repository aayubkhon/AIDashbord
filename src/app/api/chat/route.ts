import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { chatModel } from "@/libs/server/gemini";
import { assertServerEnv } from "@/libs/server/env";
import { retrieveContext } from "@/libs/rag/retrieve";
import { buildContext, extractLatestUserText } from "@/libs/server/chat.service";
import type { ChatMessageMetadata } from "@/libs/types/chat.types";
import { DEFAULT_LOCALE, type Locale } from "@/libs/types/i18n.types";

// pg va Gemini SDK Node runtime talab qiladi (edge emas).
export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: Request) {
  assertServerEnv();

  const { messages, locale }: { messages: UIMessage[]; locale?: Locale } =
    await req.json();

  // RAG: oxirgi savolga mos bo'laklarni topib, kontekst quramiz.
  const query = extractLatestUserText(messages);
  const chunks = query ? await retrieveContext(query) : [];
  const { system, sources } = buildContext(chunks, locale ?? DEFAULT_LOCALE);

  const result = streamText({
    model: chatModel,
    system,
    messages: await convertToModelMessages(messages),
  });

  // Manbalarni javob yakunida metadata sifatida klientga uzatamiz.
  return result.toUIMessageStreamResponse({
    messageMetadata: ({ part }): ChatMessageMetadata | undefined => {
      if (part.type === "finish") return { sources };
      return undefined;
    },
  });
}
