import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { checkDiary, diaryPrompt, saveDiary } from "@/lib/nhat-ky.ts";

const line = z.string().max(400);
/** luu: giữ nháp. do: giữ nháp rồi dò lỗi. cat: cất vào sổ. */
const schema = z.object({ viec: z.enum(["luu", "do", "cat"]), id: z.uuid(), prompt: z.string().refine((p) => !!diaryPrompt(p)), lines: z.tuple([line, line, line]) });

export async function POST(request: Request) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const { viec, ...page } = input.body;
  if (viec === "cat" && !page.lines.some((l) => l.trim())) return fail(400, "Trang này còn trống. Viết một câu rồi cất cũng được.");
  const at = await saveDiary(input.user.id, page, viec === "cat");
  if (at === null) return fail(404, "Không tìm thấy trang nhật ký này.");
  return Response.json({ at, ...(viec === "do" && { review: checkDiary(page.lines) }) });
}
