import { LEVELS, type Level, type Skill } from "@content/types.ts";
import { ERROR_TYPES, typeOf, type ErrorType } from "./loai-loi.ts";

/** Chọn câu cho hai kiểu luyện của sổ lỗi. Phần này chỉ tính toán, không đụng tới cơ sở dữ liệu. */

export type Candidate = { id: string; lessonId: string; skill: Skill; level: Level; point: string };
/** Lần trả lời gần nhất của người học cho mỗi câu. */
export type Last = Map<string, { correct: boolean; at: number }>;

export const DRILL_SIZE = 8;
/** Câu nghe, câu đọc phải nghe và đọc lại cả bài nên lấy ít hơn. */
export const READING_SIZE = 6;
export const MIX_SIZE = 10;
/** Ít hơn ba loại thì không gọi là trộn. */
export const MIX_TYPES = 3;

export const drillSize = (type: ErrorType) => (type.area === "nghe" || type.area === "doc" ? READING_SIZE : DRILL_SIZE);
const rank = (l: Level) => LEVELS.indexOf(l);
/** Câu khó hơn sức thì xếp sau câu dễ hơn cùng khoảng cách. */
const distance = (level: Level, own: Level) => { const d = rank(level) - rank(own); return d > 0 ? d + 0.5 : -d; };

/** Câu sai lần gần nhất, câu chưa gặp, rồi câu đã làm đúng lâu nhất. */
function sorted(pool: Candidate[], last: Last, own: (skill: Skill) => Level) {
  const near = (a: Candidate, b: Candidate) => distance(a.level, own(a.skill)) - distance(b.level, own(b.skill));
  const at = (c: Candidate) => last.get(c.id)?.at ?? 0;
  return {
    wrong: pool.filter((c) => last.get(c.id)?.correct === false).sort((a, b) => at(a) - at(b)),
    fresh: pool.filter((c) => !last.has(c.id)).sort(near),
    right: pool.filter((c) => last.get(c.id)?.correct).sort((a, b) => at(a) - at(b)),
  };
}

/**
 * Luyện một loại: tối đa một nửa là câu từng sai, còn lại là câu mới cùng loại, vì chỉ gặp lại câu cũ thì dễ nhớ đáp án chứ chưa chắc hiểu.
 * Câu nghe và câu đọc được gom theo bài để không phải đổi bài liên tục.
 */
export function pickDrill(type: ErrorType, items: Candidate[], last: Last, own: (skill: Skill) => Level): string[] {
  const size = drillSize(type);
  const pool = items.filter((c) => typeOf(c.skill, c.point) === type);
  const { wrong, fresh, right } = sorted(pool, last, own);
  const half = Math.ceil(size / 2);
  const order = [...wrong.slice(0, half), ...fresh, ...wrong.slice(half), ...right];
  if (type.area !== "nghe" && type.area !== "doc") {
    const picked = order.slice(0, size);
    const old = picked.filter((c) => last.has(c.id)), brandNew = picked.filter((c) => !last.has(c.id));
    // Xen kẽ câu cũ và câu mới.
    return Array.from({ length: Math.max(old.length, brandNew.length) }, (_, i) => [brandNew[i], old[i]]).flat().flatMap((c) => c?.id ?? []);
  }
  const lessons = [...Map.groupBy(order, (c) => c.lessonId).values()];
  return lessons.flatMap((list) => list.slice(0, 3)).slice(0, size).map((c) => c.id);
}

/** Loại ngữ pháp người học đã gặp, kèm mức cao nhất từng làm và tỉ lệ sai. */
export function learnedTypes(items: Candidate[], last: Last) {
  const met = new Map<string, { type: ErrorType; top: Level; wrong: number; total: number; at: number }>();
  for (const c of items) {
    const seen = last.get(c.id);
    if (!seen) continue;
    const type = typeOf(c.skill, c.point);
    if (type.area !== "ngu-phap") continue;
    const m = met.get(type.id) ?? { type, top: c.level, wrong: 0, total: 0, at: 0 };
    if (rank(c.level) > rank(m.top)) m.top = c.level;
    m.total++;
    if (!seen.correct) m.wrong++;
    m.at = Math.max(m.at, seen.at);
    met.set(type.id, m);
  }
  // Mới gặp một câu thì chưa gọi là đã học.
  return [...met.values()].filter((m) => m.total >= 2);
}

/**
 * Ôn trộn: mỗi lượt đi một vòng qua các loại đã học, hay sai trước, lâu chưa gặp trước. Hai câu liền nhau luôn khác loại,
 * nên người học phải tự nhận ra lúc nào dùng cái gì, giống lúc nói và viết thật. Loại khác hết câu thì bài ngắn lại, không dồn một loại ở cuối.
 */
export function pickMix(items: Candidate[], last: Last, own: (skill: Skill) => Level): string[] {
  const types = learnedTypes(items, last).sort((a, b) => b.wrong / b.total - a.wrong / a.total || a.at - b.at).slice(0, MIX_SIZE);
  if (types.length < MIX_TYPES) return [];
  const queues = types.map((t) => {
    const pool = items.filter((c) => typeOf(c.skill, c.point) === t.type && rank(c.level) <= rank(t.top));
    const { wrong, fresh, right } = sorted(pool, last, own);
    return [...wrong.slice(0, 1), ...fresh, ...wrong.slice(1), ...right];
  });
  // Chia lượt trước: mỗi vòng mỗi loại một câu.
  const left = queues.map(() => 0);
  let count = 0;
  for (let round = 0; count < MIX_SIZE && queues.some((q) => q[round]); round++)
    queues.forEach((q, i) => { if (q[round] && count < MIX_SIZE) { left[i]++; count++; } });
  // Một loại nhiều hơn mọi loại khác cộng lại thì không xếp xen kẽ được, bỏ bớt phần dư.
  const most = left.indexOf(Math.max(...left));
  left[most] = Math.min(left[most], count - left[most] + 1);
  count = left.reduce((a, b) => a + b, 0);
  const picked: string[] = [], used = queues.map(() => 0);
  for (let before = -1; count > 0; count--) {
    // Loại nào sắp chiếm quá nửa chỗ còn lại thì phải tới lượt nó, không thì theo vòng.
    const forced = left.findIndex((n) => n * 2 > count);
    const next = forced >= 0 ? forced : left.reduce((best, n, i) => (n > 0 && i !== before && (best < 0 || used[i] < used[best]) ? i : best), -1);
    picked.push(queues[next][used[next]++].id);
    left[next]--; before = next;
  }
  return picked;
}

/** Một dòng trong sổ lỗi, tính từ các lần trả lời đầu tiên, mới nhất đứng đầu. */
export type TypeRecord = { type: ErrorType; wrong: number; total: number; /** Tối đa tám lần gần nhất, cũ trước mới sau. */ recent: boolean[]; fixed: boolean };

/** Đúng liền năm câu cùng loại thì coi như đã gỡ. */
export const FIXED_AFTER = 5;

export function records(answers: { skill: Skill; point: string; correct: boolean }[]): TypeRecord[] {
  const by = Map.groupBy(answers, (a) => typeOf(a.skill, a.point).id);
  return ERROR_TYPES.flatMap((type) => {
    const list = by.get(type.id) ?? [];
    const wrong = list.filter((a) => !a.correct).length;
    if (!wrong) return [];
    return [{ type, wrong, total: list.length, recent: list.slice(0, 8).map((a) => a.correct).reverse(), fixed: list.length >= FIXED_AFTER && list.slice(0, FIXED_AFTER).every((a) => a.correct) }];
  }).sort((a, b) => misses(b) - misses(a) || b.wrong - a.wrong);
}

const misses = (r: TypeRecord) => r.recent.filter((ok) => !ok).length;
