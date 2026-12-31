import { redirect } from "next/navigation";
import { MakeSentences } from "@/components/word/sentence.tsx";
import { countToUse, sentenceOf, wordCard, wordsToUse } from "@/lib/dat-cau.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Đặt câu" };

/** `?tu=` mở thẳng một từ: từ chưa có câu thì đứng đầu lượt, từ đã có câu thì chỉ sửa câu đó. */
export default async function SentencePage({ searchParams }: PageProps<"/dat-cau">) {
  const { user } = await requireLearner();
  const { tu } = await searchParams;
  const [list, ready, one] = await Promise.all([wordsToUse(user.id), countToUse(user.id), typeof tu === "string" ? wordCard(user.id, tu) : null]);
  const old = one && await sentenceOf(user.id, one.word);
  if (one && old) return <MakeSentences who={user.id} cards={[one]} old={old} more={0} />;
  const rest = list.filter((c) => c.word !== one?.word), cards = one ? [one, ...rest].slice(0, Math.max(1, list.length)) : list;
  if (cards.length === 0) redirect("/tu-vung/cua-toi#cau-cua-ban");
  return <MakeSentences who={user.id} cards={cards} more={Math.max(0, ready - cards.length)} />;
}
