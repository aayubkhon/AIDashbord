import type { Dictionary } from "@/libs/types/i18n.types";

export const en: Dictionary = {
  nav: {
    home: "Home",
    chat: "Chat",
    documents: "Documents",
  },
  sidebar: {
    poweredBy: "Powered by Gemini",
  },
  home: {
    greeting: "Welcome 👋",
    intro:
      "AIdashbord — a Gemini assistant that answers based on your documents. Upload a document, then ask about it in chat.",
    dbError:
      "Couldn't connect to the database. Run «docker compose up -d» and check DATABASE_URL in .env.local.",
    statDocuments: "Documents",
    statChunks: "Chunks",
    startChat: "Start chat",
    uploadDoc: "Upload document",
  },
  chat: {
    emptyTitle: "Start a conversation",
    emptyText:
      "Ask questions based on your uploaded documents. For example: «What technologies does this project use?»",
    placeholder: "Ask about your documents...",
    send: "Send",
  },
  documents: {
    uploading: "Uploading and embedding...",
    uploadTitle: "Upload a document",
    uploadHint: "Drop a file here or click — PDF, TXT, MD",
    empty: "No documents yet. Upload your first one.",
    listTitle: (count) => `Documents (${count})`,
    chunks: (count) => `${count} chunks`,
    delete: "Delete",
    sourceSeed: "Seed",
    sourceUpload: "Uploaded",
    errorList: "Failed to load the list.",
    errorDelete: "Failed to delete.",
    errorUpload: "Upload failed.",
  },
  switcher: {
    label: "Language",
  },
};
