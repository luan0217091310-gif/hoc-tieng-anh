import "server-only";
import type { Item, Lesson, Passage } from "@content/types.ts";
import { proofs } from "@content/chung-cu/index.ts";
import { TRAP_CODE, type TrapId } from "@content/chung-cu/types.ts";
import { lessons } from "@content/index.ts";
import { itemLines } from "./audio-id.ts";
import { lessonItemIds } from "./db.ts";

export type Proof = { /** Câu trích, đúng từng chữ trong bài. */ quotes: string[]; /** Bẫy của từng lựa chọn, theo thứ tự trong `options`; đáp án đúng là null. */ traps: (TrapId | null)[] };

const parse = (line: string): Proof => {
  const cut = line.indexOf(" "), codes = cut < 0 ? line : line.slice(0, cut);
  return { quotes: cut < 0 ? [] : line.slice(cut + 1).split(" | "), traps: [null, ...[...codes].map((c) => TRAP_CODE[c as keyof typeof TRAP_CODE] ?? null)] };
};

type Written = Proof & { item: Item };
const written = new Map<string, Written>();
for (const { id, items } of lessons as Lesson[]) {
  if (!proofs[id]) continue;
  const ids = lessonItemIds(id, items);
  proofs[id].forEach((line, i) => written.set(ids[i], { ...parse(line), item: items[i] }));
}

/** Mọi đoạn chữ mà câu trích có thể nằm trong đó: lời thoại, bài đọc, tiêu đề, dòng thông tin, hàng của bảng, chính câu hỏi. */
export function places(item: Item, lesson: Pick<Lesson, "audio" | "passage"> | null): string[] {
  const lines = "audio" in item && item.audio ? item.audio : lesson?.audio ?? (item.kind === "hear" ? itemLines(item) ?? [] : []);
  const list = [item.passage ?? lesson?.passage, ...(item.more ?? [])].filter((p): p is Passage => !!p);
  return [
    ...lines.map(([, text]) => text),
    ...list.flatMap((p) => [...p.body, p.title ?? "", ...(p.meta ?? []).map((m) => m.join(": ")), ...(p.table ?? []).map((r) => r.join(" / "))]),
    ...("sentence" in item && item.sentence ? [item.sentence] : []),
  ].filter(Boolean);
}

/** Chứng cứ của một câu. Câu đã sửa ở trang quản lý thì bỏ những câu trích không còn trong bài và bẫy của lựa chọn đã đổi. */
export function proofOf(id: string, item: Item, lesson: Pick<Lesson, "audio" | "passage"> | null): Proof | null {
  const found = written.get(id);
  if (!found) return null;
  const texts = places(item, lesson), source = "options" in found.item ? found.item.options : [];
  return {
    quotes: found.quotes.filter((q) => texts.some((t) => t.includes(q))),
    traps: "options" in item ? item.options.map((o) => found.traps[source.indexOf(o)] ?? null) : [],
  };
}
