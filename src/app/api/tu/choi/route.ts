import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { answerPlay, playHint } from "@/lib/word-play.ts";

const body = z.union([z.object({ id: z.string().length(12), answer: z.string().min(1).max(80) }), z.object({ id: z.string().length(12), hint: z.literal(true) })]);

export async function POST(request: Request) {
  const input = await readBody(request, body);
  if (input instanceof Response) return input;
  const gone = () => fail(404, "Lượt này không còn mở. Bạn về trang Từ vựng rồi mở lại nhé.");
  if ("hint" in input.body) {
    const hint = await playHint(input.user.id, input.body.id);
    return hint ? Response.json({ hint }) : gone();
  }
  const result = await answerPlay(input.user.id, input.body.id, input.body.answer);
  return result ? Response.json(result) : gone();
}
