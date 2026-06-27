# AIdashbord

Next.js asosidagi zamonaviy AI boshqaruv paneli: **Google Gemini** orqali chat va
**RAG** (Retrieval-Augmented Generation) yordamida o'z hujjatlaringiz asosida javob.

Frontend va backend bitta Next.js (App Router) loyihasida. Embeddinglar
**Postgres + pgvector** da saqlanadi.

## Texnologiyalar

- **Next.js 16** (App Router) — frontend + backend (route handlers)
- **Vercel AI SDK** + `@ai-sdk/google` — Gemini chat (streaming) va embedding
- **Postgres + pgvector** — vektor bazasi
- **Drizzle ORM** — sxema va migratsiyalar
- **SCSS modullari** — barcha stillar

## Talablar

- Node.js 20.9+
- Docker (lokal Postgres uchun) yoki tayyor Postgres + pgvector
- Google AI Studio API kaliti: https://aistudio.google.com/apikey

## O'rnatish

```bash
# 1. Bog'liqliklar
npm install

# 2. Muhit o'zgaruvchilari
cp .env.example .env.local
# .env.local ichida GEMINI_API_KEY ni to'ldiring

# 3. Postgres + pgvector ni ko'tarish
docker compose up -d

# 4. Migratsiya (jadvallar + pgvector)
npm run db:migrate

# 5. (ixtiyoriy) data/ papkadagi hujjatlarni ingest qilish
npm run ingest

# 6. Ishga tushirish
npm run dev
```

So'ng brauzerda http://localhost:3000 ni oching.

## Foydalanish

- **Hujjatlar** sahifasi — PDF / TXT / MD yuklang. Fayl bo'laklarga ajratiladi,
  embed qilinadi va bazaga yoziladi.
- **Chat** sahifasi — savol bering. Tizim savolga mos bo'laklarni topib, Gemini'ga
  kontekst sifatida beradi; javob ostida ishlatilgan manbalar ko'rsatiladi.

## Skriptlar

| Buyruq | Vazifa |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run db:generate` | Sxemadan migratsiya yaratish |
| `npm run db:migrate` | Migratsiyani qo'llash |
| `npm run ingest` | `data/` papkani ingest qilish |

## Eslatmalar

- Embedding o'lchami **1536** (pgvector HNSW indeksi 2000 dan katta o'lchamni
  qo'llamaydi). O'zgartirilsa, qayta ingest qilish kerak.
- Loyiha qoidalari `AGENTS.md` da.
