import type { WhyNot } from "./types.ts";
import { whyC1 } from "./c1.ts";
import { whyDe3 } from "./de-3.ts";
import { whyDe4 } from "./de-4.ts";
import { whyDe5 } from "./de-5.ts";
import { whyDe6 } from "./de-6.ts";
import { whyDe7 } from "./de-7.ts";
import { whyDe8 } from "./de-8.ts";
import { whyDe9 } from "./de-9.ts";
import { whyDe10 } from "./de-10.ts";
import { whyDe11 } from "./de-11.ts";
import { whyDe12 } from "./de-12.ts";
import { whyDoc } from "./doc.ts";
import { whyNghe } from "./nghe.ts";
import { whyNguPhap } from "./ngu-phap.ts";
import { whyToeicDe } from "./toeic-de.ts";
import { whyToeicLuyen } from "./toeic-luyen.ts";
import { whyTu } from "./tu.ts";

/** Vì sao từng lựa chọn sai lại sai. Chỉ máy chủ đọc; trình duyệt nhận sau khi người học đã trả lời. */
export const whyNot: WhyNot = { ...whyNguPhap, ...whyTu, ...whyNghe, ...whyDoc, ...whyC1, ...whyToeicLuyen, ...whyToeicDe, ...whyDe3, ...whyDe4, ...whyDe5, ...whyDe6, ...whyDe7, ...whyDe8, ...whyDe9, ...whyDe10, ...whyDe11, ...whyDe12 };
