import { checkRate, fail } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { lookupFull, searchDictionary } from "@/lib/dict-store.ts";
import { hasWord } from "@/lib/vocab.ts";

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại nhé.");
  const limited = checkRate(user.id);
  if (limited) return limited;

  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  if (!q) return Response.json({ entry: null, suggestions: [] });

  const [entry, suggestions] = await Promise.all([lookupFull(q), searchDictionary(q, 14)]);
  const saved = entry ? await hasWord(user.id, entry.word) : false;
  return Response.json({ entry: entry ? { ...entry, saved } : null, suggestions });
}
