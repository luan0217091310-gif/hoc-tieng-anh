import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { lessons } from "@content/index.ts";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import type { Item } from "@content/types.ts";
import { hearOrder } from "@/lib/audio-id.ts";
import { lessonItemIds, run } from "@/lib/db.ts";
import { saveGoal, type AnswerInput, type ClientItem } from "@/lib/study.ts";

/** Cơ sở dữ liệu thật trong thư mục tạm, mỗi tệp kiểm thử một cái. */
export const useTempDb = () => { process.env.DATABASE_URL = pathToFileURL(path.join(mkdtempSync(path.join(tmpdir(), "hoc-")), "thu.db")).href; };

let n = 0;
export async function newUser(toeic: number | null = 650) {
  const user = `u${++n}`;
  await run("INSERT INTO users (id, username, name, password, created_at) VALUES (?, ?, 'Thử', 'x', 0)", [user, user]);
  await saveGoal(user, "toeic", toeic, []);
  return user;
}

const bank = new Map([...lessons, ...grammarLessons].flatMap((l) => {
  const ids = lessonItemIds(l.id, l.items);
  return l.items.map((item, i): [string, Item] => [ids[i], item]);
}));
export const itemOf = (key: string) => bank.get(key)!;

/** Câu trả lời đúng cho câu đang hiện, như trình duyệt sẽ gửi. */
export function correct(shown: ClientItem): AnswerInput["answer"] {
  const item = itemOf(shown.key);
  switch (item.kind) {
    case "choice": return { type: "choice", index: shown.options!.indexOf(item.options[0]) };
    case "hear": return { type: "choice", index: hearOrder(item).indexOf(0) };
    case "write": return { type: "text", text: item.answers[0] };
    case "order": return { type: "order", order: item.chunks.map((c) => shown.chunks!.indexOf(c)) };
    case "dictation": return { type: "text", text: item.say[1] };
    case "read": return { type: "speech", heard: [item.text] };
    case "say": return { type: "speech", heard: [item.answers[0]] };
    case "speak": return { type: "speech", heard: [item.model] };
    case "compose": return { type: "text", text: item.model };
    case "talk": return { type: "done" };
  }
}
