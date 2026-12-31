import "server-only";
import { stepLesson, stepLessons, type StepLesson } from "@content/viet-tung-buoc.ts";
import type { Level } from "@content/types.ts";
import { all, one, run } from "./db.ts";
import { emptyTexts, framed, STEPS, type StepTexts } from "./ghep-cau.ts";
import { normalize } from "./grade.ts";
import { checkPoints, countWords, findMistakes, usesWord, type Note, type Review } from "./rules.ts";

/* Viết từng bước. Bước 1 tới 4 là đang viết, SUBMITTED là đã nộp và đang xem lại. */
export const SUBMITTED = STEPS + 1;

/** Phần của bài mà trình duyệt được thấy trước khi nộp: không có bài mẫu và lời giải thích. */
export type OpenLesson = Pick<StepLesson, "id" | "level" | "title" | "what" | "frames" | "link" | "add" | "min"> & { openers: string[] };
export const openLesson = ({ id, level, title, what, frames, link, topic, add, min }: StepLesson): OpenLesson => ({ id, level, title, what, frames, link, openers: topic.openers, add, min });

export type StepState = { step: number; texts: StepTexts; at: number };
export type StepResult = { review: Review; model: string; note: string };
type Row = { lesson: string; step: number; texts: string; at: number; done_at: number | null };

export async function getSteps(userId: string, lesson: StepLesson): Promise<StepState & { result?: StepResult }> {
  const row = await one<Row>("SELECT * FROM step_writing WHERE user_id = ? AND lesson = ?", [userId, lesson.id]);
  if (!row) return { step: 1, texts: emptyTexts(), at: 0 };
  const texts = JSON.parse(row.texts) as StepTexts;
  return { step: row.step, texts, at: row.at, ...(row.step === SUBMITTED && { result: resultOf(lesson, texts) }) };
}
export const resultOf = (lesson: StepLesson, texts: StepTexts): StepResult => ({ review: checkStep(lesson, STEPS, texts, true), model: lesson.model, note: lesson.note });

/** Lưu chỗ đang viết. Đoạn đã nộp ở cửa sổ khác thì không ghi đè, trả về null. */
export async function saveSteps(userId: string, lesson: string, step: number, texts: StepTexts, submit = false): Promise<number | null> {
  const at = Date.now();
  const changed = await run(`INSERT INTO step_writing (user_id, lesson, step, texts, at, done_at) VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, lesson) DO UPDATE SET step = excluded.step, texts = excluded.texts, at = excluded.at, done_at = COALESCE(excluded.done_at, step_writing.done_at)
    ${submit ? "" : `WHERE step_writing.step < ${SUBMITTED}`}`, [userId, lesson, submit ? SUBMITTED : step, JSON.stringify(texts), at, submit ? at : null]);
  return changed ? at : null;
}
/** Mở lại đoạn đã nộp để sửa tiếp, chữ giữ nguyên. */
export async function reopenSteps(userId: string, lesson: string): Promise<number> {
  const at = Date.now();
  await run(`UPDATE step_writing SET step = ${STEPS}, at = ? WHERE user_id = ? AND lesson = ? AND step = ${SUBMITTED}`, [at, userId, lesson]);
  return at;
}

export type StepStatus = { /** Đang dở ở bước nào. */ step: number | null; doneAt: number | null; at: number };
export const getStepStatus = async (userId: string): Promise<Map<string, StepStatus>> =>
  new Map((await all<Row>("SELECT * FROM step_writing WHERE user_id = ?", [userId])).map((r) => [r.lesson, { step: r.step === SUBMITTED ? null : r.step, doneAt: r.done_at, at: r.at }]));

/** Bài nên viết tiếp: bài đang dở gần nhất, rồi tới bài đầu tiên chưa viết ở mức đang học. Luôn nói vì sao. */
export function nextLesson(status: Map<string, StepStatus>, level: Level | null): { lesson: StepLesson; why: string } | null {
  const open = stepLessons.filter((l) => status.get(l.id)?.step).sort((a, b) => status.get(b.id)!.at - status.get(a.id)!.at)[0];
  if (open) return { lesson: open, why: `Bạn đang viết dở ở bước ${status.get(open.id)!.step}.` };
  const left = stepLessons.filter((l) => !status.has(l.id));
  const own = level && left.find((l) => l.level === level);
  if (own) return { lesson: own, why: `Bài ${own.level} đầu tiên bạn chưa viết, hợp với phần Viết của bạn lúc này.` };
  return left[0] ? { lesson: left[0], why: level ? "Bài gần nhất bạn chưa viết." : "Phần Viết chưa đo, nên bắt đầu từ bài dễ nhất." } : null;
}

/* ---------- Dò từng bước ---------- */
const sentences = (text: string) => text.split(/[.!?]+(?=\s|$)/).filter((s) => /\w/.test(s)).length;
const SUBJECT = "(?=(?:i|we|he|she|it|they|you|my|there|the|this)\\b)";
/** Dấu câu quanh từ nối. Chỉ bắt các chỗ gần như chắc chắn: phẩy trước but, so, while chỉ xét khi bài đang tập chữ đó. */
function linkNotes(text: string, words: string[]): Note[] {
  const notes: Note[] = [];
  const see = (pattern: RegExp, hint: string, fix: (...m: string[]) => string) => { for (const m of text.matchAll(pattern)) notes.push({ quote: m[0].trim(), hint, fix: fix(...m) }); };
  see(new RegExp(`, (however|nevertheless)\\b,?(?= ${SUBJECT})`, "gi"), "Trước chữ này cần dấu mạnh hơn dấu phẩy: dấu chấm phẩy hoặc dấu chấm.", (_, w) => `; ${w.toLowerCase()},`);
  see(/[;.] (however|nevertheless)\b(?!,)/gi, "Sau chữ này còn thiếu một dấu.", (m) => `${m},`);
  const comma = words.filter((w) => ["but", "so", "while", "whereas"].includes(w));
  if (comma.length) see(new RegExp(`[a-z] (${comma.join("|")}) ${SUBJECT}`, "gi"), "Hai vế đều có chủ ngữ riêng thì trước từ nối đặt dấu gì?", (m, w) => `${m[0]}, ${w}`);
  see(/(?:^|[.!?] )((?:although|even though|when)\b[^,.!?]*)(?=[.!?]|$)/gi, "Câu mở đầu bằng từ nối thì giữa hai vế có một dấu phẩy.", () => "");
  see(/\bunless\b[^.,;!?]*?\b(\w+n't|not)\b/gi, "“Unless” đã có nghĩa “nếu không”, nên phần sau không thêm phủ định.", () => "");
  return notes.map(({ fix, ...n }) => (fix ? { ...n, fix } : n));
}

/** Dò một bước. Trước khi nộp chỉ có gợi ý; `submitted` mới kèm cách sửa. */
export function checkStep(lesson: StepLesson, step: number, texts: StepTexts, submitted = false): Review {
  const show = (notes: Note[]) => notes.slice(0, 8).map(({ fix, ...n }) => (submitted && fix ? { ...n, fix } : n));
  const text = step === 1 ? framed(lesson, texts.gaps).join(" ") : step === 2 ? texts.join : step === 3 ? texts.topic : texts.para;
  const words = countWords(text), points: Review["points"] = [];
  if (text.includes("___")) points.push({ text: "Điền hết chỗ trống ___", ok: false });
  if (step === 1) {
    if (texts.gaps.some((g) => !g.trim())) points.push({ text: "Điền đủ ba câu", ok: false });
    return { by: "quy-tac", words, points, notes: show(framed(lesson, texts.gaps).flatMap((line, i) => (texts.gaps[i].trim() ? findMistakes(line) : []))) };
  }
  if (step === 2) points.push(
    { text: lesson.link.words.length > 1 ? `Nối bằng ${lesson.link.words.map((w) => `“${w}”`).join(" hoặc ")}` : `Nối bằng “${lesson.link.words[0]}”`, ok: lesson.link.words.some((w) => usesWord(text, w)) },
    { text: "Hai câu đã thành một", ok: sentences(text) === 1 },
  );
  if (step === 3) points.push(...checkPoints([lesson.topic.about], text), ...(words < 4 ? [{ text: "Câu đủ ý, từ 4 chữ trở lên", ok: false }] : []));
  if (step === STEPS) points.push(
    { text: "Có thêm câu của riêng bạn", ok: normalize(text) !== normalize(texts.paraSeed) && sentences(text) > sentences(texts.paraSeed) },
    { text: `Viết từ ${lesson.min} chữ, bạn đang có ${words}`, ok: words >= lesson.min },
  );
  const link = step === 2 || step === STEPS ? linkNotes(text, lesson.link.words) : [];
  return { by: "quy-tac", words, points, notes: show([...link, ...findMistakes(text).filter((n) => !link.some((l) => l.quote.includes(n.quote) || n.quote.includes(l.quote)))]) };
}

export const findStepLesson = stepLesson;
