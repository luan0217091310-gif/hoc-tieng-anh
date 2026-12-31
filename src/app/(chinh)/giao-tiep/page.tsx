import { CLIPS } from "@content/am-thanh.ts";
import { phrasePackClips } from "@content/cum-tu.ts";
import { communicationClips } from "@content/giao-tiep.ts";
import { audioId, audioUrl } from "@/lib/audio-id.ts";
import { requireLearner } from "@/lib/page.ts";
import { GiaoTiepClient } from "./giao-tiep-client.tsx";

export const metadata = { title: "Giao tiếp, cụm từ và thành ngữ" };

export default async function GiaoTiepPage({ searchParams }: PageProps<"/giao-tiep">) {
  await requireLearner();
  const { tinhhuong } = await searchParams;

  const clipSet = new Set(CLIPS);
  const audioMap: Record<string, string> = {};
  for (const lines of [...communicationClips(), ...phrasePackClips()]) {
    const id = audioId(lines);
    if (clipSet.has(id)) {
      const [voice, text] = lines[0];
      audioMap[`${voice}|${text}`] = audioUrl(lines);
    }
  }

  return <GiaoTiepClient audioMap={audioMap} first={typeof tinhhuong === "string" ? tinhhuong : undefined} />;
}
