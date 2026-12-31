import { de1Doc } from "./de-1-doc.ts";
import { de1Nghe } from "./de-1-nghe.ts";
import { de2Doc } from "./de-2-doc.ts";
import { de2Nghe } from "./de-2-nghe.ts";
import { de3Doc } from "./de-3-doc.ts";
import { de3Nghe } from "./de-3-nghe.ts";
import { de4Doc } from "./de-4-doc.ts";
import { de4Nghe } from "./de-4-nghe.ts";
import { de5Doc } from "./de-5-doc.ts";
import { de5Nghe } from "./de-5-nghe.ts";
import { de6Doc } from "./de-6-doc.ts";
import { de6Nghe } from "./de-6-nghe.ts";
import { deNgan } from "./de-ngan.ts";
import { toeicLuyen } from "./luyen.ts";
import { noi1, viet1 } from "./noi-viet.ts";
import { noi2De, viet2De } from "./noi-viet-2.ts";

export const toeic = [...toeicLuyen, ...deNgan, ...de1Nghe, ...de1Doc, ...de2Nghe, ...de2Doc, ...de3Nghe, ...de3Doc, ...de4Nghe, ...de4Doc, ...de5Nghe, ...de5Doc, ...de6Nghe, ...de6Doc, ...noi1, ...viet1, ...noi2De, ...viet2De];
