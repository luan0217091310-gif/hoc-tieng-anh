import { beforeAll, beforeEach, expect, it } from "vitest";
import { fit } from "@/components/goc/buoi-hoc.tsx";
import { surplus } from "@/lib/ban-thu.ts";
import { run } from "@/lib/db.ts";
import { getMerits } from "@/lib/giay-khen.ts";
import { readyCards } from "@/lib/mang-theo.ts";
import { dayInVietnam, getOpen, inDays } from "@/lib/study.ts";
import { addDeck, answerAway, cardsToCarry, getWordStats, listWords } from "@/lib/vocab.ts";
import { plantOf } from "@/lib/vuon.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });
const DAY = 86_400_000;

it("cây lớn theo số từ đã học rồi đã thuộc, chỉ đi lên", () => {
  const at = (saved: number, learned: number) => plantOf({ saved, learned, total: 10 }).art;
  expect([at(0, 0), at(1, 0), at(5, 0), at(10, 0), at(10, 5), at(10, 10)]).toEqual(["cay-0", "cay-1", "cay-2", "cay-3", "cay-4", "cay-5"]);
});

it("buổi học xếp vừa số phút, bước dài quá thì lấy bước ngắn phía sau, luôn có một việc", () => {
  const steps = [6, 9, 3].map((minutes) => ({ minutes }));
  expect(fit(steps, 10)).toEqual({ picked: [0, 2], total: 9 });
  expect(fit(steps, 20)).toEqual({ picked: [0, 1, 2], total: 18 });
  expect(fit([{ minutes: 12 }, { minutes: 8 }], 5)).toEqual({ picked: [1], total: 8 });
  expect(fit([], 5)).toEqual({ picked: [], total: 0 });
});

it("mỗi câu giữ bản thu đầu tiên và bốn bản mới nhất", () => {
  const takes = [5, 1, 3, 7, 2, 6, 4].map((at) => ({ id: `b${at}`, at }));
  expect(surplus(takes)).toEqual(["b2", "b3"]);
  expect(surplus(takes.slice(0, 5))).toEqual([]);
});

it("thẻ mang theo: chỉ hỏi từ tới hẹn và chưa trả lời lúc mất mạng", () => {
  const card = (word: string, due: string) => ({ word, due, meaning: "", example: "", translation: "", ipa: null });
  const cards = [card("a", "2026-01-01"), card("b", "2026-01-02"), card("c", "2026-01-03")];
  expect(readyCards({ cards, replies: [{ word: "a", remembered: true, at: 1 }] }, "2026-01-02").map((c) => c.word)).toEqual(["b"]);
});

it("câu trả lời lúc mất mạng được ghi đúng ngày đã làm, gửi trùng thì không tính hai lần", async () => {
  await addDeck(user, "du-lich-a2");
  const cards = await cardsToCarry(user);
  expect(cards).toHaveLength(10);
  const yesterday = Date.now() - DAY, [first, second] = cards;
  await run("UPDATE words SET due_on = ? WHERE user_id = ?", [inDays(-2), user]);
  const replies = [{ word: first.word, remembered: false, at: yesterday }, { word: second.word, remembered: true, at: yesterday }, { word: "khong-co", remembered: true, at: yesterday }];
  expect(await answerAway(user, replies)).toBe(2);
  const saved = new Map((await listWords(user)).map((w) => [w.word, w]));
  expect(saved.get(first.word)).toMatchObject({ box: 0, dueOn: dayInVietnam(), seen: 1, hits: 0 });
  expect(saved.get(second.word)).toMatchObject({ box: 1, dueOn: dayInVietnam(yesterday + 3 * DAY), seen: 1, hits: 1 });
  expect(await answerAway(user, replies)).toBe(0);
  expect(await getWordStats(user)).toMatchObject({ seen: 2, hits: 1 });
});

it("giấy khen chỉ nhắc việc đã có thật", async () => {
  expect(await getMerits(user)).toEqual([]);
  await addDeck(user, "du-lich-a2");
  expect((await getMerits(user)).map((m) => m.id)).toEqual(["tu"]);
  await run("INSERT INTO word_days (user_id, day, seen, hits) VALUES (?, ?, 1, 1)", [user, dayInVietnam()]);
  expect(await getMerits(user)).toContainEqual({ id: "ngay", text: "ngồi vào bàn học 1 ngày" });
});
