import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { SOUNDS } from "@/lib/pronounce.ts";
import { findSet, saveLine } from "@/lib/practice.ts";

/** Ghi lại kết quả nói theo do trình duyệt tự chấm. Chỉ nhận con số và tên âm, không nhận tiếng. */
const schema = z.object({
  set: z.string().max(60), line: z.number().int().min(0),
  score: z.number().min(0).max(1).nullable(), weak: z.array(z.string().refine((s) => Object.hasOwn(SOUNDS, s))).max(20),
});

export async function POST(request: Request) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const { line, score, weak } = input.body;
  const set = findSet(input.body.set);
  if (!set?.lines[line]) return fail(404, "Câu này không còn trong bộ.");
  await saveLine(input.user.id, set, "noi", line, { score, ...(weak.length ? { weak } : {}) });
  return Response.json({ ok: true });
}
