import "server-only";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { findVideo } from "@content/video.ts";
import { mediaProgress } from "@/lib/media-progress.ts";

export const videoProgress = mediaProgress("video_progress", "video/", (slug) => {
  const v = findVideo(slug);
  return v && { questions: v.questions, seconds: v.durationSec };
});

function videoDir(): string | null {
  const dir = process.env.KHO_DIR?.trim();
  if (!dir) return null;
  return path.join(dir, "video");
}

export function videoFilePath(slug: string): string | null {
  const video = findVideo(slug);
  if (!video) return null;
  const dir = videoDir();
  if (!dir) return null;
  const full = path.join(dir, `${video.slug}.webm`);
  return existsSync(full) ? full : null;
}

export function posterFilePath(slug: string): string | null {
  const video = findVideo(slug);
  if (!video) return null;
  const dir = videoDir();
  if (!dir) return null;
  const full = path.join(dir, `${video.slug}.webp`);
  return existsSync(full) ? full : null;
}

export function hasVideoFile(slug: string): boolean {
  return videoFilePath(slug) !== null;
}

export function hasPosterFile(slug: string): boolean {
  return posterFilePath(slug) !== null;
}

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
