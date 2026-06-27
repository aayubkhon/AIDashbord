import { count, desc, eq } from "drizzle-orm";
import { db } from "@/libs/db";
import { chunks, documents } from "@/libs/db/schema";
import { IngestSource } from "@/libs/types/rag.types";
import type { DocumentDto } from "@/libs/types/document.types";

/** Barcha hujjatlarni bo'laklar soni bilan, yangidan eskiga qarab qaytaradi. */
export async function listDocuments(): Promise<DocumentDto[]> {
  const rows = await db
    .select({
      id: documents.id,
      title: documents.title,
      source: documents.source,
      createdAt: documents.createdAt,
      chunkCount: count(chunks.id),
    })
    .from(documents)
    .leftJoin(chunks, eq(chunks.documentId, documents.id))
    .groupBy(documents.id)
    .orderBy(desc(documents.createdAt));

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    source: row.source as IngestSource,
    chunkCount: Number(row.chunkCount),
    createdAt: row.createdAt.toISOString(),
  }));
}

/** Hujjatni o'chiradi. Bo'laklar FK cascade orqali avtomatik o'chadi. */
export async function deleteDocument(id: number): Promise<void> {
  await db.delete(documents).where(eq(documents.id, id));
}

/** Bosh sahifadagi stat kartalar uchun umumiy hisob. */
export async function getStats(): Promise<{ documents: number; chunks: number }> {
  const [docRow] = await db.select({ value: count() }).from(documents);
  const [chunkRow] = await db.select({ value: count() }).from(chunks);
  return { documents: Number(docRow.value), chunks: Number(chunkRow.value) };
}
