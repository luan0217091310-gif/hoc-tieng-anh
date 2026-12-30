import { dictionary as cmu } from "cmu-pronouncing-dictionary";
import type { WordSounds } from "./pronounce.ts";

/* Câu mẫu đổi thành các âm cần đọc, lấy từ từ điển CMU (giọng Mỹ). Chỉ dùng ở máy chủ vì từ điển nặng. */

/** Từ chức năng thường đọc lướt trong câu. Đọc mạnh hay đọc lướt đều đúng. */
const WEAK: Record<string, string> = {
  a: "AX", an: "AX N", the: "DH AX,DH IX", to: "T AX,T UW", and: "AX N D,AX N,AE N", of: "AX V,AX", for: "F ER", from: "F R AX M", at: "AX T", as: "AX Z",
  or: "ER", can: "K AX N", could: "K AX D", would: "W AX D", should: "SH AX D", must: "M AX S T,M AX S", have: "AX V,HH AX V", has: "AX Z,HH AX Z", had: "AX D,HH AX D",
  are: "ER", was: "W AX Z", were: "W ER", been: "B IH N", than: "DH AX N", that: "DH AX T", them: "DH AX M,AX M", his: "IH Z", her: "ER,HH ER", him: "IH M",
  you: "Y AX,Y UW", your: "Y ER", our: "AA R", us: "AX S", some: "S AX M", but: "B AX T", just: "JH AX S T,JH AX S", do: "D AX,D UW", does: "D AX Z", am: "AX M", will: "AX L,W AX L",
};

/** Bỏ dấu nhấn của từ điển CMU; âm không nhấn gom về hai âm yếu. */
export const plainSounds = (phones: string[]) => phones.map((s) => (s === "AH0" || s === "IH0" ? "AX" : s === "IY0" ? "IX" : s.replace(/\d/, "")));
/** Vài mục trong từ điển có ghi chú sau dấu #. */
const strip = (raw: string) => plainSounds(raw.split("#")[0].trim().split(/\s+/));
const dict = cmu as Record<string, string>;

/** Mọi cách đọc của một từ. null khi từ điển không có. */
export function waysOf(word: string): string[][] | null {
  const w = word.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z']+|[^a-z']+$/g, "");
  if (!w) return null;
  const found = [dict[w], ...[2, 3, 4].map((n) => dict[`${w}(${n})`])].filter(Boolean).map(strip);
  if (found.length === 0) return null;
  const all = [...found, ...(WEAK[w]?.split(",").map((s) => s.split(" ")) ?? [])];
  return [...new Map(all.map((a) => [a.join(" "), a])).values()];
}

/** Tách câu thành từng từ kèm âm. Từ có gạch nối tính theo từng phần. */
export function soundsOf(text: string): WordSounds[] {
  return text.split(/\s+/).filter((t) => /[A-Za-z]/.test(t)).map((text) => {
    const parts = text.split("-").map(waysOf);
    if (parts.some((p) => !p)) throw new Error(`Từ điển phát âm chưa có: ${text}`);
    return { text, ways: parts.reduce<string[][]>((all, p) => all.flatMap((a) => p!.map((b) => [...a, ...b])).slice(0, 8), [[]]) };
  });
}
