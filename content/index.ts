import { doc } from "./doc.ts";
import { nghe } from "./nghe.ts";
import { noi } from "./noi.ts";
import { tu } from "./tu.ts";
import { viet } from "./viet.ts";

export { placement } from "./xep-trinh-do.ts";
export const lessons = [...nghe, ...noi, ...doc, ...viet, ...tu];
