import { dictionary as cmu } from "cmu-pronouncing-dictionary";
import { DICTIONARY, IRREGULAR, POS } from "../../content/tu-dien.ts";

const SOUND: Record<string, string> = {
  AA: "ɑː", AE: "æ", AH: "ʌ", AO: "ɔː", AW: "aʊ", AY: "aɪ", EH: "e", ER: "ɜːr", EY: "eɪ", IH: "ɪ", IY: "iː", OW: "oʊ", OY: "ɔɪ", UH: "ʊ", UW: "uː",
  B: "b", CH: "tʃ", D: "d", DH: "ð", F: "f", G: "ɡ", HH: "h", JH: "dʒ", K: "k", L: "l", M: "m", N: "n", NG: "ŋ", P: "p", R: "r", S: "s", SH: "ʃ",
  T: "t", TH: "θ", V: "v", W: "w", Y: "j", Z: "z", ZH: "ʒ",
};
/** Các cụm phụ âm đứng đầu âm tiết được, để đặt dấu nhấn đúng chỗ. */
const ONSETS = new Set("P R,P L,B R,B L,T R,T W,D R,K R,K L,K W,G R,G L,F R,F L,TH R,SH R,S P,S T,S K,S M,S N,S L,S W,S P R,S T R,S K R,S K W,S P L,HH Y,K Y,F Y,M Y,P Y,B Y,V Y".split(",").map((s) => s.trim()));

/** Phiên âm giọng Mỹ từ từ điển CMU. */
export function ipa(word: string): string | null {
  const raw = (cmu as Record<string, string>)[word.toLowerCase()];
  if (!raw) return null;
  const sounds = raw.split(" ").map((s) => ({ base: s.replace(/\d/, ""), stress: s.match(/\d/)?.[0] }));
  const vowels = sounds.filter((s) => s.stress !== undefined).length;
  const out = sounds.map((s) => (s.stress === "0" && s.base === "AH" ? "ə" : s.stress === "0" && s.base === "ER" ? "ər" : s.stress === "0" && s.base === "IY" ? "i" : SOUND[s.base]));
  if (vowels > 1)
    for (let i = sounds.length - 1; i >= 0; i--) {
      if (sounds[i].stress !== "1" && sounds[i].stress !== "2") continue;
      let start = i;
      while (start > 0 && sounds[start - 1].stress === undefined) {
        const cluster = sounds.slice(start - 1, i).map((s) => s.base).join(" ");
        if (start - 1 < i - 1 && !ONSETS.has(cluster) && start - 1 !== 0) break;
        if (sounds[start - 1].base === "NG") break;
        start--;
      }
      out[start] = (sounds[i].stress === "1" ? "ˈ" : "ˌ") + out[start];
    }
  return `/${out.join("")}/`;
}

export const isKnownWord = (word: string) => word.toLowerCase() in cmu || !!findBase(word.toLowerCase());

function candidates(w: string): string[] {
  const c = [w];
  if (IRREGULAR.has(w)) c.push(IRREGULAR.get(w)!);
  const cut = (n: number, add = "") => c.push(w.slice(0, -n) + add);
  if (w.endsWith("ies") || w.endsWith("ied")) cut(3, "y");
  if (w.endsWith("es") || w.endsWith("ed") || w.endsWith("er")) { cut(1); cut(2); }
  if (/(.)\1(ed|er)$/.test(w)) cut(3);
  if (w.endsWith("s")) cut(1);
  if (w.endsWith("ier")) cut(3, "y");
  if (w.endsWith("ing")) { cut(3); cut(3, "e"); if (/(.)\1ing$/.test(w)) cut(4); }
  if (w.endsWith("iest")) cut(4, "y");
  if (w.endsWith("est")) { cut(3); cut(2); if (/(.)\1est$/.test(w)) cut(4); }
  if (w.endsWith("ily")) cut(3, "y");
  if (w.endsWith("ally")) cut(4);
  if (w.endsWith("ly")) { cut(2); cut(1, "e"); }
  return c;
}

const findBase = (w: string) => candidates(w).find((c) => c.length > 0 && DICTIONARY.has(c));

const SHORT: [RegExp, string][] = [
  [/^won't$/, "will not"], [/^can't$/, "can not"], [/^let's$/, "let us"], [/^(.+)n't$/, "$1 not"], [/^(.+)'re$/, "$1 are"], [/^(.+)'ve$/, "$1 have"],
  [/^(.+)'ll$/, "$1 will"], [/^i'm$/, "I am"], [/^(it|he|she|that|there|here|what|where|who|how)'s$/, "$1 is"], [/^(.+)'d$/, "$1 would"],
];

/** Những từ có trong từ điển mà tiếng Anh luôn viết hoa. */
const CAPITAL = new Set("i january february march april june july august september october november december monday tuesday wednesday thursday friday saturday sunday english vietnamese christmas".split(" "));

export type WordInfo = { word: string; shown: string; pos: string; vi: string; ipa: string | null };

/** Tra một từ như nó xuất hiện trong bài: đưa về từ gốc rồi lấy nghĩa. null khi không có trong từ điển. */
export function lookup(raw: string): WordInfo | null {
  const shown = raw.trim().replace(/[’‘]/g, "'").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
  const w = shown.toLowerCase();
  if (!w || w.length > 40) return null;

  for (const [pattern, full] of SHORT)
    if (pattern.test(w)) {
      const words = w.replace(pattern, full);
      if (/^(do|does|did) not$/.test(words)) return { word: words, shown, pos: "viết gọn", vi: words === "did not" ? "đã không" : "không", ipa: ipa(w) };
      const vi = words.split(" ").map((x) => DICTIONARY.get(findBase(x.toLowerCase()) ?? "")?.vi).filter(Boolean).join(" + ");
      return { word: words, shown, pos: "viết gọn", vi, ipa: ipa(w) };
    }

  const plain = w.replace(/'s?$/, "");
  const base = findBase(plain);
  if (base) {
    const entry = DICTIONARY.get(base)!;
    return { word: CAPITAL.has(base) && /^[A-Z]/.test(shown) ? base[0].toUpperCase() + base.slice(1) : base, shown, pos: POS[entry.pos], vi: entry.vi, ipa: ipa(base) };
  }
  if (plain.includes("-")) {
    const age = plain.match(/^(.+)-year-old$/)?.[1];
    if (age) return { word: plain, shown, pos: "từ ghép", vi: `${DICTIONARY.get(age)?.vi ?? age} tuổi`, ipa: null };
    const parts = plain.split("-").map((p) => findBase(p));
    if (parts.every(Boolean)) return { word: plain, shown, pos: "từ ghép", vi: parts.map((p) => DICTIONARY.get(p!)!.vi.split(/[,;(]/)[0].trim()).join(" + "), ipa: null };
  }
  if (/^[A-Z]/.test(shown)) return { word: shown.replace(/'s?$/, ""), shown, pos: "tên riêng", vi: "tên người, nơi chốn hoặc công ty", ipa: ipa(plain) };
  return null;
}
