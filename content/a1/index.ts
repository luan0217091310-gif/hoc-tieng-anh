import type { Lesson } from "../types.ts";
import { docA1 } from "./doc.ts";
import { ngheA1 } from "./nghe.ts";
import { noiA1 } from "./noi.ts";
import { tuA1 } from "./tu.ts";
import { vietA1 } from "./viet.ts";

export { placementA1 } from "./xep.ts";
/** Bốn mươi bài cho người mới bắt đầu: tám chặng, mỗi chặng năm kỹ năng. */
export const lessonsA1: Lesson[] = [...tuA1, ...ngheA1, ...docA1, ...noiA1, ...vietA1];
