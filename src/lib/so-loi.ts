import "server-only";
import type { Item, Skill } from "@content/types.ts";
import { MIX_TYPES, records, type TypeRecord } from "./chon-cau.ts";
import { all, one } from "./db.ts";
import { MIX, typeOf } from "./loai-loi.ts";
import { answerOf, countLearnedTypes, promptOf } from "./study.ts";
import { wrongPick, type WrongPick } from "./vi-sao.ts";

export type Slip = { key: string; prompt: string; answer: string; explain: string; picked?: WrongPick };
export type BookEntry = TypeRecord & { slips: Slip[] };
/** `types`: số loại ngữ pháp đã gặp; `need`: cần ít nhất chừng này mới trộn được. */
export type MistakeBook = { entries: BookEntry[]; mix: { types: number; need: number; openId: string | null } };

const DAYS = 60;
const SLIPS = 3;

/**
 * Sổ lỗi: câu sai trong 60 ngày gần đây của mọi bài, bài thi thử và phần đo trình độ, gom theo loại.
 * Câu bỏ trống trong đề thi không tính là sai. Câu đo trình độ chỉ được đếm, không cho xem đáp án, vì phần đo chưa bao giờ mở đáp án.
 */
export async function getMistakeBook(userId: string): Promise<MistakeBook> {
  const [rows, types, open] = await Promise.all([
    all<{ item_id: string; correct: number; given: string; kind: string; skill: Skill; point: string }>(`SELECT a.item_id, a.correct, a.given, s.kind, i.skill, json_extract(i.data, '$.point') AS point
      FROM answers a JOIN studies s ON s.id = a.study_id JOIN items i ON i.id = a.item_id
      WHERE a.user_id = ? AND a.first = 1 AND a.correct IS NOT NULL AND s.kind <> 'preview' AND a.created_at > ?
        AND NOT (s.kind = 'exam' AND json_extract(a.given, '$.kind') = 'unknown')
      ORDER BY a.created_at DESC, a.position DESC`, [userId, Date.now() - DAYS * 86_400_000]),
    countLearnedTypes(userId),
    one<{ id: string }>("SELECT id FROM studies WHERE user_id = ? AND kind = 'drill' AND focus = ? AND status = 'open'", [userId, MIX]),
  ]);

  // Chỉ lấy câu mà lần gần nhất vẫn sai; câu đã làm lại đúng thì thôi không nhắc.
  const met = new Set<string>();
  const wanted = new Map<string, { id: string; given: string }[]>();
  for (const r of rows) {
    if (r.kind === "placement" || met.has(r.item_id)) continue;
    met.add(r.item_id);
    if (r.correct) continue;
    const type = typeOf(r.skill, r.point).id;
    const list = wanted.get(type) ?? [];
    if (list.length < SLIPS) wanted.set(type, [...list, { id: r.item_id, given: r.given }]);
  }
  const ids = [...wanted.values()].flat().map((w) => w.id);
  const items = new Map((ids.length ? await all<{ id: string; data: string }>(`SELECT id, data FROM items WHERE id IN (${ids.map(() => "?").join(",")})`, ids) : []).map((r) => [r.id, JSON.parse(r.data) as Item]));
  const slip = ({ id, given }: { id: string; given: string }): Slip[] => {
    const item = items.get(id);
    return item ? [{ key: id, prompt: promptOf(item), answer: answerOf(item), explain: item.explain, picked: wrongPick(id, item, JSON.parse(given)) }] : [];
  };
  return {
    entries: records(rows.map((r) => ({ skill: r.skill, point: r.point, correct: r.correct === 1 }))).map((r) => ({ ...r, slips: (wanted.get(r.type.id) ?? []).flatMap(slip) })),
    mix: { types, need: MIX_TYPES, openId: open?.id ?? null },
  };
}
