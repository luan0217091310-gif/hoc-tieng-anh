import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { STEPS } from "@/lib/ghep-cau.ts";
import { checkStep, findStepLesson, reopenSteps, resultOf, saveSteps } from "@/lib/viet-buoc.ts";

const line = z.string().max(200), long = z.string().max(3000);
const schema = z.object({
  /** luu: giữ nháp. do: giữ nháp rồi dò bước này. nop: nộp cả đoạn. mo: mở lại đoạn đã nộp để sửa. */
  viec: z.enum(["luu", "do", "nop", "mo"]), step: z.number().int().min(1).max(STEPS),
  texts: z.object({ gaps: z.tuple([line, line, line]), join: long, joinSeed: long, topic: long, para: long, paraSeed: long }),
});

export async function POST(request: Request, ctx: RouteContext<"/api/viet-buoc/[id]">) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const lesson = findStepLesson((await ctx.params).id);
  if (!lesson) return fail(404, "Không tìm thấy bài viết này.");
  const { viec, step, texts } = input.body;
  if (viec === "mo") return Response.json({ at: await reopenSteps(input.user.id, lesson.id) });
  if (viec === "nop" && !texts.para.trim()) return fail(400, "Đoạn văn còn trống.");
  const at = await saveSteps(input.user.id, lesson.id, step, texts, viec === "nop");
  if (at === null) return fail(404, "Đoạn này đã nộp ở một cửa sổ khác. Tải lại trang để xem.");
  return Response.json({ at, ...(viec === "do" && { review: checkStep(lesson, step, texts) }), ...(viec === "nop" && { result: resultOf(lesson, texts) }) });
}
