import { notFound } from "next/navigation";
import { Done } from "@/components/practice/done.tsx";
import { Shadow } from "@/components/practice/shadow.tsx";
import { voiceKit } from "@/lib/kho.ts";
import { requireLearner } from "@/lib/page.ts";
import { findSet, getPlace, shadowLines } from "@/lib/practice.ts";

export const metadata = { title: "Nói theo" };

export default async function ShadowPage({ params }: PageProps<"/nghe-noi/[bo]/noi">) {
  const { user } = await requireLearner();
  const set = findSet((await params).bo);
  if (!set) notFound();
  const place = await getPlace(user.id, set.id, "noi");
  if (place.position >= set.lines.length) return <Done set={set} mode="noi" lines={place.lines} />;
  return <Shadow owner={user.id} setId={set.id} title={`Nói theo: ${set.title}`} lines={shadowLines(set)} start={place.position} kit={voiceKit()} />;
}
