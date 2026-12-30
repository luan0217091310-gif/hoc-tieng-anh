import { notFound } from "next/navigation";
import { findVideo } from "@content/video.ts";
import { VideoPlayer } from "@/components/video/video-player.tsx";
import { requireLearner } from "@/lib/page.ts";
import { hasPosterFile, hasVideoFile } from "@/lib/video-store.ts";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const video = findVideo(slug);
  return { title: video ? `Video: ${video.title}` : "Không tìm thấy video" };
}

export default async function VideoDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireLearner();
  const { slug } = await params;
  const video = findVideo(slug) ?? notFound();

  return (
    <VideoPlayer
      video={video}
      hasFile={hasVideoFile(video.slug)}
      hasPoster={hasPosterFile(video.slug)}
    />
  );
}
