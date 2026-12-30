import type { Line } from "../types.ts";
import { samples } from "./samples.ts";
import { more } from "./more.ts";
import { tales } from "./tales.ts";

export const stories = [...samples, ...more, ...tales].sort((a, b) => a.level.localeCompare(b.level));
export const narration = (text: string): Line[] => [["W", text]];
