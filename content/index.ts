import { doc } from "./doc.ts";
import { doc2 } from "./doc-2.ts";
import { nghe } from "./nghe.ts";
import { nghe2 } from "./nghe-2.ts";
import { noi } from "./noi.ts";
import { noi2 } from "./noi-2.ts";
import { toeic } from "./toeic/index.ts";
import { tu } from "./tu.ts";
import { tu2 } from "./tu-2.ts";
import { viet } from "./viet.ts";
import { viet2 } from "./viet-2.ts";
import { vstep } from "./vstep/index.ts";

export { placement } from "./xep-trinh-do.ts";
export const lessons = [...nghe, ...nghe2, ...noi, ...noi2, ...doc, ...doc2, ...viet, ...viet2, ...tu, ...tu2, ...toeic, ...vstep];
