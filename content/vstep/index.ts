import { vstepDoc } from "./doc.ts";
import { vstepNghe } from "./nghe.ts";
import { vstepVietNoi } from "./viet-noi.ts";

export const vstep = [...vstepNghe, ...vstepDoc, ...vstepVietNoi];
