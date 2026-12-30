import { checkRate, fail } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { deleteCustomSet } from "@/lib/custom-sets.ts";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");
  const limited = checkRate(user.id);
  if (limited) return limited;

  const { id } = await params;
  const ok = await deleteCustomSet(user.id, id);
  return ok ? Response.json({ ok: true }) : fail(404, "Không tìm thấy bộ từ này.");
}
