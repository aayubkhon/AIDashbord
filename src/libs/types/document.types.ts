import type { IngestSource } from "./rag.types";

/** UI ga uzatiladigan hujjat ko'rinishi (chunklar soni bilan). */
export interface DocumentDto {
  id: number;
  title: string;
  source: IngestSource;
  chunkCount: number;
  createdAt: string;
}
