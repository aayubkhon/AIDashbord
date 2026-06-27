// Chat oqimiga tegishli tiplar. Javob bilan birga qaysi hujjatlardan
// foydalanilgani (manbalar) klientga metadata orqali yetkaziladi.

/** Javobda ishlatilgan manba (deduplikatsiya qilingan hujjat). */
export interface ChatSource {
  documentId: number;
  title: string;
}

/** Assistant xabariga biriktiriladigan metadata. */
export interface ChatMessageMetadata {
  sources?: ChatSource[];
}
