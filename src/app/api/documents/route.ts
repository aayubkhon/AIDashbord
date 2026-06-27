import { NextResponse } from "next/server";
import { assertServerEnv } from "@/libs/server/env";
import { ingestFile } from "@/libs/rag/ingest";
import { deleteDocument, listDocuments } from "@/libs/server/documents.service";
import { IngestSource } from "@/libs/types/rag.types";

export const runtime = "nodejs";
export const maxDuration = 60;

const SUPPORTED_EXT = new Set(["pdf", "txt", "md"]);

/** Barcha hujjatlar ro'yxati. */
export async function GET() {
  assertServerEnv();
  const documents = await listDocuments();
  return NextResponse.json({ documents });
}

/** Fayl yuklash + ingest. */
export async function POST(req: Request) {
  assertServerEnv();

  const form = await req.formData();
  const file = form.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Fayl topilmadi." }, { status: 400 });
  }

  const ext = file.name.toLowerCase().split(".").pop() ?? "";
  if (!SUPPORTED_EXT.has(ext)) {
    return NextResponse.json(
      { error: "Faqat PDF, TXT yoki MD fayllar qo'llab-quvvatlanadi." },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const result = await ingestFile({
    filename: file.name,
    buffer,
    source: IngestSource.Upload,
  });

  return NextResponse.json({ result }, { status: 201 });
}

/** Hujjatni o'chirish: /api/documents?id=123 */
export async function DELETE(req: Request) {
  assertServerEnv();

  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Noto'g'ri id." }, { status: 400 });
  }

  await deleteDocument(id);
  return NextResponse.json({ ok: true });
}
