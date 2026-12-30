import { ANNA } from "./video/phim-anna.ts";
import { IDIOMS } from "./video/thanh-ngu.ts";
import { NEWS } from "./video/tin-tuc.ts";
import { SOUNDS } from "./video/phat-am.ts";
import { TALKS } from "./video/tro-chuyen.ts";
import type { VideoLesson } from "./video/kieu.ts";

export const VIDEOS: VideoLesson[] = [...ANNA, ...IDIOMS, ...TALKS, ...SOUNDS, ...NEWS];

export const findVideo = (slug: string): VideoLesson | undefined => VIDEOS.find((v) => v.slug === slug);
