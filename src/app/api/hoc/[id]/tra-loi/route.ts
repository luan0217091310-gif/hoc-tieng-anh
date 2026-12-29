import { currentUser } from "@/lib/auth.ts";
import { answerSchema, getStudy, submitAnswer } from "@/lib/study.ts";

const fail = (status: number, error: string, extra = {}) => Response.json({ error, ...extra }, { status });

export async function POST(request: Request, ctx: RouteContext<"/api/hoc/[id]/tra-loi">) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return fail(403, "Yêu cầu đến từ trang khác.");
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại, bài vẫn còn nguyên.");

  const { id } = await ctx.params;
  const input = answerSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return fail(400, "Câu trả lời gửi lên không đọc được.");

  const result = await submitAnswer(user.id, id, input.data);
  if (result === "missing") return fail(404, "Không tìm thấy bài này.");
  if (result === "stale") return fail(409, "Câu này đã được trả lời ở nơi khác.", { next: await getStudy(user.id, id) });
  return Response.json(result);
}
