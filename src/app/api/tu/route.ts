import { z } from "zod";
import { checkRate, fail, readBody } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { hasWord, saveWord } from "@/lib/vocab.ts";
import { lookup } from "@/lib/words.ts";

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại nhé.");
  const limited = checkRate(user.id);
  if (limited) return limited;
  const info = lookup(new URL(request.url).searchParams.get("tu") ?? "");
  return info ? Response.json({ ...info, saved: await hasWord(user.id, info.word) }) : fail(404, "Từ này chưa có trong từ điển của trang.");
}

export async function POST(request: Request) {
  const input = await readBody(request, z.object({ word: z.string().min(1).max(40), sentence: z.string().max(400) }));
  if (input instanceof Response) return input;
  return (await saveWord(input.user.id, input.body.word, input.body.sentence)) ? Response.json({ saved: true }) : fail(404, "Từ này chưa có trong từ điển của trang.");
}
