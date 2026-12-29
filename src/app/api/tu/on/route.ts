import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { answerCard } from "@/lib/vocab.ts";

export async function POST(request: Request) {
  const input = await readBody(request, z.object({ word: z.string().min(1).max(60), remembered: z.boolean() }));
  if (input instanceof Response) return input;
  const result = await answerCard(input.user.id, input.body.word, input.body.remembered);
  return result ? Response.json(result) : fail(404, "Từ này không còn trong bộ từ của bạn.");
}
