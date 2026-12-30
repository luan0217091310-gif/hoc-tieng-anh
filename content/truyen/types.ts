export const levels = ["A1", "A2", "B1", "B2", "C1"] as const;
export type Story = {
  slug: string;
  level: typeof levels[number];
  collection: string;
  origin: string;
  en: string;
  vi: string;
  paras: [en: string, vi: string][];
  vocab: [word: string, meaning: string][];
  questions: [question: string, answer: string, other: string, last: string, why: string][];
};
