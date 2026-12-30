import { normalize } from "./grade.ts";

/** Một mảnh của câu đúng sau khi so với câu người học chép. `said` là chữ người học đã viết ở chỗ đó. */
export type DiffPart =
  | { kind: "ok"; text: string }
  | { kind: "wrong"; text: string; said: string }
  | { kind: "missing"; text: string }
  | { kind: "extra"; said: string };
export type Diff = { parts: DiffPart[]; /** 0–1 */ score: number };

type Word = { word: string; token: number };
const split = (text: string) => text.trim().split(/\s+/).filter(Boolean);
/** Một chữ có thể bung thành nhiều từ ("I'll" là "I will"), nên nhớ từng từ thuộc chữ nào. */
const words = (tokens: string[]): Word[] => tokens.flatMap((t, token) => normalize(t).split(" ").filter(Boolean).map((word) => ({ word, token })));

/** Hai chữ giống nhau bao nhiêu, để ghép "meeting" với "meetings" chứ không ghép với chữ bên cạnh. */
function likeness(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}

/** So câu chép với câu đúng: chữ nào đúng, sai, thiếu, thừa. */
export function diffWords(right: string, given: string): Diff {
  const rightTokens = split(right), givenTokens = split(given);
  const a = words(rightTokens), b = words(givenTokens);
  const swap = (i: number, j: number) => (a[i].word === b[j].word ? 0 : 1.9 - 0.9 * likeness(a[i].word, b[j].word));
  const cost = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length; i >= 0; i--)
    for (let j = b.length; j >= 0; j--) {
      if (i === a.length && j === b.length) continue;
      cost[i][j] = Math.min(
        i < a.length && j < b.length ? swap(i, j) + cost[i + 1][j + 1] : Infinity,
        i < a.length ? 1 + cost[i + 1][j] : Infinity,
        j < b.length ? 1 + cost[i][j + 1] : Infinity,
      );
    }

  const total = rightTokens.map(() => 0), hit = rightTokens.map(() => 0);
  const said = rightTokens.map(() => new Set<number>());
  const before = new Map<number, Set<number>>();
  a.forEach((w) => total[w.token]++);
  let i = 0, j = 0, matched = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && cost[i][j] === swap(i, j) + cost[i + 1][j + 1]) {
      if (a[i].word === b[j].word) { hit[a[i].token]++; matched++; }
      said[a[i].token].add(b[j].token);
      i++; j++;
    } else if (i < a.length && cost[i][j] === 1 + cost[i + 1][j]) i++;
    else {
      const at = i < a.length ? a[i].token : rightTokens.length;
      before.set(at, (before.get(at) ?? new Set()).add(b[j].token));
      j++;
    }
  }

  const used = new Set(said.flatMap((s) => [...s]));
  const text = (tokens: Iterable<number>) => [...tokens].map((t) => givenTokens[t]).join(" ");
  const extras = (at: number): DiffPart[] => {
    const list = [...(before.get(at) ?? [])].filter((t) => !used.has(t));
    return list.length ? [{ kind: "extra", said: text(list) }] : [];
  };
  const parts = rightTokens.flatMap((token, t): DiffPart[] => [
    ...extras(t),
    total[t] === hit[t] ? { kind: "ok", text: token } : said[t].size ? { kind: "wrong", text: token, said: text(said[t]) } : { kind: "missing", text: token },
  ]);
  return { parts: [...parts, ...extras(rightTokens.length)], score: a.length ? matched / Math.max(a.length, b.length) : 0 };
}
