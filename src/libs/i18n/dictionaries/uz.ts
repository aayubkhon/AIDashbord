import type { Dictionary } from "@/libs/types/i18n.types";

export const uz: Dictionary = {
  nav: {
    home: "Bosh sahifa",
    chat: "Chat",
    documents: "Hujjatlar",
  },
  sidebar: {
    poweredBy: "Gemini bilan ishlaydi",
  },
  home: {
    greeting: "Xush kelibsiz 👋",
    intro:
      "AIdashbord — hujjatlaringiz asosida javob beradigan Gemini yordamchisi. Hujjat yuklang, so'ng chat orqali ulardagi ma'lumotni so'rang.",
    dbError:
      "Bazaga ulanib bo'lmadi. «docker compose up -d» ishga tushiring va .env.local dagi DATABASE_URL ni tekshiring.",
    statDocuments: "Hujjatlar",
    statChunks: "Bo'laklar (chunk)",
    startChat: "Chatni boshlash",
    uploadDoc: "Hujjat yuklash",
  },
  chat: {
    emptyTitle: "Suhbatni boshlang",
    emptyText:
      "Yuklangan hujjatlaringiz asosida savol bering. Masalan: «Bu loyiha qanday texnologiyalardan foydalanadi?»",
    placeholder: "Hujjatlaringiz haqida so'rang...",
    send: "Yuborish",
  },
  documents: {
    uploading: "Yuklanmoqda va embed qilinmoqda...",
    uploadTitle: "Hujjat yuklang",
    uploadHint: "Faylni shu yerga tashlang yoki bosing — PDF, TXT, MD",
    empty: "Hozircha hujjat yo'q. Birinchisini yuklang.",
    listTitle: (count) => `Hujjatlar (${count})`,
    chunks: (count) => `${count} ta bo'lak`,
    delete: "O'chirish",
    sourceSeed: "Boshlang'ich",
    sourceUpload: "Yuklangan",
    errorList: "Ro'yxatni olishda xatolik.",
    errorDelete: "O'chirishda xatolik.",
    errorUpload: "Yuklashda xatolik yuz berdi.",
  },
  switcher: {
    label: "Til",
  },
};
