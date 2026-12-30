import { checkRate, fail, readBody } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { createCustomSet, customSetSchema, listCustomSets } from "@/lib/custom-sets.ts";

export async function GET() {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");
  return Response.json({ sets: await listCustomSets(user.id) });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");
  const limited = checkRate(user.id);
  if (limited) return limited;

  const parsed = await readBody(request, customSetSchema);
  if (parsed instanceof Response) return parsed;
  const created = await createCustomSet(user.id, parsed.body.name, parsed.body.raw);
  if ("error" in created) return fail(400, created.error);
  return Response.json(created, { status: 201 });
}
