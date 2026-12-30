import { checkRate, fail, readBody } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { deleteNote, updateNote, updateNoteSchema } from "@/lib/notes.ts";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");
  const limited = checkRate(user.id);
  if (limited) return limited;
  const parsed = await readBody(request, updateNoteSchema);
  if (parsed instanceof Response) return parsed;

  const { id } = await params;
  const note = await updateNote(user.id, id, parsed.body);
  return note ? Response.json({ note }) : fail(404, "Không tìm thấy ghi chú.");
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");
  const limited = checkRate(user.id);
  if (limited) return limited;
  const { id } = await params;
  const ok = await deleteNote(user.id, id);
  return ok ? Response.json({ ok: true }) : fail(404, "Không tìm thấy ghi chú.");
}
