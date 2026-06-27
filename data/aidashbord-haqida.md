# AIdashbord haqida

AIdashbord — Next.js asosida qurilgan zamonaviy AI boshqaruv paneli. U Google
Gemini modeli orqali suhbat (chat) imkonini beradi va RAG (Retrieval-Augmented
Generation) yordamida foydalanuvchining o'z hujjatlari asosida javob qaytaradi.

## Asosiy imkoniyatlar

- **Gemini chat**: streaming (real vaqtda oqib keluvchi) javoblar.
- **RAG**: yuklangan hujjatlar bo'laklarga ajratilib, embedding qilinadi va
  pgvector bazasida saqlanadi. Savol berilganda eng mos bo'laklar topilib,
  modelga kontekst sifatida beriladi.
- **Hujjat boshqaruvi**: PDF, TXT va Markdown fayllarni UI orqali yuklash yoki
  data/ papkasidan skript bilan ingest qilish.

## Texnologiyalar

- Next.js (App Router) — frontend va backend bitta loyihada.
- Vercel AI SDK + @ai-sdk/google — Gemini bilan ishlash.
- Postgres + pgvector — embeddinglar uchun vektor bazasi.
- Drizzle ORM — sxema va migratsiyalar.
- SCSS modullari — barcha stillar uchun.

## Embedding o'lchami

Loyiha gemini-embedding-001 modelidan foydalanadi va embedding o'lchami 1536 ga
qisqartirilgan, chunki pgvector HNSW indeksi 2000 dan katta o'lchamni qo'llamaydi.
