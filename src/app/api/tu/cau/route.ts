import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { checkSentence, MAX_SENTENCE, saveSentence, wordCard } from "@/lib/dat-cau.ts";

/** `luu` là lưu câu, không có thì chỉ dò lỗi và gợi ý. */
export async function POST(request: Request) {
  const input = await readBody(request, z.object({ word: z.string().min(1).max(60), text: z.string().trim().min(1).max(MAX_SENTENCE), luu: z.boolean().optional() }));
  if (input instanceof Response) return input;
  const { word, text, luu = false } = input.body;
  const target = await wordCard(input.user.id, word);
  if (!target) return fail(404, "Từ này không còn trong bộ từ của bạn.");
  if (luu) await saveSentence(input.user.id, word, text);
  return Response.json({ review: checkSentence(target, text, luu) });
}
