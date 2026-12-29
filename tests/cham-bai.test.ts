import { describe, expect, it } from "vitest";
import { dictation, read, say, write } from "@content/types.ts";
import { compareWords, grade, normalize, shuffled } from "@/lib/grade.ts";

describe("so câu", () => {
  it.each([
    ["I'm writing to you.", "i am writing to you"],
    ["We can’t wait", "We cannot wait"],
    ["Sales rose by 10%.", "sales rose by ten percent"],
    ["The café is my favourite.", "the cafe is my favorite"],
    ["It opens at 8:30", "it opens at eight thirty"],
    ["Let's go, it's late", "let us go it is late"],
  ])("%s = %s", (a, b) => expect(normalize(a)).toBe(normalize(b)));

  it("không gộp hai câu khác nghĩa", () => {
    expect(normalize("She doesn't like it")).not.toBe(normalize("She does like it"));
  });

  it("chỉ ra đúng chữ bị thiếu hoặc sai", () => {
    const { marks } = compareWords("I'll send a driver this afternoon.", "I send a driver this afternoon");
    expect(marks.filter((m) => !m.ok).map((m) => m.text)).toEqual(["I'll"]);
  });
});

describe("chấm", () => {
  const fix = write("", "", "She go home.", ["She goes home."], "");
  it("báo khi chỉ lệch một chữ", () => {
    expect(grade(fix, { kind: "text", text: "She gone home." })).toMatchObject({ correct: false, near: true });
    expect(grade(fix, { kind: "text", text: "They are going home now" }).near).toBe(false);
    expect(grade(fix, { kind: "text", text: "   " }).correct).toBe(false);
  });

  it("chép chính tả cho lệch một chữ trong câu dài, không cho lệch nhiều", () => {
    const d = dictation(["W", "They had fewer chances to ask quick questions."], "");
    expect(grade(d, { kind: "text", text: "They had fewer chance to ask quick questions" }).correct).toBe(true);
    expect(grade(d, { kind: "text", text: "They have few chances to ask questions" }).correct).toBe(false);
  });

  it("thêm chữ lung tung thì chép chính tả không được tính đúng", () => {
    const d = dictation(["W", "Turn left at the bank."], "");
    expect(grade(d, { kind: "text", text: "turn left right up at in on the a bank street road" }).correct).toBe(false);
  });

  it("đọc to: lấy phương án nghe tốt nhất của máy", () => {
    const r = read("The soup is hot, so please be careful.", "");
    expect(grade(r, { kind: "speech", heard: ["the soap is hot", "the soup is hot so please be careful"] }).correct).toBe(true);
    expect(grade(r, { kind: "speech", heard: ["hello how are you"] }).correct).toBe(false);
  });

  it("nói theo tình huống: đủ ý thì đúng, dù khác câu mẫu", () => {
    const s = say("", "", ["Why don't we meet on Friday?"], [["why do not we", "let us"], ["friday"]], "");
    expect(grade(s, { kind: "speech", heard: ["let's get together on Friday then"] }).correct).toBe(true);
    expect(grade(s, { kind: "speech", heard: ["let's meet on Monday"] }).correct).toBe(false);
  });

  it("bỏ qua thì không chấm, chưa biết thì tính sai", () => {
    expect(grade(fix, { kind: "skip" }).correct).toBeNull();
    expect(grade(fix, { kind: "unknown" }).correct).toBe(false);
  });
});

it("xáo đáp án: ổn định theo lượt học và chia đều vị trí đúng", () => {
  expect(shuffled(4, "a/b")).toEqual(shuffled(4, "a/b"));
  const spots = [0, 0, 0, 0];
  for (let i = 0; i < 4000; i++) spots[shuffled(4, `luot-${i}/cau`).indexOf(0)]++;
  for (const n of spots) expect(n / 4000).toBeGreaterThan(0.2);
});
