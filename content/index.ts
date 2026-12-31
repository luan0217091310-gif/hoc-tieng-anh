import { lessonsA1, placementA1 } from "./a1/index.ts";
import { doc } from "./doc.ts";
import { doc2 } from "./doc-2.ts";
import { doc3 } from "./doc-3.ts";
import { nghe } from "./nghe.ts";
import { nghe2 } from "./nghe-2.ts";
import { nghe3 } from "./nghe-3.ts";
import { noi } from "./noi.ts";
import { noi2 } from "./noi-2.ts";
import { noi3 } from "./noi-3.ts";
import { noiDongVai } from "./noi-dong-vai.ts";
import { toeic } from "./toeic/index.ts";
import { tu } from "./tu.ts";
import { tu2 } from "./tu-2.ts";
import { tu3 } from "./tu-3.ts";
import { viet } from "./viet.ts";
import { viet2 } from "./viet-2.ts";
import { viet3 } from "./viet-3.ts";
import { vstep } from "./vstep/index.ts";
import { ielts } from "./ielts/index.ts";

import { placement as initialPlacement } from "./xep-trinh-do.ts";
import { advancedPlacement } from "./c1-placement.ts";
import { advancedCases } from "./c1-cases.ts";
import { spoken } from "./c1-spoken.ts";
import { written } from "./c1-written.ts";

export const placement = [...placementA1, ...initialPlacement, ...advancedPlacement];
export const lessons = [
  ...lessonsA1,
  ...nghe, ...nghe2, ...noi, ...noi2, ...doc, ...doc2, ...viet, ...viet2, ...tu, ...tu2, ...toeic, ...vstep, ...ielts,
  ...advancedCases, ...spoken, ...written,
  ...nghe3, ...noi3, ...noiDongVai, ...doc3, ...viet3, ...tu3,
];
