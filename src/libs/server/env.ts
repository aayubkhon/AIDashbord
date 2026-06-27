/**
 * Markazlashgan muhit (env) o'zgaruvchilari.
 *
 * MUHIM: bu yerda import paytida XATO TASHLAMAYMIZ — aks holda `next build` va
 * `drizzle-kit` (kalit hali bo'sh bo'lganda) ishlamay qoladi. Tekshiruvni
 * so'rov vaqtida `assertServerEnv()` orqali bajaramiz.
 */

export const env = {
  GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? "",
  DATABASE_URL: process.env.DATABASE_URL ?? "",
  GEMINI_CHAT_MODEL: process.env.GEMINI_CHAT_MODEL ?? "gemini-2.5-flash",
  GEMINI_EMBEDDING_MODEL:
    process.env.GEMINI_EMBEDDING_MODEL ?? "gemini-embedding-001",
};

/** Server tomonida (API route, ingest) majburiy o'zgaruvchilarni tekshiradi. */
export function assertServerEnv(): void {
  const missing: string[] = [];
  if (!env.GEMINI_API_KEY) missing.push("GEMINI_API_KEY");
  if (!env.DATABASE_URL) missing.push("DATABASE_URL");
  if (missing.length > 0) {
    throw new Error(
      `Muhit o'zgaruvchilari yo'q: ${missing.join(", ")}. ` +
        `.env.local faylini to'ldiring (.env.example ga qarang).`,
    );
  }
}

/**
 * Embedding vektor o'lchami. gemini-embedding-001 default 3072 qaytaradi,
 * lekin pgvector HNSW indeksi <= 2000 o'lchamni qo'llaydi, shuning uchun 1536 ga qisqartiramiz.
 * Bu qiymat DB ustuni (vector(1536)) bilan mos bo'lishi SHART.
 */
export const EMBEDDING_DIMENSIONS = 1536;
