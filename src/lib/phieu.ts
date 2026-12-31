import type { Item, Lesson, Line, Passage } from "@content/types.ts";
import { hearOrder } from "./audio-id.ts";
import { mixed } from "./grade.ts";

/** Một câu trên phiếu in. `lines` là số dòng kẻ để viết. */
export type SheetItem = { n: number; lead?: string; passages: Passage[]; image?: string; ask?: string; sentence?: string; options?: string[]; lines?: number };
export type SheetAnswer = { n: number; answer: string; explain: string; /** Lời người dạy đọc to, vì trên giấy không có tiếng. */ read?: Line[] };
export type Sheet = { items: SheetItem[]; answers: SheetAnswer[]; /** Bài nghe chung cho cả phiếu. */ read?: Line[] };

const WRITING_LINES = 7;
/** Bài nối ý có thể có hơn bốn lựa chọn, nên chữ cái đi quá D. */
export const letter = (i: number) => String.fromCharCode(65 + i);

/** Xếp bài học thành phiếu giấy: đề không lộ đáp án, đáp án và lời đọc nằm riêng. Cùng một bài thì lần nào in cũng ra đúng thứ tự đó. */
export function sheetOf(lesson: Lesson): Sheet {
  let lead: string | undefined, passage = JSON.stringify(lesson.passage ? [lesson.passage] : []);
  const items: SheetItem[] = [], answers: SheetAnswer[] = [];
  lesson.items.forEach((item, i) => {
    const n = i + 1;
    const own = [...(item.passage ? [item.passage] : []), ...(item.more ?? [])], key = JSON.stringify(own);
    // Bài đọc và lời dặn dùng chung cho nhiều câu liền nhau thì chỉ in một lần.
    const shared = { n, passages: own.length && key !== passage ? own : [], ...(item.lead && item.lead !== lead ? { lead: item.lead } : {}), ...(item.image ? { image: item.image } : {}) };
    if (own.length) passage = key;
    lead = item.lead ?? lead;
    const { ask, answer, read, ...rest } = one(item, `${lesson.id}|${i}`);
    items.push({ ...shared, ...(ask ? { ask } : {}), ...rest });
    const heard = read ?? (item.audio && item.kind !== "hear" ? item.audio : undefined);
    answers.push({ n, answer, explain: item.explain, ...(heard ? { read: heard } : {}) });
  });
  return { items, answers, ...(lesson.audio?.length ? { read: lesson.audio } : {}) };
}

type One = { ask?: string; sentence?: string; options?: string[]; lines?: number; answer: string; read?: Line[] };

function one(item: Item, seed: string): One {
  switch (item.kind) {
    case "choice": {
      const options = item.bank ?? mixed(item.options.length, seed).map((o) => item.options[o]);
      return { ask: item.ask, sentence: item.sentence, options, answer: `${letter(options.indexOf(item.options[0]))}. ${item.options[0]}` };
    }
    case "hear": {
      const order = hearOrder(item);
      return {
        ask: item.image ? "Nghe rồi khoanh câu tả đúng bức ảnh." : "Nghe rồi khoanh câu đáp lại hợp nhất.", options: order.map(() => ""),
        answer: `${letter(order.indexOf(0))}. ${item.options[0]}`, read: [...(item.prompt ? [item.prompt] : []), ...order.map((o, i): Line => [item.voice, `${letter(i)}. ${item.options[o]}`])],
      };
    }
    case "write": return { ask: item.ask, sentence: item.given, lines: 1, answer: item.answers.join(" / ") };
    case "dictation": return { ask: "Nghe rồi chép lại cả câu.", lines: 1, answer: item.say[1], read: [item.say] };
    case "order": return { ask: item.ask, sentence: mixed(item.chunks.length, seed).map((c) => item.chunks[c]).join("  /  "), lines: 1, answer: [item.chunks.join(" "), ...(item.alt ?? [])].join(" / ") };
    case "read": return { ask: "Đọc to câu này cho bạn bên cạnh nghe.", sentence: item.text, answer: "Đọc đúng theo câu mẫu." };
    case "say": return { ask: item.ask, lines: 1, answer: item.answers.join(" / ") };
    case "speak": return { ask: item.ask, sentence: item.cue, lines: 3, answer: item.model };
    case "compose": return { ask: `${item.ask}${item.words ? ` Dùng các từ: ${item.words.join(", ")}.` : ""}`, sentence: item.cue, lines: WRITING_LINES, answer: item.model };
    case "talk": return { ask: `Làm theo cặp. Bạn là ${item.you}, người kia là ${item.partner}. Cần nói được: ${item.goals.join("; ")}.`, answer: item.turns.map((t) => `${t.say} → ${t.sample}`).join(" ") };
  }
}
