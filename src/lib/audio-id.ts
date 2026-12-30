import { createHash } from "node:crypto";
import type { Hear, Item, Line } from "../../content/types.ts";
import { mixed } from "./grade.ts";

/** Tên tệp là mã băm nên không làm lộ lời thoại. */
export const audioId = (lines: Line[]) => createHash("sha1").update(JSON.stringify(lines)).digest("hex").slice(0, 16);

export const audioUrl = (lines: Line[]) => `/audio/${audioId(lines)}.mp3`;

export const LETTERS = ["A", "B", "C", "D"] as const;

/** Số chọn sẵn để câu đúng rải đều ở A, B, C, D trong từng đề. Đổi số này là phải ghi lại tiếng của mọi câu. */
const HEAR_SEED = 470;

/** Thứ tự đọc các câu trả lời. Cố định theo nội dung, vì đã ghi thành tiếng rồi thì không xáo lại được. */
export const hearOrder = (item: Hear) => mixed(item.options.length, `${HEAR_SEED}|${item.options.join("|")}`);

/** Đoạn âm thanh chính của một câu: lời chép chính tả, câu mẫu để nói theo, hoặc hội thoại đi kèm. */
export function itemLines(item: Item): Line[] | undefined {
  switch (item.kind) {
    case "dictation": return [item.say];
    case "read": return [[item.voice ?? "W", item.text]];
    case "say": return [["W", item.answers[0]]];
    case "hear": return [...(item.prompt ? [item.prompt] : []), ...hearOrder(item).map((o, i): Line => [item.voice, `${LETTERS[i]}. ${item.options[o]}`])];
    case "speak": return item.cue ? [["M", item.cue]] : undefined;
    default: return item.audio;
  }
}

/** Mọi đoạn cần có tệp âm thanh, kể cả lời nhân vật khi đóng vai và bài nói mẫu. */
export function itemClips(item: Item): Line[][] {
  const main = itemLines(item);
  const more: Line[][] = item.kind === "talk" ? [...item.turns.map((t) => t.say), item.bye].map((text): Line[] => [[item.voice, text]])
    : item.kind === "speak" ? [[["W", item.model]]] : [];
  return [...(main ? [main] : []), ...more];
}

/** Tiếng của một từ trong bộ từ vựng, và của câu ví dụ. */
export const wordLines = (word: string): Line[] => [["W", word]];
export const exampleLines = (example: string): Line[] => [["M", example.replaceAll("*", "")]];
