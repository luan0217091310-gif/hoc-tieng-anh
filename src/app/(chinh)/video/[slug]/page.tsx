import Link from "@/components/di.tsx";
import { notFound } from "next/navigation";
import { findVideo, VIDEOS } from "@content/video.ts";
import { Quiz } from "@/components/quiz.tsx";
import { VideoPlayer } from "@/components/video/video-player.tsx";
import { requireLearner } from "@/lib/page.ts";
import { hasPosterFile, hasVideoFile, videoProgress } from "@/lib/video-store.ts";
import { answer, redo } from "../actions.ts";

export async function generateMetadata({ params }: PageProps<"/video/[slug]">) {
  const video = findVideo((await params).slug);
  return { title: video ? `Video: ${video.title}` : "Không tìm thấy video" };
}

export default async function VideoDetailPage({ params }: PageProps<"/video/[slug]">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  const video = findVideo(slug) ?? notFound();
  const row = (await videoProgress.progress(user.id)).find((r) => r.slug === slug);
  const { questions: _, ...shown } = video;
  const group = VIDEOS.filter((v) => v.group === video.group);
  const following = group[group.indexOf(video) + 1];

  return (
    <VideoPlayer video={shown} start={row?.seconds ?? 0} hasFile={hasVideoFile(slug)} hasPoster={hasPosterFile(slug)}>
      <Quiz slug={slug} questions={videoProgress.questions(slug)} initial={videoProgress.results(slug, row?.answers)} answer={answer} redo={redo} />
      {following && <p className="mt-6">Video kế trong nhóm: <Link prefetch={false} className="noi" href={`/video/${following.slug}`}>{following.title}</Link></p>}
    </VideoPlayer>
  );
}
