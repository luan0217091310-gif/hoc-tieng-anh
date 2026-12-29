import { z } from "zod";
import { AiError } from "@/lib/ai.ts";
import { fail, readBody } from "@/lib/api.ts";
import { talkOn } from "@/lib/study.ts";

const schema = z.object({ position: z.number().int().min(0), said: z.string().trim().min(1).max(600), force: z.boolean() });

export async function POST(request: Request, ctx: RouteContext<"/api/hoc/[id]/noi-tiep">) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const { position, said, force } = input.body;
  try {
    const result = await talkOn(input.user.id, (await ctx.params).id, position, said, force);
    return result ? Response.json(result) : fail(404, "Không tìm thấy phần đóng vai này.");
  } catch (error) {
    if (error instanceof AiError) return fail(503, error.message);
    throw error;
  }
}
