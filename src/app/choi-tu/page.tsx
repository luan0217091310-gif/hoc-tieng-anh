import Link from "@/components/di.tsx";
import { redirect } from "next/navigation";
import { PlayRound } from "@/components/word/play.tsx";
import { StartPlay } from "@/components/word/start-play.tsx";
import { requireLearner } from "@/lib/page.ts";
import { currentRound, findSetFor, MINE } from "@/lib/word-play.ts";
import { partsOf } from "@/lib/word-sets.ts";

export const metadata = { title: "Luyện từ" };

export default async function PlayPage() {
  const { user } = await requireLearner();
  const round = (await currentRound(user.id)) ?? redirect("/tu-vung");
  const set = await findSetFor(user.id, round.setId);
  const following = set && round.part > 0 && round.part < partsOf(set).length ? round.part + 1 : 0;
  return (
    <PlayRound round={round} back={round.setId === MINE ? "/tu-vung/cua-toi" : `/tu-vung/${round.setId}`}
      next={following
        ? <Link href={`/the-tu/${round.setId}/${following}`} className="nut nut-phan nut-to">Học phần {following}</Link>
        : <StartPlay set={round.setId} part={round.part} play={round.play} className="nut nut-phan nut-to">Chơi lượt nữa</StartPlay>} />
  );
}
