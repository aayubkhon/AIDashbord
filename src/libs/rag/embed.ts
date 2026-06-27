import { embed, embedMany } from "ai";
import { embeddingModel } from "../server/gemini";
import { EMBEDDING_DIMENSIONS } from "../server/env";

// Gemini embeddingda taskType muhim: hujjat va so'rov uchun alohida rejim
// ishlatilsa, qidiruv sifati sezilarli yaxshilanadi.
const documentOptions = {
  google: {
    outputDimensionality: EMBEDDING_DIMENSIONS,
    taskType: "RETRIEVAL_DOCUMENT",
  },
};

const queryOptions = {
  google: {
    outputDimensionality: EMBEDDING_DIMENSIONS,
    taskType: "RETRIEVAL_QUERY",
  },
};

/** Bir nechta bo'lakni bir yo'la embed qiladi (ingest uchun). */
export async function embedChunks(texts: string[]): Promise<number[][]> {
  const { embeddings } = await embedMany({
    model: embeddingModel,
    values: texts,
    providerOptions: documentOptions,
  });
  return embeddings;
}

/** Foydalanuvchi savolini embed qiladi (retrieval uchun). */
export async function embedQuery(text: string): Promise<number[]> {
  const { embedding } = await embed({
    model: embeddingModel,
    value: text,
    providerOptions: queryOptions,
  });
  return embedding;
}
