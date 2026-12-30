import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { getExamHint } from "@/lib/exam-store.ts";

const schema = z.object({ itemKey: z.string().min(1).max(80) });

export async function POST(request: Request, ctx: RouteContext<"/api/thi/[id]/goi-y">) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const hint = await getExamHint(input.user.id, (await ctx.params).id, input.body.itemKey);
  if (hint === "forbidden") return fail(403, "Chế độ Thi như thật không có gợi ý.");
  return hint ? Response.json(hint) : fail(404, "Không tìm thấy câu hỏi này.");
}
