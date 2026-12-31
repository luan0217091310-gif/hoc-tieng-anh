import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { STAGES } from "@content/ban-do.ts";
import { SKILLS } from "@content/types.ts";
import { roadTo } from "@/lib/ban-do.ts";
import { checkSentence, countToUse, listSentences, removeSentence, saveSentence, sentenceOf, wordCard, wordsToUse } from "@/lib/dat-cau.ts";
import { run } from "@/lib/db.ts";
import { targetAbility, toeicAt } from "@/lib/engine.ts";
import { getOpen } from "@/lib/study.ts";
import { answerCard, cardsToCarry, dueCards, saveWord } from "@/lib/vocab.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });
const again = (word: string) => run("UPDATE words SET due_on = '2026-01-01' WHERE user_id = ? AND word = ?", [user, word]);

describe("đặt câu với từ đã nhớ", () => {
  it("nhớ hai lần liền mới mời đặt câu, có câu rồi thì thôi", async () => {
    await saveWord(user, "receipt", "Please keep your receipt.");
    expect((await answerCard(user, "receipt", true))!.ready).toBe(false);
    expect(await countToUse(user)).toBe(0);
    expect((await answerCard(user, "receipt", true))!.ready).toBe(true);
    expect((await wordsToUse(user)).map((c) => c.word)).toEqual(["receipt"]);

    await saveSentence(user, "receipt", "  I lost   the receipt yesterday. ");
    expect(await sentenceOf(user, "receipt")).toBe("I lost the receipt yesterday.");
    expect(await countToUse(user)).toBe(0);
    expect((await answerCard(user, "receipt", true))!.ready).toBe(false);
  });

  it("câu tự đặt hiện ở thẻ ôn và thẻ mang theo; bỏ câu thì từ được mời lại, quên từ thì câu vẫn còn", async () => {
    await saveWord(user, "receipt", "Please keep your receipt.");
    await answerCard(user, "receipt", true); await answerCard(user, "receipt", true);
    await saveSentence(user, "receipt", "I lost the receipt.");
    await again("receipt");
    expect((await dueCards(user))[0].mine).toBe("I lost the receipt.");
    expect((await cardsToCarry(user))[0].mine).toBe("I lost the receipt.");
    await answerCard(user, "receipt", false);
    expect((await listSentences(user)).map((s) => s.text)).toEqual(["I lost the receipt."]);
    await answerCard(user, "receipt", true); await answerCard(user, "receipt", true);
    await removeSentence(user, "receipt");
    expect(await countToUse(user)).toBe(1);
  });

  it("người khác không thấy và không sửa được", async () => {
    await saveWord(user, "receipt", ""); await saveSentence(user, "receipt", "Mine.");
    const other = await newUser();
    expect(await wordCard(other, "receipt")).toBeNull();
    expect(await listSentences(other)).toEqual([]);
    await removeSentence(other, "receipt");
    expect(await sentenceOf(user, "receipt")).toBe("Mine.");
  });

  it("dò lần đầu chỉ gợi ý, lưu rồi mới đưa cách sửa", () => {
    const target = { word: "receipt", example: "Please keep your *receipt*." };
    const draft = checkSentence(target, "She don't have the receipt.");
    expect(draft.by).toBe("quy-tac");
    expect(draft.notes[0].quote).toBe("She don't");
    expect(draft.notes.every((n) => n.fix === undefined)).toBe(true);
    expect(checkSentence(target, "She don't have the receipt.", true).notes[0].fix).toBe("She doesn't");
    expect(checkSentence(target, "I kept two receipts.").points).toEqual([{ text: "Dùng “receipt”", ok: true }]);
    expect(checkSentence(target, "I went to the market.").points[0]).toMatchObject({ ok: false, maybe: true });
    expect(checkSentence(target, "Please keep your receipt!").notes.at(-1)!.hint).toContain("giống hệt câu ví dụ");
  });
});

describe("đường tới mục tiêu", () => {
  const all = (v: number) => Object.fromEntries(SKILLS.map((s) => [s, v]));

  it("chặng xếp tăng dần, chặng nào cũng nói việc làm được ở đủ năm kỹ năng", () => {
    expect(STAGES.map((s) => s.from)).toEqual([...STAGES.map((s) => s.from)].sort((a, b) => a - b));
    expect(new Set(STAGES.flatMap((s) => Object.values(s.can))).size).toBe(STAGES.length * SKILLS.length);
  });

  it("đứng ở chặng đầu tiên còn kỹ năng chưa tới, mục tiêu nằm đúng chặng của điểm", () => {
    const target = targetAbility(650, all(160)), road = roadTo({ ...all(160), noi: 120 }, {}, target);
    expect(road.stages[road.at].id).toBe("a2-cong");
    expect(road.stages[road.at].skills).toMatchObject({ noi: "con", nghe: "toi" });
    expect(STAGES[road.goal].from).toBeGreaterThanOrEqual(target);
    expect(STAGES[road.goal - 1].from).toBeLessThan(target);
    expect(roadTo(all(400), {}, 400).at).toBe(STAGES.length);
  });

  it("chưa đo thì nói chưa đo: số ước lượng không được tính là đã qua chặng", () => {
    const blank = roadTo({}, {}, 200);
    expect(blank.at).toBe(0);
    expect(blank.unmeasured).toEqual([...SKILLS]);
    const some = roadTo(all(320), { noi: 3 }, 400);
    expect(some.unmeasured).toEqual(["noi"]);
    expect(some.stages[0].skills.noi).toBe("chua-do");
    expect(some.stages[some.at].id).toBe("b2-cong");
  });

  it("điểm TOEIC ở các mốc trùng bảng của ETS, dưới A2 thì không ghi", () => {
    expect([100, 200, 300, 400].map(toeicAt)).toEqual([225, 550, 785, 945]);
    expect(toeicAt(0)).toBeNull();
  });
});
