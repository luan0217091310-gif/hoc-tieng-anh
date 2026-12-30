import { ieltsDoc } from "./doc.ts";
import { ieltsNghe } from "./nghe.ts";
import { ieltsVietNoi } from "./viet-noi.ts";

export const ielts = [...ieltsNghe, ...ieltsDoc, ...ieltsVietNoi];
