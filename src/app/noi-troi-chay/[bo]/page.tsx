import { notFound } from "next/navigation";
import { topics } from "@content/noi-ba-lan.ts";
import { questions } from "@content/phan-xa.ts";
import { SpeakingRound } from "@/components/fluency/round.tsx";
import { QUICK_TIMES } from "@/lib/fluency.ts";
import { FLUENCY } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { audioUrl } from "@/lib/audio-id.ts";

export const metadata = { title: FLUENCY.title };

export default async function Speak({ params, searchParams }: PageProps<"/noi-troi-chay/[bo]">) {
  const { user } = await requireLearner();
  const { bo } = await params;
  const { giay } = await searchParams;
  const topic = topics.find((t) => t.id === bo);
  const audio = Object.fromEntries(questions.filter((q) => q.level === bo).map((q) => [q.id, audioUrl([q.prompt])]));
  if (!topic && !Object.keys(audio).length) notFound();
  const limit = QUICK_TIMES.find((s) => String(s) === giay) ?? 8;
  return <SpeakingRound key={bo} owner={user.id} set={bo} audio={audio} topic={topic} limit={limit} />;
}
