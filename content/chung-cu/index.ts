import { proofDe3 } from "./de-3.ts";
import { proofDe4 } from "./de-4.ts";
import { proofDe5 } from "./de-5.ts";
import { proofDe6 } from "./de-6.ts";
import { proofDe7 } from "./de-7.ts";
import { proofDe8 } from "./de-8.ts";
import { proofDe9 } from "./de-9.ts";
import { proofDe10 } from "./de-10.ts";
import { proofDe11 } from "./de-11.ts";
import { proofDe12 } from "./de-12.ts";
import { ielts } from "./ielts.ts";
import { toeicDoc } from "./toeic-doc.ts";
import { toeicNghe } from "./toeic-nghe.ts";
import type { Proofs } from "./types.ts";
import { vstep } from "./vstep.ts";

/** Câu chứng cứ và bẫy của mọi câu thi Nghe, Đọc. Chỉ máy chủ đọc; trình duyệt nhận sau khi nộp bài. */
export const proofs: Proofs = { ...toeicNghe, ...toeicDoc, ...proofDe3, ...proofDe4, ...proofDe5, ...proofDe6, ...proofDe7, ...proofDe8, ...proofDe9, ...proofDe10, ...proofDe11, ...proofDe12, ...vstep, ...ielts };
