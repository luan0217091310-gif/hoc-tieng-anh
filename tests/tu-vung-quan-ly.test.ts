import { beforeAll, beforeEach, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { deleteDraft, getLesson, giveTemporaryPassword, listLessons, listUsers, saveLesson, setRole, setStatus } from "@/lib/admin.ts";
import { checkLesson, lessonSchema } from "@/lib/content-schema.ts";
import { one, run } from "@/lib/db.ts";
import { countDueWords, getLessons, getOpen, getPlan, getProfile, inDays, startLesson } from "@/lib/study.ts";
import { addDeck, answerCard, dueCards, getDecks, listWords, removeWord, saveWord } from "@/lib/vocab.ts";
import { newUser, useTempDb } from "./may-thu.ts";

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
