import "server-only";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import { lessons } from "@content/index.ts";
import type { Item } from "@content/types.ts";
import { whyNot } from "@content/vi-sao/index.ts";
import { lessonItemIds } from "./db.ts";
import type { Given } from "./grade.ts";

/** Lý do viết cho đúng các lựa chọn này. Nhớ lại để câu đã sửa ở trang quản lý không đi kèm lời giải thích cũ. */
const written = new Map<string, readonly string[]>();
for (const { id, items } of [...lessons, ...grammarLessons]) {
  const ids = lessonItemIds(id, items);
  items.forEach((item, i) => { if (whyNot[ids[i]] && "options" in item) written.set(ids[i], item.options); });
}

/** Lý do của từng lựa chọn, đúng thứ tự trong `item.options`; đáp án đúng và lựa chọn chưa có lời giải là null. */
export function reasons(id: string, item: Item): (string | null)[] | null {
  const source = written.get(id);
  if (!source || !("options" in item)) return null;
  const list = item.options.map((text, i) => { const at = source.indexOf(text); return i && at > 0 ? whyNot[id][at - 1] : null; });
  return list.some(Boolean) ? list : null;
}

export type WrongPick = { text: string; why: string };

/** Lựa chọn sai mà người học đã bấm, kèm lý do. */
export function wrongPick(id: string, item: Item, given: Given): WrongPick | undefined {
  if (given.kind !== "choice" || !("options" in item)) return undefined;
  const why = reasons(id, item)?.[given.index];
  return why ? { text: item.options[given.index], why } : undefined;
}
