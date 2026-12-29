import { createHash } from "node:crypto";
import type { Item, Line } from "../../content/types.ts";

/** Tên tệp là mã băm nên không làm lộ lời thoại. */
export const audioId = (lines: Line[]) => createHash("sha1").update(JSON.stringify(lines)).digest("hex").slice(0, 16);

export const audioUrl = (lines: Line[]) => `/audio/${audioId(lines)}.mp3`;

/** Đoạn âm thanh riêng của một câu: lời chép chính tả, câu mẫu để nói theo, hoặc hội thoại đi kèm. */
export function itemLines(item: Item): Line[] | undefined {
  if (item.kind === "dictation") return [item.say];
  if (item.kind === "read") return [[item.voice ?? "W", item.text]];
  if (item.kind === "say") return [["W", item.answers[0]]];
  return item.audio;
}
