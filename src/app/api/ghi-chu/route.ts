import { checkRate, fail, readBody } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { createNote, createNoteSchema, listNotes } from "@/lib/notes.ts";

export async function GET() {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");
  return Response.json({ notes: await listNotes(user.id) });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");
  const limited = checkRate(user.id);
  if (limited) return limited;

  const parsed = await readBody(request, createNoteSchema);
  if (parsed instanceof Response) return parsed;
  const { body: data } = parsed;
  if (data.targetKind !== "chung" && !data.targetId) {
    return fail(400, data.targetKind === "bai" ? "Hãy chọn bài học." : "Hãy nhập từ tiếng Anh.");
  }
  const note = await createNote(user.id, data);
  return Response.json({ note }, { status: 201 });
}
