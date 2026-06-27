import { db } from "../db";
import { chunks, documents } from "../db/schema";
import { chunkText } from "./chunk";
import { embedChunks } from "./embed";
import { parseFile } from "./parse";
import { IngestSource, type IngestResult } from "../types/rag.types";

interface IngestTextInput {
  title: string;
  content: string;
  source: IngestSource;
}

/**
 * Tayyor matnni ingest qiladi: bo'laklarga ajratadi → embed qiladi →
 * documents + chunks jadvallariga yozadi.
 */
export async function ingestText({
  title,
  content,
  source,
}: IngestTextInput): Promise<IngestResult> {
  const pieces = chunkText(content);
  if (pieces.length === 0) {
    throw new Error(`"${title}" dan matn ajratib bo'lmadi yoki u bo'sh.`);
  }

  const embeddings = await embedChunks(pieces);

  const [doc] = await db
    .insert(documents)
    .values({ title, source })
    .returning();

  await db.insert(chunks).values(
    pieces.map((text, index) => ({
      documentId: doc.id,
      chunkIndex: index,
      content: text,
      embedding: embeddings[index],
    })),
  );

  return { documentId: doc.id, title, chunkCount: pieces.length };
}

interface IngestFileInput {
  filename: string;
  buffer: Buffer;
  source: IngestSource;
}

/** Faylni avval matnga aylantirib, so'ng ingest qiladi. */
export async function ingestFile({
  filename,
  buffer,
  source,
}: IngestFileInput): Promise<IngestResult> {
  const content = await parseFile(filename, buffer);
  return ingestText({ title: filename, content, source });
}
