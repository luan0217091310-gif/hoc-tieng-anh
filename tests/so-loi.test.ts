import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { grammar, grammarLessons } from "@content/ngu-phap/index.ts";
import { OPEN_KINDS } from "@content/types.ts";
import { DRILL_SIZE, drillSize, MIX_SIZE, pickDrill, pickMix, READING_SIZE, records, type Candidate, type Last } from "@/lib/chon-cau.ts";
import { buildPlan, MIX_EVERY, type LessonInfo } from "@/lib/engine.ts";
import { lessonItemIds } from "@/lib/db.ts";
import { clinicReviewLessons } from "@content/sua-loi.ts";
import { ERROR_TYPES, errorType, MIX, typeOf } from "@/lib/loai-loi.ts";
import { getMistakeBook } from "@/lib/so-loi.ts";
import { getOpen, getPlan, getStudy, startDrill, startLesson, submitAnswer, type StudyView } from "@/lib/study.ts";
import { correct, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

const drillable = [...lessons, ...grammarLessons].filter((l) => !l.set || l.set === "luyen");
const all: Candidate[] = drillable.flatMap((l) => l.items.flatMap((i, n) => (OPEN_KINDS.includes(i.kind) ? [] : [{ id: lessonItemIds(l.id, l.items)[n], lessonId: l.id, skill: l.skill, level: l.level, point: i.point }])));
const byId = new Map(all.map((c) => [c.id, c]));
const typeIn = (id: string) => { const c = byId.get(id)!; return typeOf(c.skill, c.point).id; };
const own = () => "A2" as const;

async function finish(view: StudyView, wrong = 0): Promise<StudyView> {
  let left = wrong;
  while (view.status === "open") {
    const bad = left > 0 && !view.item!.again;
    if (bad) left--;
    const r = await submitAnswer(user, view.id, { position: view.position, answer: bad ? { type: "unknown" } : correct(view.item!) });
    if (typeof r === "string") throw new Error(r);
    view = r.next;
  }
  return view;
}
const learn = async (id: string, wrong = 0) => finish((await getStudy(user, (await startLesson(user, id))!))!, wrong);
const drill = async (focus: string) => getStudy(user, (await startDrill(user, focus))!);

describe("bảng loại lỗi", () => {
  it("mã không trùng, loại nào cũng có lời giải thích và trỏ đúng chủ điểm ngữ pháp có thật", () => {
    expect(new Set(ERROR_TYPES.map((t) => t.id)).size).toBe(ERROR_TYPES.length);
    const slugs = new Set(grammar.map((g) => g.slug));
    for (const t of ERROR_TYPES) {
      expect(t.why.length, t.id).toBeGreaterThan(40);
      expect(t.check, t.id).toMatch(/\?/);
      if (t.grammar) expect(slugs, t.id).toContain(t.grammar);
    }
  });

  it("loại nào cũng có đủ câu cho một lượt luyện", () => {
    const count = Map.groupBy(all, (c) => typeOf(c.skill, c.point).id);
    expect(ERROR_TYPES.filter((t) => (count.get(t.id)?.length ?? 0) < 4).map((t) => t.id)).toEqual([]);
  });

  it("câu nghe không lẫn vào loại đọc, câu mang tên điểm lạ rơi vào loại chung của kỹ năng", () => {
    expect(typeOf("nghe", "Ý chính").id).toBe("nghe-y-chinh");
    expect(typeOf("doc", "Ý chính").id).toBe("doc-y-chinh");
    expect(typeOf("tu", "Điểm chưa ai đặt tên").id).toBe("von-tu");
    expect(typeOf("tu", "Đại từ quan hệ").id).toBe("quan-he");
    expect(typeOf("tu", "Đại từ").id).toBe("dai-tu");
  });
  it("mười nhóm của Phòng sửa lỗi về đúng loại lỗi, không rơi vào loại chung", () => {
    const types = Object.fromEntries(clinicReviewLessons.map((l) => [l.id, typeOf(l.skill, l.items[0].point).id]));
    expect(types).toEqual({
      "sl-thieu-be": "be-have", "sl-thua-very": "trat-tu", "sl-although-but": "tu-noi", "sl-because-so": "tu-noi", "sl-thieu-mao-tu": "mao-tu",
      "sl-so-nhieu": "mao-tu", "sl-thi-qua-khu": "qua-khu", "sl-gioi-tu": "gioi-tu", "sl-trat-tu-tinh-tu": "trat-tu", "sl-cau-hoi-gian-tiep": "hoi-phu-dinh",
    });
  });
});

describe("chọn câu", () => {
  const type = errorType("mao-tu")!;
  const pool = all.filter((c) => typeOf(c.skill, c.point) === type);

  it("nửa câu từng sai, nửa câu mới, đúng loại đang luyện và bắt đầu từ mức vừa sức", () => {
    const last: Last = new Map(pool.slice(-6).map((c, i) => [c.id, { correct: false, at: i }]));
    const ids = pickDrill(type, all, last, own);
    expect(ids).toHaveLength(DRILL_SIZE);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => typeIn(id) === "mao-tu")).toBe(true);
    expect(ids.filter((id) => last.has(id))).toHaveLength(DRILL_SIZE / 2);
    expect(ids.filter((id) => !last.has(id)).every((id) => byId.get(id)!.level === "A2")).toBe(true);
  });

  it("câu nghe gom theo bài, mỗi bài không quá ba câu", () => {
    const listening = errorType("nghe-chi-tiet")!;
    const ids = pickDrill(listening, all, new Map(), own);
    expect(ids).toHaveLength(READING_SIZE);
    expect(drillSize(listening)).toBe(READING_SIZE);
    const order = ids.map((id) => byId.get(id)!.lessonId);
    expect(order.filter((l, i) => i > 0 && l !== order[i - 1]).length).toBe(new Set(order).size - 1);
  });

  it("ôn trộn: hai câu liền nhau khác loại, chỉ lấy loại đã gặp và không vượt mức từng học", () => {
    const met = ["be-have", "mao-tu", "so-sanh", "qua-khu"].flatMap((id) => all.filter((c) => typeIn(c.id) === id && c.level === "A2").slice(0, 2));
    const last: Last = new Map(met.map((c, i) => [c.id, { correct: i % 3 > 0, at: i }]));
    const learned = new Set(met.map((c) => typeIn(c.id)));
    const ids = pickMix(all, last, own);
    expect(ids).toHaveLength(MIX_SIZE);
    expect(ids.every((id) => learned.has(typeIn(id)) && ["A1", "A2"].includes(byId.get(id)!.level))).toBe(true);
    expect(ids.every((id, i) => i === 0 || typeIn(id) !== typeIn(ids[i - 1]))).toBe(true);
  });

  it("một loại còn nhiều câu, loại khác sắp hết: vẫn không có hai câu liền nhau cùng loại", () => {
    const type = (id: string) => all.filter((c) => typeIn(c.id) === id && c.level === "A2");
    for (const [many, few] of [[8, 2], [8, 1], [3, 3], [5, 2]] as const) {
      const pool = [...type("mao-tu").slice(0, many), ...type("so-sanh").slice(0, 2), ...type("qua-khu").slice(0, few + 1)];
      const ids = pickMix(pool, new Map(pool.map((c, i) => [c.id, { correct: i > 0, at: i }])), own);
      expect(ids.length).toBeGreaterThan(4);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.every((id, i) => i === 0 || typeIn(id) !== typeIn(ids[i - 1])), `${many}/${few}: ${ids.map(typeIn).join(" ")}`).toBe(true);
    }
  });

  it("mới gặp hai loại thì chưa trộn", () => {
    const met = ["mao-tu", "so-sanh"].flatMap((id) => all.filter((c) => typeIn(c.id) === id).slice(0, 3));
    expect(pickMix(all, new Map(met.map((c) => [c.id, { correct: true, at: 1 }])), own)).toEqual([]);
  });
});

it("đúng liền năm câu gần nhất thì loại đó coi như đã gỡ, sai lại thì quay về", () => {
  const of = (marks: string) => [...marks].map((m) => ({ skill: "tu" as const, point: "Mạo từ", correct: m === "x" ? false : true }));
  expect(records(of("vvvvvx"))[0]).toMatchObject({ fixed: true, wrong: 1, total: 6, recent: [false, true, true, true, true, true] });
  expect(records(of("xvvvvvx"))[0].fixed).toBe(false);
  expect(records(of("vvvvv"))).toEqual([]);
});

describe("trong máy chủ", () => {
  it("câu sai vào đúng loại, kèm đáp án của câu đã trả lời; làm lại đúng thì thôi nhắc", async () => {
    await learn("np-mao-tu", 2);
    const [entry] = (await getMistakeBook(user)).entries;
    expect(entry).toMatchObject({ wrong: 2, total: 8, fixed: true });
    expect(entry.type.id).toBe("mao-tu");
    expect(entry.slips).toHaveLength(2);
    await learn("np-mao-tu");
    expect((await getMistakeBook(user)).entries[0].slips).toEqual([]);
  });

  it("luyện một loại: chỉ gồm câu loại đó, thoát ra vào lại đúng câu đang dở, xong thì hiện trong lịch sử", async () => {
    await learn("np-so-sanh", 3);
    const view = (await drill("so-sanh"))!;
    expect(view).toMatchObject({ kind: "drill", title: expect.stringContaining("So sánh"), fresh: DRILL_SIZE, position: 0 });
    expect(JSON.stringify(view)).not.toMatch(/explain|"answers"/);
    await submitAnswer(user, view.id, { position: 0, answer: correct(view.item!) });
    expect((await drill("so-sanh"))!).toMatchObject({ id: view.id, position: 1 });
    expect((await getOpen(user))[0]).toMatchObject({ kind: "drill", title: view.title });
    expect((await finish((await getStudy(user, view.id))!)).status).toBe("done");
    expect((await drill("so-sanh"))!.id).not.toBe(view.id);
  });

  it("ôn trộn mở được khi đã gặp ba loại ngữ pháp, mã lạ thì không mở gì", async () => {
    expect(await startDrill(user, MIX)).toBeNull();
    expect(await startDrill(user, "khong-co")).toBeNull();
    for (const slug of ["be", "mao-tu", "hoi"]) await learn(`np-${slug}`);
    expect((await getMistakeBook(user)).mix).toMatchObject({ types: 3, openId: null });
    const view = (await drill(MIX))!;
    expect(view).toMatchObject({ title: "Ôn trộn ngữ pháp", fresh: MIX_SIZE });
    expect((await getMistakeBook(user)).mix.openId).toBe(view.id);
  });
});

it(`lộ trình mời ôn trộn sau ${MIX_EVERY} bài, và nói vì sao`, () => {
  const infos = lessons.map((l) => ({ id: l.id, skill: l.skill, level: l.level, topic: l.topic, title: l.title, hook: l.hook, part: l.part ?? null })) as LessonInfo[];
  const input = { goal: "giao-tiep" as const, toeic: null, topics: [], skipped: [], abilities: { tu: 120, nghe: 120, doc: 120, viet: 120, noi: 120 }, finished: [], dueReviews: 0 };
  const kinds = (n: number) => buildPlan({ ...input, sinceMix: { lessons: n, before: true } }, infos, 4).map((s) => s.kind);
  expect(kinds(MIX_EVERY - 1)).not.toContain("mix");
  expect(kinds(MIX_EVERY)[0]).toBe("mix");
  expect(buildPlan({ ...input, sinceMix: { lessons: 9, before: false } }, infos, 4)[0].reason).toContain("9 bài");
  expect(buildPlan(input, infos, 4).map((s) => s.kind)).not.toContain("mix");
});

it("lộ trình thật chạy được khi có lượt luyện đang dở", async () => {
  for (const slug of ["be", "mao-tu", "hoi"]) await learn(`np-${slug}`, 1);
  await startDrill(user, MIX);
  const profile = { goal: "giao-tiep" as const, toeic: null, topics: [], skipped: [] };
  expect((await getPlan(user, profile, 5)).some((s) => s.kind === "mix")).toBe(false);
});
