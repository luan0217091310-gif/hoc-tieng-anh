import { notFound } from "next/navigation";
import { Dictation } from "@/components/practice/dictation.tsx";
import { Done } from "@/components/practice/done.tsx";
import { requireLearner } from "@/lib/page.ts";
import { dictationLines, findSet, getPlace } from "@/lib/practice.ts";

export const metadata = { title: "Chép chính tả" };

export default async function DictationPage({ params }: PageProps<"/nghe-noi/[bo]/chep">) {
  const { user } = await requireLearner();
  const set = findSet((await params).bo);
  if (!set) notFound();
  const place = await getPlace(user.id, set.id, "chep");
  if (place.position >= set.lines.length) return <Done set={set} mode="chep" lines={place.lines} />;
  return <Dictation setId={set.id} title={`Chép chính tả: ${set.title}`} lines={dictationLines(set)} start={place.position} />;
}
