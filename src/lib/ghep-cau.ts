import type { Frame, StepLesson } from "@content/viet-tung-buoc.ts";

/** Chữ người học đã viết ở từng bước. `joinSeed`, `paraSeed` là phần trang tự chép xuống, để biết họ đã sửa gì chưa. */
export type StepTexts = { gaps: [string, string, string]; join: string; joinSeed: string; topic: string; para: string; paraSeed: string };
export const STEPS = 4;
export const emptyTexts = (): StepTexts => ({ gaps: ["", "", ""], join: "", joinSeed: "", topic: "", para: "", paraSeed: "" });

const clean = (s: string) => s.trim().replace(/\s+/g, " ");
/** Ghép chữ vừa điền vào khung. Người học gõ thừa dấu chấm cuối thì bỏ đi. */
export function fillFrame({ text }: Pick<Frame, "text">, gap: string) {
  const at = text.indexOf("___"), value = clean(gap).replace(/[.,;!?]+$/, "");
  return text.slice(0, at) + (at === 0 && value ? value[0].toUpperCase() + value.slice(1) : value) + text.slice(at + 3);
}
export const framed = (lesson: Pick<StepLesson, "frames">, gaps: StepTexts["gaps"]) => lesson.frames.map((f, i) => fillFrame(f, gaps[i]));

/** Chép câu của bước trước xuống ô của bước này, trừ khi người học đã tự sửa ô đó. */
export function seed(step: number, lesson: Pick<StepLesson, "frames">, t: StepTexts): StepTexts {
  const [a, b, c] = framed(lesson, t.gaps);
  if (step === 2) { const next = `${a} ${b}`; return !t.join.trim() || t.join === t.joinSeed ? { ...t, join: next, joinSeed: next } : t; }
  if (step === 4) { const next = [t.topic, t.join, c].map(clean).join(" "); return !t.para.trim() || t.para === t.paraSeed ? { ...t, para: next, paraSeed: next } : t; }
  return t;
}
