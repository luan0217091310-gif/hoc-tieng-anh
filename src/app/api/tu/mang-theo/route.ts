import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { answerAway, cardsToCarry } from "@/lib/vocab.ts";

export async function GET() {
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại rồi tải thẻ.");
  return Response.json({ owner: user.id, cards: await cardsToCarry(user.id) }, { headers: { "Cache-Control": "no-store" } });
}

const body = z.object({ owner: z.string().max(60), replies: z.array(z.object({ word: z.string().min(1).max(60), remembered: z.boolean(), at: z.number().int().positive() })).min(1).max(200) });

export async function POST(request: Request) {
  const input = await readBody(request, body);
  if (input instanceof Response) return input;
  if (input.body.owner !== input.user.id) return fail(409, "Thẻ này thuộc tài khoản khác.");
  return Response.json({ saved: await answerAway(input.user.id, input.body.replies) });
}
