// RAG quvuriga (ingest + retrieval) tegishli umumiy tiplar.

/** Hujjat qayerdan kelganini bildiradi. */
export enum IngestSource {
  /** data/ papkadan skript orqali yuklangan boshlang'ich hujjat. */
  Seed = "seed",
  /** UI orqali foydalanuvchi yuklagan hujjat. */
  Upload = "upload",
}

/** Bitta hujjatni ingest qilish natijasi. */
export interface IngestResult {
  documentId: number;
  title: string;
  chunkCount: number;
}

/** pgvector qidiruvidan qaytgan bo'lak — javob konteksti shulardan tuziladi. */
export interface RetrievedChunk {
  documentId: number;
  title: string;
  content: string;
  /** Cosine masofa: kichik bo'lsa — savolga yaqinroq. */
  distance: number;
}
