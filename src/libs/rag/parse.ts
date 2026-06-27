import { extractText, getDocumentProxy } from "unpdf";

/**
 * Faylni xom matnga aylantiradi. PDF uchun unpdf, qolgan matnli formatlar
 * (txt, md) uchun to'g'ridan-to'g'ri UTF-8 o'qiymiz.
 */
export async function parseFile(
  filename: string,
  buffer: Buffer,
): Promise<string> {
  const ext = filename.toLowerCase().split(".").pop();

  if (ext === "pdf") {
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    // mergePages — barcha sahifani bitta matnga birlashtiradi
    const { text } = await extractText(pdf, { mergePages: true });
    return text;
  }

  return buffer.toString("utf-8");
}
