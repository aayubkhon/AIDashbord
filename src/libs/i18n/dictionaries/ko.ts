import type { Dictionary } from "@/libs/types/i18n.types";

export const ko: Dictionary = {
  nav: {
    home: "홈",
    chat: "채팅",
    documents: "문서",
  },
  sidebar: {
    poweredBy: "Gemini 기반",
  },
  home: {
    greeting: "환영합니다 👋",
    intro:
      "AIdashbord — 문서를 기반으로 답변하는 Gemini 어시스턴트입니다. 문서를 업로드한 후 채팅으로 내용을 질문하세요.",
    dbError:
      "데이터베이스에 연결할 수 없습니다. «docker compose up -d» 를 실행하고 .env.local 의 DATABASE_URL 을 확인하세요.",
    statDocuments: "문서",
    statChunks: "청크",
    startChat: "채팅 시작",
    uploadDoc: "문서 업로드",
  },
  chat: {
    emptyTitle: "대화를 시작하세요",
    emptyText:
      "업로드한 문서를 기반으로 질문하세요. 예: «이 프로젝트는 어떤 기술을 사용하나요?»",
    placeholder: "문서에 대해 질문하세요...",
    send: "보내기",
  },
  documents: {
    uploading: "업로드 및 임베딩 중...",
    uploadTitle: "문서 업로드",
    uploadHint: "파일을 여기에 끌어다 놓거나 클릭하세요 — PDF, TXT, MD",
    empty: "아직 문서가 없습니다. 첫 번째 문서를 업로드하세요.",
    listTitle: (count) => `문서 (${count})`,
    chunks: (count) => `청크 ${count}개`,
    delete: "삭제",
    sourceSeed: "기본",
    sourceUpload: "업로드됨",
    errorList: "목록을 불러오지 못했습니다.",
    errorDelete: "삭제하지 못했습니다.",
    errorUpload: "업로드에 실패했습니다.",
  },
  switcher: {
    label: "언어",
  },
};
