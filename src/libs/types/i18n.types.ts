// Ko'p tillilik (i18n) uchun tiplar: qo'llab-quvvatlanadigan tillar va lug'at shakli.

export enum Locale {
  Uz = "uz",
  En = "en",
  Ko = "ko",
}

export const LOCALES: Locale[] = [Locale.Uz, Locale.En, Locale.Ko];

// Aniqlab bo'lmaganda shu til ishlatiladi.
export const DEFAULT_LOCALE: Locale = Locale.Uz;

export interface LocaleMeta {
  code: Locale;
  /** Til tanlagichdagi nomi (o'z tilida). */
  label: string;
  flag: string;
  /** Sana/raqam formatlash uchun BCP-47 kodi. */
  bcp47: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  [Locale.Uz]: { code: Locale.Uz, label: "O'zbekcha", flag: "🇺🇿", bcp47: "uz-UZ" },
  [Locale.En]: { code: Locale.En, label: "English", flag: "🇬🇧", bcp47: "en-US" },
  [Locale.Ko]: { code: Locale.Ko, label: "한국어", flag: "🇰🇷", bcp47: "ko-KR" },
};

/**
 * Barcha UI matnlarining shakli. Parametr kerak bo'lgan qatorlar funksiya
 * sifatida beriladi (masalan, son bilan).
 */
export interface Dictionary {
  nav: {
    home: string;
    chat: string;
    documents: string;
  };
  sidebar: {
    poweredBy: string;
  };
  home: {
    greeting: string;
    intro: string;
    dbError: string;
    statDocuments: string;
    statChunks: string;
    startChat: string;
    uploadDoc: string;
  };
  chat: {
    emptyTitle: string;
    emptyText: string;
    placeholder: string;
    send: string;
  };
  documents: {
    uploading: string;
    uploadTitle: string;
    uploadHint: string;
    empty: string;
    listTitle: (count: number) => string;
    chunks: (count: number) => string;
    delete: string;
    sourceSeed: string;
    sourceUpload: string;
    errorList: string;
    errorDelete: string;
    errorUpload: string;
  };
  switcher: {
    label: string;
  };
}
