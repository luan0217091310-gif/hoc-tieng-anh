import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { gradeExam } from "@/lib/exam-store.ts";

export const maxDuration = 120;

export async function POST(request: Request, ctx: RouteContext<"/api/thi/[id]/cham">) {
  const input = await readBody(request, z.object({}));
  if (input instanceof Response) return input;
  const problem = await gradeExam(input.user.id, (await ctx.params).id);
  return problem ? fail(503, problem) : Response.json({ done: true });
}
