import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { lessons, placement } from "@content/index.ts";
import { LEVELS, SKILLS, type Compose, type Item } from "@content/types.ts";
import { CLIPS } from "@content/am-thanh.ts";
import { PHOTOS } from "@content/anh.ts";
import { decks } from "@content/bo-tu.ts";
import { audioId, hearOrder, itemClips } from "@/lib/audio-id.ts";
import { checkLesson, lessonSchema } from "@/lib/content-schema.ts";
import { lessonItemIds, placementItemIds } from "@/lib/db.ts";
import { grade, normalize } from "@/lib/grade.ts";
import { checkPoints, findMistakes, reviewByRules, turnDone } from "@/lib/rules.ts";
import { ipa, lookup } from "@/lib/words.ts";

/** Các đề TOEIC đủ 200 câu. */
const FULL = ["de-1", "de-2", "de-3", "de-4", "de-5", "de-6", "de-7", "de-8", "de-9", "de-10", "de-11", "de-12"];

const items: [string, Item][] = [
  ...lessons.flatMap((l) => {
    const ids = lessonItemIds(l.id, l.items);
    return l.items.map((item, i): [string, Item] => [ids[i], item]);
  }),
  ...placementItemIds(placement).map((id, i): [string, Item] => [id, placement[i]]),
];

describe("bài học", () => {
  it("có đủ ba bài cho mỗi kỹ năng ở mỗi trình độ, mã không trùng", () => {
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
    for (const skill of SKILLS) for (const level of LEVELS)
      expect(lessons.filter((l) => l.skill === skill && l.level === level).length, `${skill} ${level}`).toBeGreaterThanOrEqual(3);
  });

  it("câu trích trong lời giải thích có thật trong băng, trong bài hoặc trong câu hỏi", () => {
    const flat = (text: string) => ` ${text.toLowerCase().replaceAll("’", "'").replace(/[^a-z0-9'$]+/g, " ").trim()} `;
    // Mẫu ngữ pháp như “invite somebody to something” không phải lời trích. Part 6 trích cả chỗ đã điền nên bỏ qua.
    const pattern = /\b(somebody|something|A|B)\b|[À-ỹ]/;
    const wrong: string[] = [];
    let checked = 0;
    for (const lesson of lessons) for (const [i, item] of lesson.items.entries()) {
      if (item.kind !== "choice" || lesson.part === "p6" || !(item.audio ?? lesson.audio ?? item.passage ?? lesson.passage)) continue;
      const { explain, options, sentence } = item;
      const near = JSON.stringify([lesson.audio, lesson.passage, item, sentence?.replace("___", options[0])]).replaceAll("\\n", " ");
      const source = flat(near.replace(JSON.stringify(explain), ""));
      for (const [, quote] of explain.matchAll(/“([^”]+)”/g)) for (const part of quote.split("…")) {
        if (flat(part).trim().split(" ").length < 4 || pattern.test(part)) continue;
        checked++;
        if (!source.includes(flat(part))) wrong.push(`${lesson.id} câu ${i + 1}: “${part}”`);
      }
    }
    expect(checked).toBeGreaterThan(200);
    expect(wrong).toEqual([]);
  });

  it("câu trên bảng có đúng một chỗ trống", () => {
    for (const l of lessons) if (!l.part) expect(l.hook.split("___").length, l.id).toBe(2);
  });

  it("bài nào cũng qua được khâu kiểm của trang quản lý", () => {
    for (const { id, ...l } of lessons) {
      expect(lessonSchema.safeParse(l).error?.issues ?? [], id).toEqual([]);
      if (l.set === undefined || l.set === "luyen") expect(checkLesson(l), id).toEqual([]);
    }
  });

  it("đề thi đủ số câu ở từng phần như cấu trúc ETS công bố", () => {
    const count = (set: string) => {
      const parts: Record<string, number> = {};
      for (const l of lessons) if (l.set === set) parts[l.part!] = (parts[l.part!] ?? 0) + l.items.length;
      return parts;
    };
    for (const set of FULL) expect(count(set), set).toEqual({ p1: 6, p2: 25, p3: 39, p4: 30, p5: 30, p6: 16, p7: 54 });
    expect(count("de-ngan")).toEqual({ p1: 2, p2: 6, p3: 6, p4: 6, p5: 12, p6: 4, p7: 14 });
    for (const set of ["noi-1", "noi-2"]) expect(count(set), set).toEqual({ s1: 2, s2: 2, s3: 3, s4: 3, s5: 1 });
    for (const set of ["viet-1", "viet-2"]) expect(count(set), set).toEqual({ w1: 5, w2: 2, w3: 1 });
    expect(count("vstep-1")).toEqual({ vl1: 8, vl2: 12, vl3: 15, vr1: 10, vr2: 10, vr3: 10, vr4: 10, vw1: 1, vw2: 1, vs1: 1, vs2: 1, vs3: 1 });
    expect(count("ielts-1")).toEqual({ il1: 10, il2: 10, il3: 10, il4: 10, ir1: 13, ir2: 13, ir3: 14, iw1: 1, iw2: 1, is1: 4, is2: 1, is3: 4 });
  });

  it("đáp án đúng của câu nghe rải đều, không dồn vào một chữ", () => {
    for (const set of FULL) {
      const spots = [0, 0, 0];
      for (const l of lessons) if (l.set === set && l.part === "p2") for (const i of l.items) if (i.kind === "hear") spots[hearOrder(i).indexOf(0)]++;
      expect(Math.max(...spots) - Math.min(...spots), `${set}: ${spots.join()}`).toBeLessThanOrEqual(3);
    }
  });

  it("không có hai câu trùng nhau và mã câu theo đúng thứ tự trong từng bài", () => {
    const seen = new Map<string, string>();
    const allIds = items.map(([id]) => id);
    expect(new Set(allIds).size).toBe(allIds.length);
    const lessonIds = lessons.flatMap((l) => lessonItemIds(l.id, l.items));
    expect(lessonIds).toHaveLength(798 + 45 + 200 * (FULL.length - 1) + 176 + 91 + 208 + 40);
    expect(lessonIds).toEqual(lessons.flatMap((l) => l.items.map((_, i) => `${l.id}-${i + 1}`)));
    for (const [id, i] of items) {
      const key = JSON.stringify(i);
      expect(seen.get(key), id).toBeUndefined();
      seen.set(key, id);
    }
  });

  it("phần xếp trình độ có số câu bằng nhau ở mọi mức", () => {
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
        expect(new Set(item.options).size).toBe(item.bank?.length ?? 4);
        // Danh sách dùng chung phải chứa đúng các lựa chọn, đáp án đúng vẫn viết đầu tiên.
        if (item.bank) expect([...item.options].sort()).toEqual([...item.bank].sort());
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
      case "hear":
        expect(new Set(item.options).size).toBe(item.image ? 4 : 3);
        expect(!!item.prompt).toBe(!item.image);
        break;
      case "speak": case "compose": {
        // Bài mẫu phải đạt chính các yêu cầu của đề và không bị máy bắt lỗi oan.
        const review = reviewByRules(item, item.model);
        expect(review.points.filter((p) => !p.ok)).toEqual([]);
        expect(review.notes).toEqual([]);
        break;
      }
      case "talk":
        expect(item.goals).toHaveLength(item.turns.length);
        item.turns.forEach((t, n) => {
          expect(turnDone(item, n, t.sample), t.sample).toBe(true);
          expect(findMistakes(t.sample, true)).toEqual([]);
        });
        break;
    }
  });
});

it("máy dò lỗi: sửa đúng thì của câu và không bắt oan", () => {
  const fixes = (text: string) => findMistakes(text).map((n) => n.fix);
  expect(fixes("She go to work every day.")).toEqual(["She goes"]);
  expect(fixes("She go to the office yesterday.")).toEqual(["She went / She goes"]);
  expect(fixes("My mother cook dinner. We went out last night.")).toEqual(["My mother cooks"]);
  expect(fixes("I writing to you about the job.")).toEqual(["I am writing"]);
  expect(fixes("They working in the garden now.")).toEqual(["They are working"]);
  expect(fixes("Yesterday we buy a new table.")).toEqual(["Yesterday we bought"]);
  for (const ok of [
    "What are they doing now?", "Is he working today?", "Are you and I going?", "I saw him and she was working.", "Why aren't we going?",
    "I want to return the shirt I bought yesterday.", "Did she go home yesterday?", "I think he called two days ago.", "The rain made my mother stay home.",
    "I heard he left last week.", "He made my brother work last summer.",
  ]) expect(findMistakes(ok), ok).toEqual([]);
});

it("mẹo và câu trên bảng của bài nghe, bài đọc không nói trước đáp án", () => {
  const SMALL = new Set("a an the to of in on at for is are was were be been it he she we you i and or by with from their his her that this there will do does did not no has have had as so if".split(" "));
  const main = (s: string) => normalize(s.replace("___", " ")).split(" ").filter((w) => !SMALL.has(w));
  for (const l of lessons.filter((x) => (x.skill === "nghe" || x.skill === "doc") && (!x.set || x.set === "luyen"))) {
    const shown = [l.title, l.hook, l.tip.text, ...l.tip.examples.map((e) => e[0])];
    for (const i of l.items) {
      const answer = i.kind === "choice" ? main(i.options[0]) : i.kind === "dictation" ? main(i.say[1]) : [];
      for (const s of shown) {
        const seen = new Set(main(s));
        expect(answer.length > 0 && answer.filter((w) => seen.has(w)).length / answer.length >= 0.75, `${l.id}: “${s}” lộ “${answer.join(" ")}”`).toBe(false);
      }
    }
  }
});

it("mọi đoạn nghe đều có tệp âm thanh (thiếu thì chạy npm run am-thanh)", () => {
  const needed = [...lessons.flatMap((l) => (l.audio ? [l.audio] : [])), ...items.flatMap(([, i]) => itemClips(i))].map(audioId);
  expect(needed.filter((id) => !CLIPS.includes(id))).toEqual([]);
  expect(CLIPS.filter((id) => !existsSync(`public/audio/${id}.mp3`))).toEqual([]);
});

it("ảnh nào dùng trong bài cũng có tệp và lời tả", () => {
  for (const [id, i] of items) if (i.image) {
    expect(PHOTOS[i.image]?.[2], id).toBeTruthy();
    expect(existsSync(`public/anh/${i.image}.webp`), id).toBe(true);
  }
});

describe("từ điển", () => {
  // Đuôi địa chỉ web, email và chữ viết tắt trong bài đọc không cần nghĩa.
  const SKIP = new Set("caf s bluedoor cityread t d m p millstreetkitchen r hotelmarlow trailcameras".split(" "));
  it("tra được mọi từ tiếng Anh trong bài học", () => {
    const text = [
      ...lessons.flatMap((l) => [...(l.audio ?? []).map((x) => x[1]), ...(l.passage ? [l.passage.title ?? "", ...l.passage.body] : []), ...l.tip.examples.map((e) => e[0])]),
      ...items.flatMap(([, i]) => [...(i.passage?.body ?? []), ...(i.more ?? []).flatMap((p) => p.body), ...itemClips(i).flat().map((x) => x[1]), ...("options" in i ? i.options : [])]),
    ].join(" ");
    const missing = [...new Set(text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g))].filter((w) => !SKIP.has(w.toLowerCase()) && !lookup(w));
    expect(missing).toEqual([]);
  });
  it("đưa về đúng từ gốc", () => {
    const base = (w: string) => lookup(w)?.word;
    expect(["went", "children", "studies", "planned", "bigger", "making", "Easily"].map(base)).toEqual(["go", "child", "study", "plan", "big", "make", "easy"]);
    expect(lookup("xyzzy")).toBeNull();
  });
  it("phiên âm đặt dấu nhấn đúng chỗ", () => {
    expect([ipa("hotel"), ipa("coffee"), ipa("receipt"), ipa("xyzzy")]).toEqual(["/hoʊˈtel/", "/ˈkɑːfi/", "/rɪˈsiːt/", null]);
  });
  it("bộ từ: đủ mười từ, câu ví dụ có đúng từ cần nhớ, không trùng", () => {
    expect(decks).toHaveLength(18);
    const all = decks.flatMap((d) => d.words);
    expect(new Set(all.map((w) => w.word)).size).toBe(180);
    for (const w of all) {
      expect(w.example.match(/\*/g)?.length, w.word).toSatisfy((n: number) => n > 0 && n % 2 === 0);
      expect(w.translation && w.meaning, w.word).toBeTruthy();
    }
  });
});

describe("dò lỗi theo quy tắc", () => {
  const quotes = (t: string) => findMistakes(t).map((n) => n.quote.toLowerCase());
  it("bắt được lỗi người Việt hay mắc", () => {
    expect(quotes("She go to work every day.").join()).toContain("she go");
    expect(quotes("I am agree with you.").join()).toContain("am agree");
    expect(quotes("He is a teacher").length).toBeGreaterThan(0);
  });
  it("câu đúng thì không bắt lỗi", () => {
    for (const t of ["She goes to work every day.", "My boss suggested that he go home.", "Does she like coffee?", "I have been here for two years."]) expect(quotes(t), t).toEqual([]);
  });
  it("tính đủ ý theo chữ nhận biết", () => {
    expect(checkPoints([{ text: "lý do", any: ["because", "so"] }], "I was late because of rain.")).toEqual([{ text: "lý do", ok: true }]);
    expect(checkPoints([{ text: "lý do", any: ["so"] }], "It is also cheap.")[0].ok).toBe(false);
    expect(checkPoints([{ text: "lý do", any: ["because"] }], "It was late, so I left.")).toEqual([{ text: "lý do", ok: false, maybe: true }]);
    expect(["Is it free?", "Is it free? Can I park?"].map((t) => checkPoints([{ text: "hai câu hỏi", any: ["??"] }], t)[0].ok)).toEqual([false, true]);
  });
  it("chỉ xác nhận số người trong nhà khi bài có nêu số người", () => {
    const item = lessons.find((l) => l.id === "viet-a2-4")!.items[2] as Compose;
    const state = (t: string) => { const p = reviewByRules(item, t).points[0]; return p.ok ? "có" : p.maybe ? "chưa nhận ra" : "thiếu"; };
    for (const t of ["There are four people in my family.", "My family has 5 members.", "There are three of us.", "We are a family of four."]) expect(state(t), t).toBe("có");
    for (const t of ["I love my family. My mother works in a bank.", "My family lives in Hue. My sister is ten.", "My sister is ten."]) expect(state(t), t).toBe("chưa nhận ra");
  });
  it("nhận dạng chia của chữ bắt buộc, không nhận chữ khác trông giống", () => {
    const used = (word: string, t: string) => reviewByRules({ kind: "compose", point: "", explain: "", ask: "", words: [word], min: 5, points: [], model: "" }, t).points[0].ok;
    for (const [w, t] of [["give", "She gave me a book."], ["take", "He has taken the bag."], ["buy", "They bought a chair."], ["write", "He is writing."], ["shelf", "The shelves are full."], ["stop", "The bus stopped."], ["carry", "She carries a box."]]) expect(used(w, t), t).toBe(true);
    for (const [w, t] of [["C++", "I write C++ at work."], ["look after", "I look after my son."], ["follow-up", "We need a follow-up call."]]) expect(used(w, t), t).toBe(true);
    for (const [w, t] of [["car", "I care about you."], ["wall", "My wallet is new."], ["give", "The river is long."]]) expect(used(w, t), t).toBe(false);
  });
});
