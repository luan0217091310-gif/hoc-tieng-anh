import { z } from "zod";
import { FORMS, LEVELS, PARTS, SKILLS, TOPICS, type Item, type Lesson } from "../../content/types.ts";
import { grade } from "./grade.ts";

/* Khuôn dữ liệu của bài học, dùng cho trang quản lý và cho bài do AI soạn nháp. */

const text = z.string("Còn ô chưa điền.").trim().min(1, "Còn ô chưa điền.").max(4000, "Có ô dài quá 4000 ký tự.");
const voice = z.enum(["W", "M", "BW", "BM"]);
const line = z.tuple([voice, text]);
const point = z.object({
  text,
  any: z.array(text).min(1, "Mỗi ý cần ít nhất một chữ nhận biết.")
    .describe("English words or phrases that each prove the point was made. Leave out words that are too general, such as so, but, my"),
});

export const passageSchema = z.object({
  form: z.enum(FORMS), title: z.string().trim().max(200).optional(), meta: z.array(z.tuple([text, text])).optional(),
  body: z.array(text).min(1, "Bài đọc còn trống."), table: z.array(z.array(z.string())).optional(),
});

const base = {
  id: z.string().trim().min(1).max(120).regex(/^[a-z0-9-]+$/).optional(),
  point: text, explain: text, audio: z.array(line).min(1).optional(), passage: passageSchema.optional(),
  more: z.array(passageSchema).optional(), image: z.string().regex(/^[a-z0-9-]+$/).optional(), lead: text.optional(),
};

export const itemSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("choice"), ...base, ask: text.optional(), sentence: text.optional(), options: z.array(text), bank: z.array(text).min(2).max(12).optional() })
    // `when`: báo thiếu đáp án ngay cả khi ô khác cũng đang trống.
    .refine(({ options = [], bank }) => bank ? bank.length === options.length && options.every((o) => bank.includes(o)) : options.length === 4, { path: ["options"], error: "Cần đủ bốn đáp án.", when: () => true }),
  z.object({ kind: z.literal("hear"), ...base, prompt: line.optional(), voice, options: z.array(text).min(3, "Cần ba hoặc bốn câu trả lời.").max(4) }),
  z.object({ kind: z.literal("write"), ...base, ask: text, given: text, answers: z.array(text).min(1, "Cần ít nhất một đáp án.") }),
  z.object({ kind: z.literal("dictation"), ...base, say: line }),
  z.object({ kind: z.literal("order"), ...base, ask: text, chunks: z.array(text).min(3, "Cần ít nhất ba cụm từ.").max(12), alt: z.array(text).optional() }),
  z.object({ kind: z.literal("read"), ...base, text, voice: voice.optional() }),
  z.object({ kind: z.literal("say"), ...base, ask: text, answers: z.array(text).min(1), must: z.array(z.array(text).min(1)).min(1, "Cần ít nhất một nhóm chữ bắt buộc.") }),
  z.object({ kind: z.literal("speak"), ...base, ask: text, cue: text.optional(), prep: z.number().int().min(0).max(120), seconds: z.number().int().min(5).max(180), points: z.array(point), model: text }),
  z.object({ kind: z.literal("compose"), ...base, ask: text, cue: text.optional(), words: z.array(text).optional(), min: z.number().int().min(1).max(500), points: z.array(point), model: text }),
  z.object({
    kind: z.literal("talk"), ...base, scene: text, you: text, partner: text, voice, goals: z.array(text).min(1), bye: text,
    turns: z.array(z.object({ say: text, hint: text, any: z.array(text).min(1), sample: text })).min(1, "Cần ít nhất một lượt nói."),
  }),
]);

export const lessonSchema = z.object({
  skill: z.enum(SKILLS), level: z.enum(LEVELS), topic: z.enum(TOPICS), title: text, hook: z.string().trim().max(200),
  tip: z.object({ text: z.string().trim().max(1000), examples: z.array(z.tuple([text, text])) }),
  audio: z.array(line).optional(), passage: passageSchema.optional(), part: z.enum(PARTS).optional(),
  items: z.array(itemSchema).min(1, "Bài cần ít nhất một câu hỏi.").max(60),
});
export type LessonInput = z.infer<typeof lessonSchema>;

/** Lỗi mà khuôn không bắt được: đáp án trùng nhau, đáp án tự chấm ra sai, câu nghe không có gì để nghe. */
export function checkLesson(lesson: Pick<Lesson, "items" | "audio" | "passage" | "skill" | "hook"> & { part?: Lesson["part"] }): string[] {
  const problems: string[] = [];
  if (!lesson.part && lesson.hook.split("___").length !== 2) problems.push("Câu trên bảng cần đúng một chỗ trống, viết bằng ba dấu gạch dưới: ___");
  lesson.items.forEach((item, i) => {
    const say = (m: string) => problems.push(`Câu ${i + 1}: ${m}`);
    if ("options" in item && new Set(item.options.map((o) => o.trim().toLowerCase())).size !== item.options.length) say("có hai đáp án giống nhau.");
    if (item.kind === "choice") {
      if (!item.ask && !item.sentence) say("chưa có câu hỏi.");
      if (lesson.skill === "nghe" && !item.audio && !lesson.audio) say("chưa có đoạn nghe.");
      if (lesson.skill === "doc" && !item.passage && !lesson.passage && !item.sentence) say("chưa có bài đọc.");
    }
    if (item.kind === "say" && !grade(item as Item, { kind: "speech", heard: [item.answers[0]] }).correct) say("câu mẫu không chứa đủ các chữ bắt buộc, nên người học nói đúng mẫu vẫn bị tính sai.");
  });
  return problems;
}
