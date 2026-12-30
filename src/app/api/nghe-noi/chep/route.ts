import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { checkDictation, findSet } from "@/lib/practice.ts";

/** Chấm một câu chép. Gửi chữ trống là xin xem câu đúng. */
export async function POST(request: Request) {
  const input = await readBody(request, z.object({ set: z.string().max(60), line: z.number().int().min(0), text: z.string().max(600) }));
  if (input instanceof Response) return input;
  const set = findSet(input.body.set);
  if (!set?.lines[input.body.line]) return fail(404, "Câu này không còn trong bộ.");
  return Response.json(await checkDictation(input.user.id, set, input.body.line, input.body.text));
}
