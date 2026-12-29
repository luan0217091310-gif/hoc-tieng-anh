import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { reviewDraft } from "@/lib/study.ts";

const schema = z.object({ position: z.number().int().min(0), text: z.string().trim().min(1).max(6000) });

export async function POST(request: Request, ctx: RouteContext<"/api/hoc/[id]/nhan-xet">) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const review = await reviewDraft(input.user.id, (await ctx.params).id, input.body.position, input.body.text);
  return review ? Response.json(review) : fail(404, "Không tìm thấy bài viết này.");
}
