import { fail, readBody } from "@/lib/api.ts";
import { answerSchema, getStudy, submitAnswer } from "@/lib/study.ts";

export async function POST(request: Request, ctx: RouteContext<"/api/hoc/[id]/tra-loi">) {
  const input = await readBody(request, answerSchema);
  if (input instanceof Response) return input;
  const { id } = await ctx.params;
  const result = await submitAnswer(input.user.id, id, input.body);
  if (result === "missing") return fail(404, "Không tìm thấy câu này. Bạn tải lại trang giúp.");
  if (result === "stale") return fail(409, "Câu này đã được trả lời ở nơi khác.", { next: await getStudy(input.user.id, id) });
  return Response.json(result);
}
