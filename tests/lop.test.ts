import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import { all, one, run } from "@/lib/db.ts";
import {
  assign, cleanCode, closeClass, createClass, findClass, getClass, getMember, getSheetLesson, joinClass, leaveClass, listClasses, myClasses, myHomework, removeMember, setShare, SHARES, unassign,
} from "@/lib/lop.ts";
import { createNote } from "@/lib/notes.ts";
import { sheetOf } from "@/lib/phieu.ts";
import { getOpen, getStudy, startLesson, submitAnswer } from "@/lib/study.ts";
import { correct, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let teacher = "", learner = "", id = "", code = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => {
  teacher = await newUser(); learner = await newUser();
  id = await createClass(teacher, "Tối thứ Ba");
  code = (await listClasses(teacher))[0].code;
});

/** Làm hết một bài. `wrong` là các câu cố ý bỏ trống ở lượt đầu. */
async function finish(user: string, lessonId: string, wrong: number[] = []) {
  const study = (await startLesson(user, lessonId))!;
  for (let i = 0; i < 60; i++) {
    const view = (await getStudy(user, study))!;
    if (view.status === "done") return;
    await submitAnswer(user, study, { position: view.position, answer: wrong.includes(i) ? { type: "unknown" } : correct(view.item!) });
  }
  throw new Error("Bài không kết thúc");
}

describe("vào lớp", () => {
  it("mã sáu chữ, không có chữ dễ nhầm, gõ thường hay chèn dấu cách vẫn nhận", async () => {
    expect(code).toMatch(/^[A-HJKMNP-Z2-9]{6}$/);
    expect(cleanCode(` ${code.slice(0, 3).toLowerCase()}-${code.slice(3)} `)).toBe(code);
    expect(await findClass(learner, ` ${code.toLowerCase()} `)).toEqual({ id, name: "Tối thứ Ba", teacher: "Thử" });
    // Mới xem thì chưa phải là vào.
    expect(await myClasses(learner)).toEqual([]);
    expect((await getClass(teacher, id))!.members).toEqual([]);
  });

  it("dạy lớp nào thì không vào lớp đó để học, gõ sai mã nhiều lần thì phải chờ", async () => {
    expect(await joinClass(teacher, code, [])).toHaveProperty("error");
    for (let i = 0; i < 10; i++) expect(await findClass(learner, "ZZZZZZ")).toHaveProperty("error");
    expect(await findClass(learner, code)).toEqual({ error: expect.stringContaining("chờ") });
  });
});

describe("một vòng: giao bài, làm bài, xem kết quả", () => {
  const LESSON = "toeic-p5-1";

  it("người học thấy bài được giao, làm xong thì giáo viên thấy", async () => {
    await joinClass(learner, code, []);
    expect(await assign(teacher, id, LESSON, "2027-01-05", "Làm chậm thôi")).toBe(true);
    expect(await assign(teacher, id, LESSON, null, "")).toBe(false);
    expect(await assign(teacher, id, "khong-co-bai-nay", null, "")).toBe(false);
    expect(await myHomework(learner)).toMatchObject([{ lessonId: LESSON, room: "Tối thứ Ba", dueOn: "2027-01-05", note: "Làm chậm thôi", done: false, openId: null }]);

    await finish(learner, LESSON);
    expect((await myHomework(learner))[0].done).toBe(true);
    const room = (await getClass(teacher, id))!;
    expect(room.assignments[0]).toMatchObject({ done: ["Thử"], waiting: [] });
    expect(room.members[0]).toMatchObject({ lessons: 1, right: 8, graded: 8, weak: [] });
    expect((await getMember(teacher, id, learner))!.lessons).toHaveLength(1);

    await unassign(teacher, id, room.assignments[0].id);
    expect(await myHomework(learner)).toEqual([]);
  });

  it("câu cả lớp cùng sai và chỗ nên dạy lại lấy từ bài làm thật", async () => {
    const others = [await newUser(), await newUser()];
    for (const u of [learner, ...others]) await joinClass(u, code, []);
    const lesson = lessons.find((l) => l.id === LESSON)!;
    const rows = await all<{ id: string }>("SELECT id FROM items WHERE lesson_id = ? ORDER BY position", [LESSON]);
    const put = async (user: string, wrong: number[]) => {
      const study = `s-${user}`;
      await run("INSERT INTO studies (id, user_id, kind, skill, lesson_id, queue, status, started_at, updated_at) VALUES (?, ?, 'lesson', 'tu', ?, '[]', 'done', ?, ?)", [study, user, LESSON, Date.now(), Date.now()]);
      for (const [i, r] of rows.entries()) await run("INSERT INTO answers VALUES (?, ?, ?, ?, '{\"kind\":\"choice\",\"index\":0}', ?, 1, ?)", [study, i, user, r.id, wrong.includes(i) ? 0 : 1, Date.now() + 5]);
    };
    await put(learner, [0, 1]); await put(others[0], [0]); await put(others[1], [0, 2]);
    const room = (await getClass(teacher, id))!;
    // Lớp ba người: chỉ nêu câu từ hai người trở lên cùng sai.
    expect(room.hard).toHaveLength(1);
    expect(room.hard[0]).toMatchObject({ id: rows[0].id, wrong: 3, tried: 3, lesson: lesson.title });
  });
});

describe("riêng tư", () => {
  it("bốn thứ riêng tư đóng sẵn, bật thứ nào mới mở thứ đó, tắt là đóng ngay", async () => {
    await createNote(learner, { targetKind: "chung", targetId: "", title: "Riêng", body: "Ghi chú kín" });
    await run("INSERT INTO words (user_id, word, meaning, example, translation, due_on, added_at) VALUES (?, 'harbor', 'bến cảng', '', '', NULL, 1)", [learner]);
    await joinClass(learner, code, []);
    const shared = async () => (await getMember(teacher, id, learner))!.shared;
    expect(await shared()).toEqual({ spoken: undefined, written: undefined, notes: undefined, words: undefined });
    expect(JSON.stringify([await getClass(teacher, id), await getMember(teacher, id, learner)])).not.toMatch(/Ghi chú kín|harbor/);

    await setShare(learner, id, ["ghi-chu"]);
    expect(await shared()).toMatchObject({ notes: [{ title: "Riêng", body: "Ghi chú kín" }], words: undefined, spoken: undefined, written: undefined });
    await setShare(learner, id, [...SHARES]);
    expect((await shared()).words).toEqual([{ word: "harbor", meaning: "bến cảng" }]);
    await setShare(learner, id, []);
    expect((await shared()).notes).toBeUndefined();
  });

  it("bài làm trước khi vào lớp không hiện ra", async () => {
    await finish(learner, "toeic-p5-1");
    await new Promise((r) => setTimeout(r, 5));
    await joinClass(learner, code, []);
    expect((await getClass(teacher, id))!.members[0]).toMatchObject({ lessons: 0, graded: 0 });
    expect((await getMember(teacher, id, learner))!.lessons).toEqual([]);
  });

  it("người ngoài lớp không đọc và không sửa được gì", async () => {
    await joinClass(learner, code, [...SHARES]);
    await assign(teacher, id, "toeic-p5-1", null, "");
    const homework = (await getClass(teacher, id))!.assignments[0].id;
    const stranger = await newUser();
    // Một người quản lý khác, có lớp riêng, vẫn là người ngoài.
    await createClass(stranger, "Lớp khác");
    for (const outsider of [stranger, learner]) {
      expect(await getClass(outsider, id)).toBeNull();
      expect(await getMember(outsider, id, learner)).toBeNull();
      expect(await assign(outsider, id, "toeic-p5-2", null, "")).toBe(false);
      await unassign(outsider, id, homework); await removeMember(outsider, id, learner); await closeClass(outsider, id);
    }
    const room = (await getClass(teacher, id))!;
    expect(room.members).toHaveLength(1);
    expect(room.assignments).toHaveLength(1);
    // Người học không ở lớp thì giáo viên cũng không mở được.
    expect(await getMember(teacher, id, stranger)).toBeNull();
    expect(await myHomework(stranger)).toEqual([]);
  });

  it("rời lớp là giáo viên hết thấy, bài đã học vẫn còn; đóng lớp cũng vậy", async () => {
    await joinClass(learner, code, [...SHARES]);
    await finish(learner, "toeic-p5-1");
    await leaveClass(learner, id);
    expect(await getMember(teacher, id, learner)).toBeNull();
    expect((await getClass(teacher, id))!.members).toEqual([]);
    await joinClass(learner, code, []);
    await closeClass(teacher, id);
    expect(await myClasses(learner)).toEqual([]);
    expect(await getClass(teacher, id)).toBeNull();
    expect(Number((await one<{ n: number }>("SELECT COUNT(*) AS n FROM studies WHERE user_id = ? AND status = 'done'", [learner]))!.n)).toBe(1);
  });
});

describe("phiếu in", () => {
  it("mọi bài đều ra phiếu: đủ câu, đề không đánh dấu đáp án, đáp án chỉ đúng lựa chọn", () => {
    for (const lesson of [...lessons, ...grammarLessons]) {
      const sheet = sheetOf(lesson);
      expect(sheet.items.map((i) => i.n), lesson.id).toEqual(lesson.items.map((_, i) => i + 1));
      expect(sheet.answers).toHaveLength(lesson.items.length);
      lesson.items.forEach((item, i) => {
        const [q, a] = [sheet.items[i], sheet.answers[i]];
        expect(a.answer, `${lesson.id} câu ${i + 1}`).toBeTruthy();
        expect(Object.keys(q)).not.toContain("answer");
        if (item.kind === "choice") expect(`${String.fromCharCode(65 + q.options!.indexOf(item.options[0]))}. ${item.options[0]}`).toBe(a.answer);
        // Câu nghe: chữ chỉ nằm ở trang của người dạy.
        if (item.kind === "hear") { expect(q.options!.every((o) => o === "")).toBe(true); expect(a.read!.length).toBeGreaterThan(1); }
        if (item.kind === "dictation") expect(JSON.stringify(q)).not.toContain(item.say[1]);
      });
      const letters = sheet.answers.filter((_, i) => lesson.items[i].kind === "choice" && !(lesson.items[i] as { bank?: string[] }).bank).map((a) => a.answer[0]);
      if (letters.length >= 8) expect(new Set(letters).size, `${lesson.id} dồn đáp án`).toBeGreaterThan(1);
    }
  });

  it("đọc được bài ngữ pháp và bài thường từ cơ sở dữ liệu", async () => {
    expect((await getSheetLesson(grammarLessons[0].id))!.items.length).toBe(grammarLessons[0].items.length);
    expect(await getSheetLesson("khong-co")).toBeNull();
  });
});
