import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { all, one, run } from "./db.ts";

export type NoteTargetKind = "chung" | "bai" | "tu";

export type NoteItem = {
  id: string;
  targetKind: NoteTargetKind;
  targetId: string;
  title: string;
  body: string;
  createdAt: number;
  updatedAt: number;
};

export const createNoteSchema = z.object({
  targetKind: z.enum(["chung", "bai", "tu"]),
  targetId: z.string().trim().max(120).optional().default(""),
  title: z.string().trim().max(160).optional().default(""),
  body: z.string().trim().min(1, "Bạn chưa viết nội dung ghi chú.").max(4000, "Ghi chú tối đa 4000 ký tự."),
});

export const updateNoteSchema = z.object({
  title: z.string().trim().max(160).optional(),
  body: z.string().trim().min(1, "Nội dung ghi chú không được để trống.").max(4000, "Ghi chú tối đa 4000 ký tự."),
});

type NoteRow = {
  id: string;
  target_kind: NoteTargetKind;
  target_id: string;
  title: string;
  body: string;
  created_at: number;
  updated_at: number;
};

const toItem = (r: NoteRow): NoteItem => ({
  id: r.id,
  targetKind: r.target_kind,
  targetId: r.target_id,
  title: r.title,
  body: r.body,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

export async function listNotes(userId: string): Promise<NoteItem[]> {
  const rows = await all<NoteRow>(
    "SELECT id, target_kind, target_id, title, body, created_at, updated_at FROM notes WHERE user_id = ? ORDER BY updated_at DESC, rowid DESC",
    [userId],
  );
  return rows.map(toItem);
}

export async function createNote(userId: string, input: z.infer<typeof createNoteSchema>): Promise<NoteItem> {
  const id = randomUUID();
  const now = Date.now();
  const targetId = input.targetKind === "chung" ? "" : input.targetId;
  const title = input.title || (input.targetKind === "tu" ? targetId : "");
  await run(
    "INSERT INTO notes (id, user_id, target_kind, target_id, title, body, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [id, userId, input.targetKind, targetId, title, input.body, now, now],
  );
  return { id, targetKind: input.targetKind, targetId, title, body: input.body, createdAt: now, updatedAt: now };
}

export async function updateNote(userId: string, id: string, input: z.infer<typeof updateNoteSchema>): Promise<NoteItem | null> {
  const existing = await one<NoteRow>(
    "SELECT id, target_kind, target_id, title, body, created_at, updated_at FROM notes WHERE id = ? AND user_id = ?",
    [id, userId],
  );
  if (!existing) return null;
  const now = Date.now();
  const title = input.title !== undefined ? input.title : existing.title;
  await run("UPDATE notes SET title = ?, body = ?, updated_at = ? WHERE id = ? AND user_id = ?", [title, input.body, now, id, userId]);
  return { ...toItem(existing), title, body: input.body, updatedAt: now };
}

export async function deleteNote(userId: string, id: string): Promise<boolean> {
  const affected = await run("DELETE FROM notes WHERE id = ? AND user_id = ?", [id, userId]);
  return affected > 0;
}
