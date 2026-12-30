import { beforeAll, beforeEach, expect, it, vi } from "vitest";
import { createNote, deleteNote, listNotes, updateNote } from "@/lib/notes.ts";
import { getOpen } from "@/lib/study.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

it("tạo, sửa, xóa ghi chú và tách riêng theo từng người học", async () => {
  const n1 = await createNote(user, { targetKind: "tu", targetId: "schedule", title: "schedule", body: "lịch trình" });
  const n2 = await createNote(user, { targetKind: "bai", targetId: "doc-a2-1", title: "Bài đọc A2", body: "chú ý thì quá khứ" });
  expect((await listNotes(user)).map((n) => n.id)).toEqual([n2.id, n1.id]);

  const other = await newUser();
  expect(await listNotes(other)).toEqual([]);
  expect(await updateNote(other, n1.id, { body: "sửa trộm" })).toBeNull();
  expect(await deleteNote(other, n1.id)).toBe(false);

  const edited = await updateNote(user, n1.id, { body: "lịch trình, kế hoạch" });
  expect(edited?.body).toBe("lịch trình, kế hoạch");

  expect(await deleteNote(user, n2.id)).toBe(true);
  expect((await listNotes(user)).map((n) => n.id)).toEqual([n1.id]);
});

it("nhiều ghi chú tạo cùng một thời điểm vẫn xếp mục mới lên đầu", async () => {
  const clock = vi.spyOn(Date, "now").mockReturnValue(1_800_000_000_000);
  const ids: string[] = [];
  for (let i = 0; i < 6; i++) ids.push((await createNote(user, { targetKind: "chung", targetId: "", title: `Ghi chú ${i}`, body: "cùng lúc" })).id);
  clock.mockRestore();
  expect((await listNotes(user)).map((n) => n.id)).toEqual(ids.reverse());
});
