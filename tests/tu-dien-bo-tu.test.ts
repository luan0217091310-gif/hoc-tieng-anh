import { beforeEach, describe, expect, it } from "vitest";
import { createCustomSet, deleteCustomSet, getCustomSet, listCustomSets, parseWordList } from "@/lib/custom-sets.ts";
import { hasExternalDict, lookupFull, searchDictionary } from "@/lib/dict-store.ts";
import { addDeck, hasWord, listWords, saveWord } from "@/lib/vocab.ts";
import { answerPlay, openPlay, openRound, playHint } from "@/lib/word-play.ts";
import { wordKey } from "@/lib/word-sets.ts";
import { newUser, useTempDb } from "./may-thu.ts";

describe("từ điển Anh–Việt", () => {
  it("tra được từ nội bộ kèm phiên âm, nghĩa, dạng từ và ví dụ", async () => {
    const child = await lookupFull("children");
    expect(child).not.toBeNull();
    expect(child!.word).toBe("child");
    expect(child!.ipa).toBeTruthy();
    expect(child!.senses.length).toBeGreaterThan(0);
    expect(child!.forms.some((f) => f.form === "children")).toBe(true);

    const sched = await lookupFull("schedule");
    expect(sched).not.toBeNull();
    expect(sched!.senses[0].glosses[0]).toBeTruthy();
    expect(sched!.examples.length).toBeGreaterThan(0);
  });

  it("gợi ý tìm kiếm theo cả tiền tố tiếng Anh lẫn nghĩa tiếng Việt", async () => {
    const en = await searchDictionary("sched", 10);
    expect(en.some((s) => s.word.toLowerCase() === "schedule")).toBe(true);

    const vi = await searchDictionary("lịch", 10);
    expect(vi.length).toBeGreaterThan(0);
  });

  it("nếu gắn kho Kaikki (KHO_DIR/tu-dien.db) thì tra được từ ngoài từ điển nội bộ", async () => {
    if (!hasExternalDict()) return;
    const ext = await lookupFull("photosynthesis");
    expect(ext).not.toBeNull();
    expect(ext!.source).toBe("kaikki");
    expect(ext!.senses.length).toBeGreaterThan(0);
  });
});

describe("tự tạo và nhập bộ từ", () => {
  useTempDb();
  let user = "";
  beforeEach(async () => { user = await newUser(); });

  it("đọc được cả dòng có dấu ngăn lẫn dòng chỉ có một từ tiếng Anh, bỏ trùng và lọc dòng lỗi", async () => {
    const parsed = await parseWordList([
      "1. schedule",
      "deadline | hạn chót | We met the deadline yesterday. | Hôm qua chúng tôi kịp hạn chót.",
      "schedule | trùng nên bỏ",
      "reliable - đáng tin cậy",
      "12345 không hợp lệ",
    ].join("\n"));

    expect(parsed.words.map((w) => w.word)).toEqual(["schedule", "deadline", "reliable"]);
    expect(parsed.words[0].meaning).toBeTruthy();
    expect(parsed.words[1].example).toContain("*deadline*");
    expect(parsed.words[2].meaning).toBe("đáng tin cậy");
    expect(parsed.skipped).toEqual(["12345 không hợp lệ"]);
  });

  it("lưu, liệt kê, cô lập theo tài khoản và xóa bộ từ tự tạo", async () => {
    const res = await createCustomSet(user, "Từ họp tuần", "schedule\ndeadline | hạn chót | We met the deadline. | Chúng tôi kịp hạn chót.\nreliable | đáng tin cậy");
    expect("set" in res).toBe(true);
    if (!("set" in res)) return;

    const mine = await listCustomSets(user);
    expect(mine.map((s) => s.id)).toEqual([res.set.id]);

    const other = await newUser();
    expect(await getCustomSet(other, res.set.id)).toBeNull();
    expect(await deleteCustomSet(other, res.set.id)).toBe(false);

    expect(await addDeck(user, res.set.id)).toBe(true);
    expect((await listWords(user)).length).toBe(3);

    expect(await deleteCustomSet(user, res.set.id)).toBe(true);
    expect(await listCustomSets(user)).toEqual([]);
  });

  it("chơi được lượt câu hỏi trên bộ từ tự tạo, không lộ đáp án và chấm đúng/sai chuẩn", async () => {
    const created = await createCustomSet(user, "Bộ ngắn", [
      "deadline | hạn chót | We met the deadline. | Chúng tôi kịp hạn chót.",
      "milestone | cột mốc | This release is a big milestone. | Bản phát hành này là cột mốc lớn.",
    ].join("\n"));
    if (!("set" in created)) throw new Error(created.error);
    const setId = created.set.id;

    // Trò trắc nghiệm hình/nghĩa bổ sung đủ 4 lựa chọn dù bộ chỉ có 2 từ.
    const quiz = await openPlay(user, setId, 0, "hinh");
    expect(quiz).not.toBeNull();
    expect(quiz!.questions.length).toBe(2);
    for (const q of quiz!.questions) {
      expect(q.options?.length).toBe(4);
    }

    // Trò gõ từ không lộ đáp án, có gợi ý và chấm điểm được.
    const typeRound = await openPlay(user, setId, 0, "go");
    expect(typeRound).not.toBeNull();
    const first = typeRound!.questions[0];
    const targetWord = first.id === wordKey(setId, "deadline") ? "deadline" : "milestone";
    expect(JSON.stringify(first).toLowerCase()).not.toContain(`"${targetWord}"`);

    const hint = await playHint(user, first.id);
    expect(hint).toMatch(new RegExp(`^${targetWord[0]}·+$`));

    const wrong = await answerPlay(user, first.id, "wrongword");
    expect(wrong?.right).toBe(false);
    expect((await openRound(user))?.setId).toBe(setId);

    const right = await answerPlay(user, first.id, targetWord);
    expect(right?.right).toBe(true);
  });

  it("lưu được từ từ từ điển vào Từ của tôi (kể cả từ Kaikki nếu có kho)", async () => {
    expect(await saveWord(user, "schedule", "We checked the schedule.")).toBe(true);
    expect(await hasWord(user, "schedule")).toBe(true);

    if (hasExternalDict()) {
      expect(await saveWord(user, "photosynthesis", "")).toBe(true);
      expect(await hasWord(user, "photosynthesis")).toBe(true);
    }
  });
});
