// data/ papkadagi barcha hujjatlarni bazaga ingest qiluvchi CLI skript.
//
// Ishga tushirish:  npm run ingest
// (npm script env'ni .env.local dan --env-file orqali yuklaydi)

import { readFile, readdir } from "node:fs/promises";
import { join, extname } from "node:path";
import { ingestFile } from "../src/libs/rag/ingest";
import { assertServerEnv } from "../src/libs/server/env";
import { IngestSource } from "../src/libs/types/rag.types";

const DATA_DIR = join(process.cwd(), "data");
const SUPPORTED = new Set([".pdf", ".txt", ".md"]);

async function main() {
  assertServerEnv();

  const entries = await readdir(DATA_DIR).catch(() => {
    throw new Error(`data/ papkasi topilmadi: ${DATA_DIR}`);
  });

  const files = entries.filter((name) => SUPPORTED.has(extname(name).toLowerCase()));

  if (files.length === 0) {
    console.log("data/ papkasida ingest qilinadigan fayl yo'q (.pdf/.txt/.md).");
    return;
  }

  console.log(`${files.length} ta fayl topildi. Ingest boshlanmoqda...\n`);

  for (const name of files) {
    const buffer = await readFile(join(DATA_DIR, name));
    const { chunkCount } = await ingestFile({
      filename: name,
      buffer,
      source: IngestSource.Seed,
    });
    console.log(`  ✓ ${name} — ${chunkCount} ta bo'lak`);
  }

  console.log("\nTayyor.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\nIngest xatosi:", error instanceof Error ? error.message : error);
    process.exit(1);
  });
