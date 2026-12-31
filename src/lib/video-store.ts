import "server-only";
import { statSync } from "node:fs";
import { findVideo } from "@content/video.ts";
import { khoPath, khoUrl } from "@/lib/kho.ts";
import { mediaProgress } from "@/lib/media-progress.ts";

export const videoProgress = mediaProgress("video_progress", "video/", (slug) => {
  const v = findVideo(slug);
  return v && { questions: v.questions, seconds: v.durationSec };
});

const stored = (slug: string, ext: "webm" | "webp") => (findVideo(slug) ? khoPath("video", `${slug}.${ext}`) : null);

export const videoFilePath = (slug: string) => stored(slug, "webm");
export const posterFilePath = (slug: string) => stored(slug, "webp");

/** Địa chỉ để phát video và hiện ảnh bìa, null khi không có tệp. */
export const videoUrl = (slug: string) => khoUrl("video", `${slug}.webm`) ?? (videoFilePath(slug) && `/api/video/${slug}`);
export const posterUrl = (slug: string) => khoUrl("video", `${slug}.webp`) ?? (posterFilePath(slug) && `/api/video/${slug}/poster`);

export type ByteRange = { start: number; end: number };

/** Đọc header HTTP `Range: bytes=start-end` để phát video tua mượt (206 Partial Content). */
export function parseByteRange(header: string | null, totalSize: number): ByteRange | "invalid" | null {
  if (!header || totalSize <= 0) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m) return "invalid";
  const [, rawStart, rawEnd] = m;
  if (!rawStart && !rawEnd) return "invalid";
  let start: number;
  let end: number;
  if (!rawStart) {
    const suffix = Number(rawEnd);
    if (!Number.isFinite(suffix) || suffix <= 0) return "invalid";
    start = Math.max(0, totalSize - suffix);
    end = totalSize - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd ? Math.min(totalSize - 1, Number(rawEnd)) : totalSize - 1;
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= totalSize || end < start) {
    return "invalid";
  }
  return { start, end };
}

export function videoFileSize(filePath: string): number {
  return statSync(filePath).size;
}
