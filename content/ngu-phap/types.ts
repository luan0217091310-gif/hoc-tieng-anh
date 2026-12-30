import type { Choice } from "../types.ts";

export const grammarLevels = ["A1", "A2", "B1", "B2", "C1"] as const;
export type Grammar = {
  slug: string;
  level: typeof grammarLevels[number];
  group: string;
  title: string;
  use: string;
  formula: string;
  parts: [english: string, role: string][];
  vi: string;
  example: [english: string, vi: string];
  pitfall: string;
  hint: string;
  practice: [sentence: string, options: Choice["options"], clue: string, reason: string][];
};
