import { CLIPS } from "@content/am-thanh.ts";
import { pronunciationClips } from "@content/phat-am.ts";
import { audioId, audioUrl } from "@/lib/audio-id.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAdvancedPronunciationData } from "@/lib/phat-am.ts";
import { PhatAmClient, type PhatAmTab } from "./phat-am-client.tsx";

export const metadata = { title: "Phát âm: 44 âm, nối âm và ngữ điệu" };

const TABS: PhatAmTab[] = ["bang", "phan-biet", "noi-am", "trong-am", "ngu-dieu"];

export default async function PhatAmPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireLearner();
  const { tab } = await searchParams;

  const clipSet = new Set(CLIPS);
  const audioMap: Record<string, string> = {};
  for (const lines of pronunciationClips()) {
    if (lines.length !== 1) continue;
    const id = audioId(lines);
    if (clipSet.has(id)) {
      const [voice, word] = lines[0];
      audioMap[`${voice}|${word}`] = audioUrl(lines);
    }
  }

  const initialTab: PhatAmTab = TABS.includes(tab as PhatAmTab) ? (tab as PhatAmTab) : "bang";
  const advanced = getAdvancedPronunciationData();

  return <PhatAmClient audioMap={audioMap} advanced={advanced} initialTab={initialTab} />;
}
