import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { saveDraft } from "@/lib/study.ts";

const schema = z.object({ position: z.number().int().min(0), text: z.string().max(6000) });

export async function POST(request: Request, ctx: RouteContext<"/api/hoc/[id]/nhap">) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const saved = await saveDraft(input.user.id, (await ctx.params).id, input.body.position, input.body.text);
  return saved ? Response.json({ saved }) : fail(404, "Không tìm thấy bài viết này.");
}
