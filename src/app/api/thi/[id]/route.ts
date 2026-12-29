import { fail, readBody } from "@/lib/api.ts";
import { saveExam, saveSchema } from "@/lib/exam-store.ts";

export async function POST(request: Request, ctx: RouteContext<"/api/thi/[id]">) {
  const input = await readBody(request, saveSchema);
  if (input instanceof Response) return input;
  const status = await saveExam(input.user.id, (await ctx.params).id, input.body);
  return status ? Response.json({ status }) : fail(404, "Không tìm thấy bài thi này.");
}
