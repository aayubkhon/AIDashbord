import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { env } from "./env";

/** Gemini provider instansiyasi (chat + embedding shu yerdan olinadi). */
export const google = createGoogleGenerativeAI({
  apiKey: env.GEMINI_API_KEY,
});

/** Chat uchun til modeli. */
export const chatModel = google(env.GEMINI_CHAT_MODEL);

/** RAG embeddinglari uchun model. */
export const embeddingModel = google.textEmbedding(env.GEMINI_EMBEDDING_MODEL);
