// Matnni embedding uchun qulay bo'laklarga ajratish.
//
// Belgilar soni bilan ishlaymiz (tokenga taxminan mos): bir bo'lak ~1500 belgi,
// qo'shni bo'laklar orasida ~200 belgi ustma-ustlik (overlap) qoldiriladi —
// shunda chegarada qolib ketgan ma'no yo'qolmaydi.

interface ChunkOptions {
  chunkSize?: number;
  overlap?: number;
}

const DEFAULT_CHUNK_SIZE = 1500;
const DEFAULT_OVERLAP = 200;

/** Ortiqcha bo'sh joy va satrlarni tartibga keltiradi. */
function normalize(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function chunkText(text: string, options: ChunkOptions = {}): string[] {
  const chunkSize = options.chunkSize ?? DEFAULT_CHUNK_SIZE;
  const overlap = options.overlap ?? DEFAULT_OVERLAP;

  const clean = normalize(text);
  if (!clean) return [];

  // Avval abzaslarga bo'lamiz, so'ng ularni bo'lak hajmiga yetguncha to'playmiz.
  const paragraphs = clean.split(/\n{2,}/);
  const chunks: string[] = [];
  let current = "";

  for (const paragraph of paragraphs) {
    // Bitta abzasning o'zi juda uzun bo'lsa — uni majburan kesamiz.
    if (paragraph.length > chunkSize) {
      if (current) {
        chunks.push(current);
        current = "";
      }
      for (let i = 0; i < paragraph.length; i += chunkSize - overlap) {
        chunks.push(paragraph.slice(i, i + chunkSize));
      }
      continue;
    }

    if (current.length + paragraph.length + 2 > chunkSize) {
      chunks.push(current);
      // overlap: oldingi bo'lak oxiridan biroz matnni yangisiga olib o'tamiz
      current = current.slice(-overlap) + "\n\n" + paragraph;
    } else {
      current = current ? `${current}\n\n${paragraph}` : paragraph;
    }
  }

  if (current.trim()) chunks.push(current.trim());

  return chunks;
}
