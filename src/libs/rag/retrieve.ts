import { sql } from "drizzle-orm";
import { db } from "../db";
import { embedQuery } from "./embed";
import type { RetrievedChunk } from "../types/rag.types";

const DEFAULT_TOP_K = 5;

/**
 * Savolga eng yaqin bo'laklarni pgvector cosine masofasi (`<=>`) bo'yicha topadi.
 * Drizzle distance helperi bu versiyada yo'q, shuning uchun xom SQL ishlatamiz.
 */
export async function retrieveContext(
  query: string,
  topK: number = DEFAULT_TOP_K,
): Promise<RetrievedChunk[]> {
  const embedding = await embedQuery(query);
  // pgvector literal ko'rinishi: "[0.1,0.2,...]"
  const literal = `[${embedding.join(",")}]`;

  const result = await db.execute(sql`
    SELECT
      c.document_id AS "documentId",
      d.title       AS "title",
      c.content     AS "content",
      c.embedding <=> ${literal}::vector AS "distance"
    FROM chunks c
    JOIN documents d ON d.id = c.document_id
    ORDER BY "distance" ASC
    LIMIT ${topK}
  `);

  return result.rows as unknown as RetrievedChunk[];
}
