import { CLIPS } from "@content/am-thanh.ts";
import { pronunciationClips } from "@content/phat-am.ts";
import { audioId, audioUrl } from "@/lib/audio-id.ts";
import { requireLearner } from "@/lib/page.ts";
import { PhatAmClient } from "./phat-am-client.tsx";

export const metadata = { title: "Phát âm 44 âm IPA" };

export default async function PhatAmPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireLearner();
  const { tab } = await searchParams;

  const clipSet = new Set(CLIPS);
  const audioMap: Record<string, string> = {};
  for (const lines of pronunciationClips()) {
    const id = audioId(lines);
    if (clipSet.has(id)) {
      const [voice, word] = lines[0];
      audioMap[`${voice}|${word}`] = audioUrl(lines);
    }
  }

  return <PhatAmClient audioMap={audioMap} initialTab={tab === "phan-biet" ? "phan-biet" : "bang"} />;
}
