import type { Item } from "../../content/types.ts";

const UNITS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" ");

function numberWords(n: number): string {
  if (n < 20) return UNITS[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ` ${UNITS[n % 10]}` : "");
  if (n < 1000) return `${UNITS[Math.floor(n / 100)]} hundred${n % 100 ? ` ${numberWords(n % 100)}` : ""}`;
  return String(n);
}

const AMERICAN: Record<string, string> = {
  neighbour: "neighbor", neighbours: "neighbors", apologise: "apologize", realise: "realize", colour: "color",
  favourite: "favorite", travelled: "traveled", cancelled: "canceled", organise: "organize", centre: "center",
  gonna: "going to", wanna: "want to", ok: "okay",
};

/** Đưa hai cách viết cùng nghĩa về một dạng: chữ thường, bỏ dấu câu, bung viết gọn, số thành chữ, Anh thành Mỹ. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘`]/g, "'")
    .replace(/\bwon't\b/g, "will not")
    .replace(/\bcan't\b|\bcannot\b/g, "can not")
    .replace(/n't\b/g, " not")
    .replace(/\blet's\b/g, "let us")
    .replace(/\b(it|that|what|where|who|there|here|he|she|how)'s\b/g, "$1 is")
    .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/'d\b/g, " would")
    .replace(/'/g, "")
    .replace(/(\d+)\s*%/g, "$1 percent").replace(/\bper cent\b/g, "percent")
    .replace(/(\d{1,2}):00\b/g, "$1").replace(/(\d{1,2}):(\d{2})\b/g, "$1 $2")
    .replace(/\d+/g, (d) => ` ${numberWords(Number(d))} `)
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/).filter(Boolean).map((w) => AMERICAN[w] ?? w).join(" ");
}

export type WordMark = { text: string; ok: boolean };

/** Dóng từng chữ của câu mẫu với câu người học, theo dãy con chung dài nhất. */
export function compareWords(target: string, given: string): { marks: WordMark[]; matched: number; total: number; extra: number } {
  const tokens = target.split(/\s+/).filter(Boolean);
  const words: { word: string; token: number }[] = [];
  tokens.forEach((t, token) => normalize(t).split(" ").filter(Boolean).forEach((word) => words.push({ word, token })));
  const said = normalize(given).split(" ").filter(Boolean);

  const lcs = Array.from({ length: words.length + 1 }, () => new Array<number>(said.length + 1).fill(0));
  for (let i = words.length - 1; i >= 0; i--)
    for (let j = said.length - 1; j >= 0; j--)
      lcs[i][j] = words[i].word === said[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);

  const missed = new Set<number>();
  let i = 0, j = 0;
  while (i < words.length) {
    if (j < said.length && words[i].word === said[j]) { i++; j++; }
    else if (j < said.length && lcs[i][j + 1] >= lcs[i + 1][j]) j++;
    else { missed.add(words[i].token); i++; }
  }
  const matched = lcs[0][0];
  return { marks: tokens.map((text, t) => ({ text, ok: !missed.has(t) })), matched, total: words.length, extra: said.length - matched };
}

/** Câu trả lời đã được máy chủ đưa về thứ tự gốc. */
export type Given =
  | { kind: "choice"; index: number }
  | { kind: "text"; text: string }
  | { kind: "speech"; heard: string[] }
  | { kind: "unknown" }
  | { kind: "skip" };

export type Graded = {
  /** null: không chấm (người học bỏ qua vì máy không nghe được). */
  correct: boolean | null;
  score: number;
  marks?: WordMark[];
  /** Chỉ lệch đúng một chữ so với đáp án gần nhất. */
  near?: boolean;
  heard?: string;
};

const DICTATION_PASS = 0.85;
const READ_PASS = 0.75;
const WRONG: Graded = { correct: false, score: 0 };

const best = <T,>(list: T[], value: (x: T) => number) => list.reduce((a, b) => (value(b) > value(a) ? b : a));

function gradeText(answers: string[], text: string): Graded {
  const given = normalize(text);
  if (!given) return WRONG;
  if (answers.some((a) => normalize(a) === given)) return { correct: true, score: 1 };
  const closest = best(answers.map((a) => compareWords(a, text)), (c) => c.matched / Math.max(c.total, c.matched + c.extra));
  return { correct: false, score: 0, marks: closest.marks, near: Math.max(closest.total - closest.matched, closest.extra) === 1 };
}

export function grade(item: Item, given: Given): Graded {
  if (given.kind === "skip") return { correct: null, score: 0 };
  // Bài nói, bài viết tự do không có một đáp án: việc góp ý nằm ở rules.ts và ai.ts.
  if (item.kind === "speak" || item.kind === "compose" || item.kind === "talk") return { correct: null, score: 0 };
  if (given.kind === "unknown") return WRONG;

  switch (item.kind) {
    case "choice": case "hear":
      return given.kind === "choice" && given.index === 0 ? { correct: true, score: 1 } : WRONG;

    case "order":
      return given.kind === "text" ? gradeText([item.chunks.join(" "), ...(item.alt ?? [])], given.text) : WRONG;

    case "write": {
      if (given.kind !== "text") return WRONG;
      const whole = item.given.includes("___") ? item.answers.map((a) => item.given.replace("___", a)) : [];
      return gradeText([...item.answers, ...whole], given.text);
    }

    case "dictation": {
      if (given.kind !== "text") return WRONG;
      const c = compareWords(item.say[1], given.text);
      const score = c.matched / Math.max(c.total, c.matched + c.extra);
      return { correct: score >= DICTATION_PASS, score, marks: c.marks };
    }

    case "read": {
      if (given.kind !== "speech" || given.heard.length === 0) return WRONG;
      const top = best(given.heard.map((heard) => ({ heard, c: compareWords(item.text, heard) })), (x) => x.c.matched);
      const score = top.c.matched / top.c.total;
      return { correct: score >= READ_PASS, score, marks: top.c.marks, heard: top.heard };
    }

    case "say": {
      if (given.kind !== "speech" || given.heard.length === 0) return WRONG;
      const hits = (heard: string) => {
        const text = ` ${normalize(heard)} `;
        return item.must.filter((group) => group.some((phrase) => text.includes(` ${normalize(phrase)} `))).length;
      };
      const heard = best(given.heard, hits);
      const score = hits(heard) / item.must.length;
      return { correct: score === 1, score, heard };
    }
  }
}

/** Xáo trộn ổn định: cùng `seed` thì luôn ra cùng thứ tự, nên thoát ra vào lại câu hỏi không đổi chỗ. */
export function mixed(length: number, seed: string): number[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const random = () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const list = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** Như trên nhưng không bao giờ giữ nguyên thứ tự gốc. Chỉ dùng cho câu xếp cụm, vì với đáp án thì nó làm lệch chỗ câu đúng. */
export function shuffled(length: number, seed: string): number[] {
  const list = mixed(length, seed);
  if (length > 1 && list.every((v, i) => v === i)) list.push(list.shift()!);
  return list;
}
