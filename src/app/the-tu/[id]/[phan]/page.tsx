import { notFound } from "next/navigation";
import { Flash } from "@/components/word/flash.tsx";
import { StartPlay } from "@/components/word/start-play.tsx";
import { requireLearner } from "@/lib/page.ts";
import { roundTitle, wordCard } from "@/lib/word-play.ts";
import { findSet, partsOf } from "@/lib/word-sets.ts";

export const metadata = { title: "Thẻ từ có hình" };

export default async function FlashPage({ params }: PageProps<"/the-tu/[id]/[phan]">) {
  await requireLearner();
  const { id, phan } = await params;
  const set = findSet(id) ?? notFound();
  const part = partsOf(set).find((p) => String(p.number) === phan) ?? notFound();
  return (
    <Flash cards={part.words.map(wordCard)} title={roundTitle(set.id, part.number)} place={`${set.id}/${part.number}`} back={`/tu-vung/${set.id}`}>
      <StartPlay set={set.id} part={part.number} className="nut nut-chinh">Luyện {part.words.length} từ này</StartPlay>
    </Flash>
  );
}
