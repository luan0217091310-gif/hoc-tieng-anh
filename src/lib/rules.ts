import type { Compose, Point, Speak, Talk } from "../../content/types.ts";
import { normalize } from "./grade.ts";
import { isKnownWord, lookup } from "./words.ts";

/** Một chỗ nên sửa. `hint` gợi ý để tự sửa, `fix` là cách viết đúng, chỉ mở sau khi nộp. */
export type Note = { quote: string; hint: string; fix?: string };
export type Review = {
  /** Ai xem bài: AI, hay các quy tắc soạn sẵn. Màn hình luôn nói rõ điều này. */
  by: "ai" | "quy-tac";
  notes: Note[];
  /** `maybe`: máy không nhận ra, nhưng cũng không dám nói là thiếu. */
  points: { text: string; ok: boolean; maybe?: true }[];
  words: number;
  praise?: string;
  /** 0 tới 1, chỉ có khi AI chấm. */
  score?: number;
};

/** `skip` nhận phần chữ đứng ngay trước và cả câu, trả về true khi chỗ đó thật ra đúng. */
type Rule = [pattern: RegExp, hint: string, fix: string | ((...m: string[]) => string), skip?: (before: string, sentence: string) => boolean];

const BASE = "go|come|make|do|have|work|like|want|need|live|study|play|eat|drink|buy|take|get|give|see|know|think|help|learn|use|travel|speak|read|write|cook|call|feel";
const third = (v: string) => (v === "have" ? "has" : /(o|s|sh|ch|x|z)$/.test(v) ? `${v}es` : /[^aeiou]y$/.test(v) ? `${v.slice(0, -1)}ies` : `${v}s`);
const PAST: Record<string, string> = { went: "go", came: "come", made: "make", did: "do", had: "have", worked: "work", liked: "like", wanted: "want", needed: "need", lived: "live", studied: "study", played: "play", ate: "eat", drank: "drink", bought: "buy", took: "take", got: "get", gave: "give", saw: "see", knew: "know", thought: "think", helped: "help", learned: "learn", used: "use", traveled: "travel", met: "meet", spoke: "speak", wrote: "write", cooked: "cook", called: "call", felt: "feel" };
const PEOPLE = "my (?:mother|father|brother|sister|wife|husband|son|daughter|boss|friend|teacher)|he|she|it";

const pastOf = (v: string) => Object.entries(PAST).find(([, base]) => base === v.toLowerCase())?.[0];
const PAST_TIME = /\b(yesterday|ago|last (?:week|month|year|night|summer|weekend))\b/i;
/** “made my mother work”, “Does he like”: động từ nguyên thể là đúng. */
const BARE_OK = /\b(does|did|do|can|could|will|would|should|must|may|might|let|lets|make|makes|made|help|helps|helped|see|saw|hear|heard|watch|and|suggest(?:ed)?|recommend(?:ed)?|insist(?:ed)?|that|if)\s*$|\w's\s*$/i;

/** Lỗi người Việt hay gặp. Chỉ ghi những mẫu gần như chắc chắn sai, để không báo nhầm câu đúng. */
const RULES: Rule[] = [
  [/\b(although|though|even though)\b([^.!?]*), but\b/gi, "“Although” và “but” không đứng chung một câu. Bạn bỏ bớt một chữ nào?", (_, a, b) => `${a}${b},`],
  [/\b(because)\b([^.!?]*), so\b/gi, "“Because” và “so” không đứng chung một câu. Giữ một chữ thôi.", (_, a, b) => `${a}${b},`],
  [new RegExp(`\\b(${PEOPLE}) (${BASE})\\b(?! to be)`, "gi"), "Chủ ngữ là một người khác (he, she, it) thì động từ ở hiện tại thêm gì ở cuối?", (_, s, v) => `${s} ${third(v.toLowerCase())}`,
    (before, sentence) => BARE_OK.test(before) || PAST_TIME.test(sentence)],
  // Câu có “yesterday”, “ago”… thì chưa biết ý người viết là thói quen hay việc đã qua, nên đưa cả hai cách.
  [new RegExp(`\\b(${PEOPLE}) (${BASE})\\b(?! to be)`, "gi"), "Việc đã qua thì đổi động từ sang quá khứ. Việc vẫn hay làm thì thêm “-s”.", (_, s, v) => [pastOf(v), third(v.toLowerCase())].filter(Boolean).map((x) => `${s} ${x}`).join(" / "),
    (before, sentence) => BARE_OK.test(before) || !PAST_TIME.test(sentence)],
  [new RegExp(`\\b(i|he|she|we|they) ((?:go|com|mak|do|hav|work|liv|study|play|eat|tak|help|learn|us|travel|speak|writ|call|try|look|wait)ing)\\b`, "gi"), "Trước động từ đuôi “-ing” còn thiếu một chữ (am, is, are).", (_, s, v) => `${s} ${s.toLowerCase() === "i" ? "am" : /^(he|she)$/i.test(s) ? "is" : "are"} ${v}`,
    (before) => /\b(am|is|are|was|were|been|not|and|or|see|saw|hear|heard|watch|watched)\s*$|n't\s*$/i.test(before)],
  [new RegExp(`\\b(${PEOPLE}) don't\\b`, "gi"), "Chủ ngữ là một người hay một vật (he, she, it) thì “don't” đổi thành gì?", (_, s) => `${s} doesn't`, (before) => /\band\s*$/i.test(before)],
  [new RegExp(`\\b(did|didn't|does|doesn't) (?:(not|i|you|he|she|we|they) )?(${Object.keys(PAST).join("|")})\\b`, "gi"), "Đã có did hoặc does thì động từ phía sau trở về dạng gốc.", (_, a, s, v) => `${a} ${s ? `${s} ` : ""}${PAST[v.toLowerCase()]}`],
  [/\b(can|could|should|must|will|would|may|might) to (\w+)/gi, "Sau can, should, must, will không có “to”.", (_, a, v) => `${a} ${v}`],
  [new RegExp(`\\b(can|could|should|must|will|would) (${Object.keys(PAST).filter((v) => !["had", "did"].includes(v)).join("|")})\\b`, "gi"), "Sau can, should, will thì động từ ở dạng gốc.", (_, a, v) => `${a} ${PAST[v.toLowerCase()]}`],
  [/\b(enjoy|enjoys|enjoyed|finish|finished|avoid|suggest|suggested|mind) to (\w+)/gi, "Sau chữ này, động từ thêm “-ing” chứ không dùng “to”.", (_, a, v) => `${a} ${v.replace(/e$/, "")}ing`],
  [/\b(look|looking) forward to (hear|see|meet|work|receive|visit)\b/gi, "“To” trong “look forward to” là giới từ, nên động từ theo sau cần đuôi gì?", (_, a, v) => `${a} forward to ${v.replace(/e$/, (v === "see" ? "e" : ""))}ing`],
  [/\b(good|bad|interested|afraid|tired) (at|in|of) (work|cook|swim|learn|speak|play|write|travel|read|study|teach|dance|draw)\b/gi, "Sau giới từ, động từ thêm “-ing”.", (_, a, p, v) => `${a} ${p} ${v === "swim" ? "swimm" : v === "dance" ? "danc" : v}ing`],
  [/\b(very|too|so) (love|like|enjoy|want|miss|need)\b/gi, "“Very” không đứng trước động từ. Đổi thành “really”.", (_, _a, v) => `really ${v}`],
  [/\bi very\b/gi, "“Very” không đi với động từ. Thử “really”, hoặc đặt “very much” ở cuối câu.", "I really"],
  [/\b(i|we|they|you) am agree\b|\bi'm agree\b/gi, "“Agree” đã là động từ, không cần “am”.", "I agree"],
  [/\bdiscuss about\b/gi, "“Discuss” đi thẳng với việc được bàn, không cần “about”.", "discuss"],
  [/\bmarried with\b/gi, "“Married” đi với giới từ khác, không phải “with”.", "married to"],
  [/\bdepend(s?) (in|of|from)\b/gi, "“Depend” đi với giới từ nào?", (_, s) => `depend${s} on`],
  [/\blisten (music|the radio|songs|podcasts|me|him|her)\b/gi, "Sau “listen” còn thiếu một giới từ.", (_, o) => `listen to ${o}`],
  [/\b(go|goes|went|going) to (home|there|here)\b/gi, "“Home, there, here” không cần “to” đứng trước.", (_, g, p) => `${g} ${p}`],
  [/\b(an?) (advice|information|furniture|homework|luggage|equipment|news)\b/gi, "Danh từ này không đếm được nên không dùng a, an.", (_, _a, n) => `some ${n}`],
  [/\b(advices|informations|furnitures|homeworks|equipments|luggages|staffs)\b/gi, "Danh từ này không đếm được nên không thêm “s”.", (_, n) => n.replace(/s$/, "")],
  [/\b(two|three|four|five|six|seven|eight|nine|ten|many|several|some|a few) (friend|day|week|month|year|hour|minute|student|book|car|dog|cat|question|room|problem|reason|thing|colleague|customer|brother|sister|time)\b(?!-)/gi, "Có nhiều hơn một thì danh từ thêm gì ở cuối?", (_, a, n) => `${a} ${n}s`],
  [/\b(peoples)\b/gi, "“People” đã là số nhiều rồi.", "people"],
  [/\b(more) (better|worse|easier|bigger|cheaper|faster|older|smaller|taller|happier)\b/gi, "Chữ này đã là so sánh hơn rồi, không cần “more”.", (_, _a, b) => b],
  [/\bmore (big|cheap|fast|old|small|tall|easy|happy|good|bad)\b/gi, "Tính từ ngắn không dùng “more” để so sánh.", (_, a) => ({ big: "bigger", easy: "easier", happy: "happier", good: "better", bad: "worse" })[a.toLowerCase()] ?? `${a}er`],
  [/\b(in) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/gi, "Trước ngày trong tuần dùng giới từ nào?", (_, _a, d) => `on ${d}`],
  [/\bat (the )?(morning|afternoon|evening)\b/gi, "Buổi trong ngày đi với “in the”.", (_, _a, p) => `in the ${p}`],
  [/\b(in|on) (\d{1,2}(?::\d\d)? ?(?:a\.?m|p\.?m|o'clock))/gi, "Trước giờ cụ thể dùng giới từ nào?", (_, _a, t) => `at ${t}`],
  [/\bi (?:has|goes|does)\b/gi, "Với “I” thì động từ không thêm “s”.", (m) => ({ "i has": "I have", "i goes": "I go", "i does": "I do" })[m.toLowerCase()] ?? m],
  [/\b(they|we|you) (was)\b/gi, "Với they, we, you thì quá khứ của “be” là chữ nào?", (_, s) => `${s} were`],
  [/\b(they|we|you) (is)\b/gi, "Với they, we, you thì “is” đổi thành gì?", (_, s) => `${s} are`],
  [/\b(they|we|you) (has)\b/gi, "Với they, we, you thì “has” đổi thành gì?", (_, s) => `${s} have`],
  [/\bthere (is|was) (many|two|three|four|five|some \w+s|a lot of \w+s)\b/gi, "Có nhiều thứ thì “there is” đổi thành gì?", (_, b, n) => `there ${b.toLowerCase() === "is" ? "are" : "were"} ${n}`],
  [/\bin my family have\b|\bmy family have (\w+) people\b/gi, "Tiếng Anh nói “There are … people in my family”.", "there are … people in my family"],
  [/\b(a) ([aeio]\w+)\b(?<!\ba (?:one|once|european))/gi, "Đứng trước nguyên âm thì “a” đổi thành gì?", (_, a, w) => `${a}n ${w}`],
  [/\ban ([bcdfgjklmnpqrstvwxyz]\w+)\b/gi, "Đứng trước phụ âm thì “an” đổi thành gì?", (_, w) => `a ${w}`],
  [/\b(yesterday|last (?:week|month|year|night)),? (i|we|they) (go|buy|see|eat|meet|make|take|have|come|get)\b/gi, "Chuyện đã xảy ra rồi thì động từ chia ở thì nào?",
    (_, t, s, v) => `${t} ${s} ${pastOf(v) ?? v}`],
];

const countWords = (text: string) => normalize(text.replace(/[^\p{L}\d'’.,%:\s-]/gu, " ")).split(" ").filter(Boolean).length;
export { countWords };

const COUNT = new Set("one two three four five six seven eight nine ten eleven twelve".split(" "));
/** Dò cụm chữ trong bài. Chữ ghi ở dạng gốc thì nhận mọi dạng chia: brother thấy cả brothers, buy thấy cả bought. */
function finder(text: string) {
  const words = normalize(text).split(" ");
  const bases = words.map((w) => lookup(w)?.word);
  return (phrase: string) => {
    if (/^\?+$/.test(phrase)) return text.split("?").length > phrase.length;
    const want = normalize(phrase.replace("#", "sodem")).split(" ");
    return !!want[0] && words.some((_, i) => want.every((w, k) => (w === "sodem" ? COUNT.has(words[i + k]) : words[i + k] === w || bases[i + k] === w)));
  };
}

/** Chỉ xác nhận ý nào thấy rõ. Không thấy chưa chắc là thiếu, vì cùng một ý có nhiều cách nói. */
export function checkPoints(points: Point[], text: string): Review["points"] {
  const has = finder(text);
  return points.map((p) => (p.any.some(has) ? { text: p.text, ok: true } : { text: p.text, ok: false, maybe: true }));
}

/** Tìm các lỗi chắc chắn. `spoken` thì bỏ qua chính tả, viết hoa, dấu câu vì máy tự ghi ra. */
export function findMistakes(text: string, spoken = false): Note[] {
  const found: (Note & { at: number })[] = [];
  const add = (at: number, quote: string, hint: string, fix?: string) => {
    if (found.length < 40 && !found.some((f) => at < f.at + f.quote.length && f.at < at + quote.length)) found.push({ at, quote, hint, fix });
  };
  const plain = text.replace(/[’‘]/g, "'");
  for (const [pattern, hint, fix, skip] of RULES)
    for (const m of plain.matchAll(pattern)) {
      const end = plain.slice(m.index).search(/[.!?\n]/);
      const start = Math.max(...[".", "!", "?", "\n"].map((c) => plain.lastIndexOf(c, m.index - 1))) + 1;
      if (skip?.(plain.slice(start, m.index), plain.slice(start, end < 0 ? undefined : m.index + end))) continue;
      add(m.index, m[0], hint, typeof fix === "string" ? fix : fix(...(m as unknown as string[])));
    }
  if (!spoken) {
    for (const m of plain.matchAll(/(?:^|\s)i(?=\s|'|$)/g)) add(m.index + (m[0].length - 1), "i", "“I” nghĩa là tôi luôn viết hoa.", "I");
    for (const m of plain.matchAll(/(?:^|(?<!\b(?:[ap]\.m|etc|e\.g|i\.e))[.!?]\s+)([a-z]\w*)/g)) {
      const at = m.index + m[0].length - m[1].length;
      if (m[1] !== "i") add(at, m[1], "Đầu câu viết hoa chữ cái đầu.", m[1][0].toUpperCase() + m[1].slice(1));
    }
    // Chữ có dấu (café, phở) không nằm trong từ điển, và cũng không được cắt đôi ra để báo sai.
    for (const m of plain.matchAll(/(?<![\p{L}\p{N}_])[a-z][a-z']{2,}(?![\p{L}\p{N}_])/gu))
      if (!isKnownWord(m[0]) && !isKnownWord(m[0].replace(/'s?$/, ""))) add(m.index, m[0], "Chữ này có thể sai chính tả. Bạn xem lại từng chữ cái.");
    const last = plain.trim();
    if (last && countWords(last) >= 3 && !/[.!?"”)]$/.test(last) && !last.includes("\n")) add(plain.lastIndexOf(last.split(/\s+/).at(-1)!), last.split(/\s+/).at(-1)!, "Cuối câu còn thiếu dấu câu.", `${last.split(/\s+/).at(-1)}.`);
  }
  return found.sort((a, b) => a.at - b.at).slice(0, 8).map(({ quote, hint, fix }) => ({ quote, hint, ...(fix ? { fix } : {}) }));
}

export function reviewByRules(item: Compose | Speak, text: string): Review {
  const words = countWords(text);
  const spoken = item.kind === "speak";
  const needed = item.kind === "compose" && item.words ? item.words.map((w) => ({ text: `Dùng chữ “${w}”`, ok: usesWord(text, w) })) : [];
  const length = item.kind === "compose" && item.min > 5 ? [{ text: `Viết từ ${item.min} chữ, bạn đang có ${words}`, ok: words >= item.min }] : [];
  return { by: "quy-tac", notes: findMistakes(text, spoken), points: [...needed, ...checkPoints(item.points, text), ...length], words };
}

/** Chấp nhận dạng chia của từ: write, writing, wrote; shelf, shelves. */
export function usesWord(text: string, word: string) {
  if (finder(text)(word)) return true;
  const target = normalize(word);
  if (!/^[a-z]{2,}$/.test(target)) return false;
  const stem = target.replace(/(e|f|fe|y)$/, "");
  const regular = new RegExp(`^(?:${target}(?:s|es|d|ed|ing)?|${stem}(?:ing|ed|es|ies|ied|ves)|${target}${target.at(-1)}(?:ed|ing))$`);
  return normalize(text).split(" ").some((w) => regular.test(w));
}

/** Lượt nói trong đóng vai: đã nói đúng việc cần nói chưa. */
export const turnDone = (talk: Talk, step: number, said: string) => talk.turns[step]?.any.some(finder(said)) ?? true;
