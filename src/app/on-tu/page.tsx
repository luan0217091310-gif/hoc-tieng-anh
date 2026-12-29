import { redirect } from "next/navigation";
import { Cards } from "@/components/cards.tsx";
import { requireLearner } from "@/lib/page.ts";
import { countDueWords } from "@/lib/study.ts";
import { dueCards } from "@/lib/vocab.ts";

export const metadata = { title: "Ôn từ" };

export default async function CardsPage() {
  const { user } = await requireLearner();
  const [cards, due] = await Promise.all([dueCards(user.id), countDueWords(user.id)]);
  if (cards.length === 0) redirect("/on-lai");
  return <Cards initial={cards} more={due - cards.length} />;
}
