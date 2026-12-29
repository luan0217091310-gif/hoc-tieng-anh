import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { lessons, placement } from "@content/index.ts";
import { LEVELS, SKILLS, type Item } from "@content/types.ts";
import { audioId, itemLines } from "@/lib/audio-id.ts";
import { grade, normalize } from "@/lib/grade.ts";

const items: [string, Item][] = [
  ...lessons.flatMap((l) => l.items.map((item, i): [string, Item] => [`${l.id}-${i + 1}`, item])),
  ...placement.map((item, i): [string, Item] => [`xếp trình độ ${item.skill} ${item.level} #${i}`, item]),
];

describe("bài học", () => {
  it("có đủ ba bài cho mỗi kỹ năng ở mỗi trình độ, mã không trùng", () => {
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
    for (const skill of SKILLS) for (const level of LEVELS)
      expect(lessons.filter((l) => l.skill === skill && l.level === level).length, `${skill} ${level}`).toBeGreaterThanOrEqual(3);
  });

  it("câu trên bảng có đúng một chỗ trống", () => {
    for (const l of lessons) expect(l.hook.split("___").length, l.id).toBe(2);
  });

  it("bài nghe có hội thoại, bài đọc có bài đọc", () => {
    for (const l of lessons) {
      if (l.skill === "nghe") expect(l.audio, l.id).toBeDefined();
      if (l.skill === "doc") expect(l.passage, l.id).toBeDefined();
    }
  });

  it("phần xếp trình độ có số câu bằng nhau ở ba mức", () => {
    for (const skill of SKILLS) {
      const sizes = LEVELS.map((level) => placement.filter((p) => p.skill === skill && p.level === level).length);
      expect(new Set(sizes).size, `${skill}: ${sizes}`).toBe(1);
    }
  });
});

describe.each(items)("%s", (_, item) => {
  it("có giải thích và chấm đúng đáp án của chính nó", () => {
    expect(item.explain.length).toBeGreaterThan(15);
    expect(item.point).toBeTruthy();
    switch (item.kind) {
      case "choice":
        expect(new Set(item.options).size).toBe(4);
        expect(item.ask ?? item.sentence).toBeTruthy();
        break;
      case "write":
        for (const text of item.answers) expect(grade(item, { kind: "text", text }).correct, text).toBe(true);
        // Chép lại nguyên đề thì không được tính là đúng.
        expect(grade(item, { kind: "text", text: item.given }).correct).toBe(false);
        break;
      case "order":
        for (const text of [item.chunks.join(" "), ...(item.alt ?? [])]) expect(grade(item, { kind: "text", text }).correct, text).toBe(true);
        for (const alt of item.alt ?? []) expect(normalize(alt).split(" ").sort(), "cách xếp khác phải dùng đúng các chữ đã cho").toEqual(normalize(item.chunks.join(" ")).split(" ").sort());
        break;
      case "dictation": expect(grade(item, { kind: "text", text: item.say[1].toLowerCase() }).correct).toBe(true); break;
      case "read": expect(grade(item, { kind: "speech", heard: [item.text] }).correct).toBe(true); break;
      case "say":
        for (const heard of item.answers) expect(grade(item, { kind: "speech", heard: [heard] }).correct, heard).toBe(true);
        break;
    }
  });
});

it("mọi đoạn nghe đều có tệp âm thanh (thiếu thì chạy npm run am-thanh)", () => {
  const missing = [...lessons.map((l) => l.audio), ...items.map(([, i]) => itemLines(i))]
    .filter((lines) => lines && !existsSync(`public/audio/${audioId(lines)}.mp3`));
  expect(missing).toEqual([]);
});
