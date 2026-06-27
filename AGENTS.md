<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AIdashbord — ishlash qoidalari

Bu fayl loyihada kod yozishda amal qilinadigan majburiy konvensiyalarni belgilaydi.
Har qanday o'zgarish kiritishdan oldin shu qoidalarga rioya qilinadi.

## 1. Kod uslubi va izohlar

- Kod **senior** darajada yoziladi: aniq nomlar, erta `return`, ortiqcha
  abstraksiyasiz, ammo takrorlanmas.
- Har bir muhim blok izohlanadi. Izohlar qisqa va mazmunli — "nima" emas, ko'proq
  "nega" tushuntiriladi. Avtomatik generatsiya hidi keladigan, ortiqcha bayonchi
  izohlar yozilmaydi; izoh tabiiy, inson yozgandek bo'lsin.
- Izohlar o'zbek tilida.

## 2. Fayl hajmi va bo'linish

- Bitta fayl **1000 qatordan oshmaydi**. Kattalashsa — section va componentlarga
  bo'linadi.
- Sahifa (screen) yupqa bo'ladi: u faqat sectionlarni yig'adi, logikani ichiga
  to'plamaydi.

## 3. Papka tuzilishi

```
src/
  app/                 # Next.js route'lari = SCREEN'lar (yupqa, sectionlarni yig'adi)
  libs/                # barcha qayta ishlatiladigan kod shu yerda
    types/             # type, interface, enum'lar — har biri o'ziga tegishli faylda
    components/        # mayda, qayta ishlatiladigan UI komponentlar
    sections/          # sectional (yirik) komponentlar — screenlarni quradi
    db/                # Drizzle schema va client
    rag/               # RAG: chunk, embed, ingest, retrieve
    server/            # server yordamchilari (env tekshiruvi, provider va h.k.)
  scss/                # BARCHA stillar shu yerda
```

- **type / interface / enum** — hech qachon komponent ichida emas, `libs/types/`
  ichida tegishli faylda e'lon qilinadi (masalan `document.types.ts`).
- **section** va **component**'lar `libs/` ichida yashaydi. Screen (`app/.../page.tsx`)
  ulardan tuziladi.

## 4. Stillar

- Barcha stillar `src/scss/` papkasida, `*.module.scss` fayllarida.
- **Inline CSS umuman ishlatilmaydi** — `style={{ ... }}` ham, JSX ichida utility
  klass to'plamlari ham emas. Har bir komponent o'z `.module.scss` modulidan
  klass oladi.
- Umumiy dizayn tokenlari (rang, masofa, radius) `scss/_tokens.scss` da CSS
  o'zgaruvchilari sifatida saqlanadi va modullarda qayta ishlatiladi.

## 5. Tartib

- Yangi UI qism kerak bo'lsa: avval `libs/types` da tip, keyin `libs/components`
  yoki `libs/sections` da komponent, keyin `scss` da modul, oxirida screen'da
  yig'iladi.
