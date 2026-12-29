import { beforeAll, beforeEach, expect, it } from "vitest";
import { lessons, placement } from "@content/index.ts";
import { deleteDraft, getLesson, giveTemporaryPassword, listLessons, listUsers, saveLesson, setRole, setStatus } from "@/lib/admin.ts";
import { checkLesson, lessonSchema } from "@/lib/content-schema.ts";
import { all, getDb, lessonItemIds, one, placementItemIds, run, seedContent } from "@/lib/db.ts";
import { countDueWords, getLessons, getOpen, getPlan, getProfile, getStudy, getSummary, inDays, startLesson, startReview, submitAnswer } from "@/lib/study.ts";
import { addDeck, answerCard, dueCards, getDecks, listWords, removeWord, saveWord } from "@/lib/vocab.ts";
import { correct, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

it("lưu từ vừa chạm: về dạng gốc, giữ câu làm ví dụ, hẹn ngày mai", async () => {
  expect(await saveWord(user, "Receipts", "Please keep your receipts for a refund.")).toBe(true);
  expect(await listWords(user)).toMatchObject([{ word: "receipt", example: "Please keep your *receipts* for a refund.", dueOn: inDays(1) }]);
  expect(await saveWord(user, "xyzzy", "")).toBe(false);
});

it("bộ từ vào lượt ôn ngay, nhớ thì giãn ra tới khi thuộc, quên thì mai gặp lại", async () => {
  expect(await addDeck(user, "du-lich-a2")).toBe(true);
  expect(await addDeck(user, "khong-co")).toBe(false);
  const [card] = await dueCards(user);
  expect(await countDueWords(user)).toBe(10);
  expect((await getPlan(user, (await getProfile(user))!, 3))[0]).toMatchObject({ kind: "words", count: 10 });
  expect((await answerCard(user, card.word, false))!.next).toBe(inDays(1));
  let next: string | null = "";
  let times = 0;
  while (next !== null) { next = (await answerCard(user, card.word, true))!.next; times++; }
  expect(times).toBe(5);
  expect((await getDecks(user)).find((d) => d.id === "du-lich-a2")).toMatchObject({ saved: 10, learned: 1 });
  await removeWord(user, card.word);
  expect(await listWords(user)).toHaveLength(9);
  expect(await answerCard("nguoi-khac", card.word, true)).toBeNull();
});

it("thêm bài, duyệt thì người học mới thấy, xóa được bài nháp", async () => {
  const { id: _, ...sample } = lessons.find((l) => l.id === "tu-a2-1")!;
  const id = await saveLesson(null, lessonSchema.parse({ ...sample, title: "Bài mới" }));
  expect((await getLessons()).some((l) => l.id === id)).toBe(false);
  expect(await startLesson(user, id)).toBeNull();
  await setStatus(id, "published");
  expect((await getLessons()).some((l) => l.id === id)).toBe(true);
  await deleteDraft(id);
  expect(await getLesson(id)).not.toBeNull();
  await setStatus(id, "draft");
  await deleteDraft(id);
  expect(await getLesson(id)).toBeNull();
});

it("sửa bài có sẵn: đổi tên, bỏ bớt câu; câu cũ chỉ ẩn chứ không mất", async () => {
  const { lesson } = (await getLesson("tu-a2-2"))!;
  const { id: _, set: _s, ...rest } = lesson;
  await saveLesson("tu-a2-2", lessonSchema.parse({ ...rest, title: "Tên khác", items: rest.items.slice(0, 2) }));
  const after = (await getLesson("tu-a2-2"))!;
  expect([after.lesson.title, after.lesson.items.length, after.source]).toEqual(["Tên khác", 2, "edited"]);
  expect((await listLessons()).find((l) => l.id === "tu-a2-2")!.items).toBe(2);
  expect((await one<{ status: string }>("SELECT status FROM items WHERE id = 'tu-a2-2-3'"))!.status).toBe("hidden");
});

it("bài hỏng bị chặn, lỗi viết bằng tiếng Việt", () => {
  const { id: _, ...sample } = lessons.find((l) => l.id === "tu-a2-1")!;
  const bad = lessonSchema.safeParse({ ...sample, title: "", items: [{ kind: "choice", point: "x", explain: "y", options: ["a", "b"] }] });
  expect(bad.error!.issues.map((i) => i.message)).toEqual(["Còn ô chưa điền.", "Cần đủ bốn đáp án."]);
  const same = lessonSchema.parse({ ...sample, hook: "không có chỗ trống", items: [{ kind: "choice", point: "x", explain: "y", sentence: "I ___", options: ["a", "A", "b", "c"] }] });
  expect(checkLesson(same)).toHaveLength(2);
});

it("luôn còn ít nhất một người quản lý", async () => {
  await run("UPDATE users SET role = 'admin' WHERE id = ?", [user]);
  for (const u of await listUsers()) if (u.id !== user) await setRole(u.id, "learner");
  await setRole(user, "learner");
  expect((await listUsers()).find((u) => u.id === user)!.role).toBe("admin");
  const other = await newUser();
  await setRole(other, "admin");
  await setRole(user, "learner");
  expect((await listUsers()).filter((u) => u.role === "admin").map((u) => u.id)).toEqual([other]);
});

it("mật khẩu tạm thay mật khẩu cũ và cắt các phiên đang mở", async () => {
  await run("INSERT INTO sessions VALUES ('p1', ?, 9999999999999)", [user]);
  const password = await giveTemporaryPassword(user);
  expect(password.length).toBeGreaterThanOrEqual(8);
  expect((await one<{ password: string }>("SELECT password FROM users WHERE id = ?", [user]))!.password).not.toBe("x");
  expect(await one("SELECT 1 FROM sessions WHERE user_id = ?", [user])).toBeUndefined();
});

it("đổi thứ tự, bỏ câu giữa và thêm câu mới: câu cũ giữ nguyên mã, lịch sử và lịch ôn vẫn trỏ đúng câu", async () => {
  // 1. Người học làm bài nghe-b1-1, trả lời sai câu 1 ("Why is the man calling?") và đúng các câu còn lại.
  let view = (await getStudy(user, (await startLesson(user, "nghe-b1-1"))!))!;
  expect(view.item!.key).toBe("nghe-b1-1-1");
  expect(view.item!.ask).toBe("Why is the man calling?");
  let res = await submitAnswer(user, view.id, { position: view.position, answer: { type: "unknown" } });
  if (typeof res === "string") throw new Error(res);
  view = res.next;
  while (view.status === "open") {
    res = await submitAnswer(user, view.id, { position: view.position, answer: correct(view.item!) });
    if (typeof res === "string") throw new Error(res);
    view = res.next;
  }
  const beforeSummary = await getSummary(user, view);
  expect(beforeSummary.mistakes).toMatchObject([{ key: "nghe-b1-1-1", prompt: "Why is the man calling?" }]);

  // 2. Quản lý đưa câu 2 lên đầu, bỏ câu 3, và thêm một câu mới ở giữa.
  const { lesson } = (await getLesson("nghe-b1-1"))!;
  const { id: _, set: _s, ...rest } = lesson;
  const added = {
    kind: "choice" as const, point: "Nghe chi tiết", ask: "Who does Mark Evans work for?",
    options: ["Hilltop Café", "Greenway Supplies", "City Bakery", "Riverside Hotel"] as [string, string, string, string],
    explain: "Ông giới thiệu là Mark Evans from Hilltop Café.",
  };
  await saveLesson("nghe-b1-1", lessonSchema.parse({
    ...rest,
    items: [rest.items[1], rest.items[0], added, rest.items[3], rest.items[4]],
  }));

  // 3. Mã câu cũ giữ nguyên dù vị trí đã đổi; câu bị bỏ chỉ ẩn; câu mới có mã mới không trùng mã cũ.
  const rows = await all<{ id: string; position: number; status: string; data: string }>(
    "SELECT id, position, status, data FROM items WHERE lesson_id = 'nghe-b1-1' ORDER BY status DESC, position");
  const published = rows.filter((r) => r.status === "published");
  expect(published).toHaveLength(5);
  expect(published[0].id).toBe("nghe-b1-1-2");
  expect((JSON.parse(published[0].data) as { ask?: string }).ask).toBe("What happened to the boxes?");
  expect(published[1].id).toBe("nghe-b1-1-1");
  expect((JSON.parse(published[1].data) as { ask?: string }).ask).toBe("Why is the man calling?");
  expect(published[2].id).not.toMatch(/^nghe-b1-1-[1-5]$/);
  expect((JSON.parse(published[2].data) as { ask?: string }).ask).toBe("Who does Mark Evans work for?");
  expect(published[3].id).toBe("nghe-b1-1-4");
  expect(published[4].id).toBe("nghe-b1-1-5");
  expect(rows.find((r) => r.id === "nghe-b1-1-3")!.status).toBe("hidden");

  // 4. Lịch sử bài đã làm và lịch ôn của người học cũ vẫn trỏ đúng câu "Why is the man calling?".
  const afterSummary = await getSummary(user, view);
  expect(afterSummary.mistakes).toMatchObject([{ key: "nghe-b1-1-1", prompt: "Why is the man calling?" }]);
  await run("UPDATE reviews SET due_on = '2020-01-01' WHERE user_id = ?", [user]);
  const reviewView = (await getStudy(user, (await startReview(user))!))!;
  expect(reviewView.item!.key).toBe("nghe-b1-1-1");
  expect(reviewView.item!.ask).toBe("Why is the man calling?");

  // 5. Lưu lại lần nữa sau khi đổi vị trí câu mới: câu mới cũng giữ nguyên mã đã cấp.
  const addedId = published[2].id;
  const reloaded = (await getLesson("nghe-b1-1"))!.lesson;
  const { id: _2, set: _s2, ...rest2 } = reloaded;
  await saveLesson("nghe-b1-1", lessonSchema.parse({ ...rest2, items: [rest2.items[2], rest2.items[0], rest2.items[1], rest2.items[3], rest2.items[4]] }));
  const afterSecond = await all<{ id: string }>("SELECT id FROM items WHERE lesson_id = 'nghe-b1-1' AND status = 'published' ORDER BY position");
  expect(afterSecond.map((r) => r.id)).toEqual([addedId, "nghe-b1-1-2", "nghe-b1-1-1", "nghe-b1-1-4", "nghe-b1-1-5"]);

  // 6. Người học mới vào học thấy đúng thứ tự mới và không gặp câu đã ẩn.
  const learner2 = await newUser();
  const study2 = (await getStudy(learner2, (await startLesson(learner2, "nghe-b1-1"))!))!;
  expect(study2.item!.key).toBe(addedId);
  expect(study2.item!.ask).toBe("Who does Mark Evans work for?");
});

it("saveLesson không nhận mã câu của bài khác", async () => {
  const { lesson } = (await getLesson("tu-a2-1"))!;
  const otherBefore = (await one<{ data: string }>("SELECT data FROM items WHERE id = 'nghe-a2-1-1'"))!.data;
  const { id: _, set: _s, ...rest } = lesson;
  const forged = { ...rest.items[0], id: "nghe-a2-1-1" };
  await saveLesson("tu-a2-1", lessonSchema.parse({ ...rest, items: [forged, ...rest.items.slice(1)] }));
  expect((await one<{ data: string }>("SELECT data FROM items WHERE id = 'nghe-a2-1-1'"))!.data).toBe(otherBefore);
  const ids = (await all<{ id: string }>("SELECT id FROM items WHERE lesson_id = 'tu-a2-1' AND status = 'published' ORDER BY position")).map((r) => r.id);
  expect(ids).not.toContain("nghe-a2-1-1");
});

it("seed: chèn câu có id vào giữa, đổi chỗ và bỏ câu trong content/ không làm lệch mã câu cũ", async () => {
  const baseLesson = structuredClone(lessons.find((l) => l.id === "nghe-a2-2")!);
  const inserted = {
    id: "nghe-a2-2-them-1", kind: "choice" as const, point: "Nghe chi tiết", ask: "Where is the checkout?",
    options: ["Near the main entrance", "On the second floor", "By the bakery", "Outside the store"] as [string, string, string, string],
    explain: "Thông báo nói near the main entrance.",
  };
  // Chèn câu mới có id vào giữa: câu cũ không ghi id vẫn giữ mã nghe-a2-2-1..5.
  expect(lessonItemIds("nghe-a2-2", [baseLesson.items[0], inserted, ...baseLesson.items.slice(1)]))
    .toEqual(["nghe-a2-2-1", "nghe-a2-2-them-1", "nghe-a2-2-2", "nghe-a2-2-3", "nghe-a2-2-4", "nghe-a2-2-5"]);
  // Đổi chỗ câu 1 và 2 bằng id cũ: câu sau không bị trùng hay lệch.
  expect(lessonItemIds("nghe-a2-2", [
    { ...baseLesson.items[1], id: "nghe-a2-2-2" },
    { ...baseLesson.items[0], id: "nghe-a2-2-1" },
    ...baseLesson.items.slice(2),
  ])).toEqual(["nghe-a2-2-2", "nghe-a2-2-1", "nghe-a2-2-3", "nghe-a2-2-4", "nghe-a2-2-5"]);
  // Câu xếp trình độ cũng hỗ trợ id cố định.
  expect(placementItemIds([
    { skill: "tu", level: "A2" },
    { skill: "tu", level: "A2", id: "xep-tu-a2-them" },
    { skill: "tu", level: "A2" },
  ])).toEqual(["xep-tu-a2-1", "xep-tu-a2-them", "xep-tu-a2-2"]);

  // Thử chạy seedContent thật trên DB tạm: người học có lịch sử ở nghe-a2-2-2, sau khi chèn câu vào giữa vẫn trỏ đúng câu.
  await run("INSERT INTO reviews VALUES (?, 'nghe-a2-2-2', 0, '2020-01-01')", [user]);
  const updatedLessons = lessons.map((l) => (l.id === "nghe-a2-2"
    ? { ...baseLesson, items: [baseLesson.items[0], inserted, baseLesson.items[1], baseLesson.items[2], { ...baseLesson.items[4], id: "nghe-a2-2-5" }] }
    : l));
  const db = await getDb();
  try {
    await seedContent(db, { lessons: updatedLessons, placement });
    const rows = await all<{ id: string; position: number; status: string; data: string }>(
      "SELECT id, position, status, data FROM items WHERE lesson_id = 'nghe-a2-2' ORDER BY position");
    expect(rows.filter((r) => r.status === "published").map((r) => r.id))
      .toEqual(["nghe-a2-2-1", "nghe-a2-2-them-1", "nghe-a2-2-2", "nghe-a2-2-3", "nghe-a2-2-5"]);
    // Câu 4 bị bỏ khỏi content/ chỉ ẩn đi chứ không xóa.
    expect(rows.find((r) => r.id === "nghe-a2-2-4")!.status).toBe("hidden");
    // Lịch ôn của người học ở nghe-a2-2-2 vẫn là câu "What is half price?".
    const reviewView = (await getStudy(user, (await startReview(user))!))!;
    expect(reviewView.item!.key).toBe("nghe-a2-2-2");
    expect(reviewView.item!.ask).toBe("What is half price?");
  } finally {
    await seedContent(db, { lessons, placement });
  }
});
