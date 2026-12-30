import { notFound } from "next/navigation";
import { ListenLoop } from "@/components/word/listen-loop.tsx";
import { requireLearner } from "@/lib/page.ts";
import { listWords } from "@/lib/vocab.ts";
import { findSetFor, MINE, wordCard } from "@/lib/word-play.ts";
import { sets } from "@/lib/word-sets.ts";

export const metadata = { title: "Nghe nối tiếp" };

export default async function ListenPage({ searchParams }: { searchParams: Promise<{ bo?: string }> }) {
  const { user } = await requireLearner();
  const { bo } = await searchParams;
  const setId = typeof bo === "string" && bo.trim() ? bo.trim() : MINE;

  if (setId === MINE) {
    const mine = await listWords(user.id);
    return <ListenLoop title="Từ của tôi" back="/tu-vung/cua-toi" cards={mine.map(wordCard)} />;
  }

  const found = (await findSetFor(user.id, setId)) ?? (setId === "mac-dinh" ? sets[0] : undefined);
  if (!found) notFound();
  return <ListenLoop title={found.name} back={`/tu-vung/${found.id}`} cards={found.words.map(wordCard)} />;
}
