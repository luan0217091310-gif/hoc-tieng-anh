import { existsSync, readdirSync } from "node:fs";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { CLIPS } from "@content/am-thanh.ts";
import { NEAR } from "@content/tu-vung/gan-nhau.ts";
import { wordSets } from "@content/tu-vung/index.ts";
import { WORD_GROUPS, WORD_LEVELS, type SetWord } from "@content/tu-vung/khuon.ts";
import { audioId, exampleLines, wordLines } from "@/lib/audio-id.ts";
import { one, run } from "@/lib/db.ts";
import { KIND_NAME, PLAYS, type Play } from "@/lib/labels.ts";
import { dayInVietnam, getOpen, inDays } from "@/lib/study.ts";
import { answerCard, getSets, getWordStats, listWords } from "@/lib/vocab.ts";
import { answerPlay, currentRound, MINE, modesFor, openPlay, openRound, others, playHint, spreadModes, type Round } from "@/lib/word-play.ts";
import { confusable, findSet, findWord, partsOf, sets, wordKey } from "@/lib/word-sets.ts";
import { newUser, useTempDb } from "./may-thu.ts";

const words = wordSets.flatMap((s) => s.words);

describe("nội dung bộ từ", () => {
  it("đủ chủ đề, đủ cột, không trùng từ trong một bộ", () => {
    expect(wordSets.length).toBeGreaterThanOrEqual(51);
    expect(new Set(words.map((w) => w.word.toLowerCase())).size).toBeGreaterThan(2150);
    expect(new Set(sets.map((s) => s.id)).size).toBe(sets.length);
    for (const s of wordSets) {
      expect(WORD_GROUPS, s.id).toContain(s.group);
      expect(new Set(s.words.map((w) => w.word.toLowerCase())).size, s.id).toBe(s.words.length);
      expect(s.words.map((w) => WORD_LEVELS.indexOf(w.level)), s.id).toEqual(s.words.map((w) => WORD_LEVELS.indexOf(w.level)).sort());
      for (const w of s.words) {
        expect(w.meaning && KIND_NAME[w.kind!] && WORD_LEVELS.includes(w.level), w.word).toBeTruthy();
        if (w.example) expect([w.example.split("*").length, !!w.translation], w.word).toEqual([3, true]);
      }
    }
  });
  it("một từ ở hai chủ đề phải cùng nghĩa, vì sổ từ của người học chỉ có một dòng cho mỗi từ", () => {
    const seen = new Map<string, string>();
    for (const w of words) { expect(seen.get(w.word.toLowerCase()) ?? w.meaning, w.word).toBe(w.meaning); seen.set(w.word.toLowerCase(), w.meaning); }
  });
  it("hình nào cũng có tệp, tệp nào cũng có chỗ dùng", () => {
    const used = new Set(wordSets.flatMap((s) => [s.cover, ...s.words.map((w) => w.pic)]).filter(Boolean).map((id) => `${id}.webp`));
    expect([...used].filter((f) => !existsSync(`public/tu/${f}`))).toEqual([]);
    expect(readdirSync("public/tu").filter((f) => !used.has(f))).toEqual([]);
  });
  it("chia phần không sót từ nào, mỗi phần từ 7 tới 14 từ", () => {
    for (const s of sets) {
      const parts = partsOf(s);
      expect(parts.flatMap((p) => p.words), s.id).toEqual(s.words);
      expect(parts.every((p) => p.words.length >= 7 && p.words.length <= 14), s.id).toBe(true);
    }
  });
  it("danh sách từ dễ lẫn không có dòng thừa", () => { expect(NEAR.filter((g) => g.length < 2)).toEqual([]); });
});

describe("lượt chơi", () => {
  useTempDb();
  let user = "";
  beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
  beforeEach(async () => { user = await newUser(); });

  const wordOf = (id: string) => findWord(id)!.word;
  const rightFor = (round: Round, id: string) => { const q = round.questions.find((x) => x.id === id)!; const w = wordOf(id); return q.mode !== "nghe" ? w.word : q.options!.some((o) => o.pic) ? String(w.pic) : w.meaning; };

  it("mọi bộ, mọi kiểu: đúng một đáp án, không có từ dễ lẫn, không lộ đáp án", async () => {
    for (const set of sets) for (const play of Object.keys(PLAYS) as Play[]) {
      const round = await openPlay(user, set.id, 0, play);
      if (!round) { expect(["dien", "nghe", "chep"], `${set.id} ${play}`).toContain(play); continue; }
      for (const q of round.questions) {
        const w = wordOf(q.id);
        const name = `${set.id} ${play} ${w.word}`;
        if (q.options) {
          expect(q.options.length, name).toBe(4);
          const right = rightFor(round, q.id);
          expect(q.options.filter((o) => o.value === right).length, name).toBe(1);
          const near = q.options.filter((o) => o.value !== right).flatMap((o) => set.words.filter((x) => x.word === o.value || String(x.pic) === o.value || x.meaning === o.value)).filter((x: SetWord) => confusable(x, w));
          expect(near.map((x) => x.word), name).toEqual([]);
        } else if (q.mode !== "ghep") expect(JSON.stringify({ ...q, mode: "" }).toLowerCase(), name).not.toContain(`"${w.word.toLowerCase()}"`);
        if (q.mode === "dien") expect(q.sentence, name).toContain("___");
      }
      if (round.boards) expect(round.boards.flat().sort(), set.id).toEqual(round.questions.map((q) => wordOf(q.id).word).sort());
    }
  }, 60_000);

  it("hình dùng chung cho hai từ không làm đáp án sai khi một trong hai từ dễ lẫn với từ đang hỏi", () => {
    for (const set of sets) for (const w of set.words) for (let n = 0; n < 6; n++) {
      const shown = others(w, set.words, 3, `${n}`, (x) => !!x.pic).map((x) => x.pic);
      const near = set.words.filter((x) => x.pic && shown.includes(x.pic) && confusable(x, w));
      expect(near.map((x) => x.word), `${set.id} ${w.word}`).toEqual([]);
    }
  });

  it("từ mới hẹn ngày mai; đúng trước hẹn không giãn lịch, đúng khi tới hẹn mới giãn, sai thì về đầu", async () => {
    const id = wordKey("gia-dinh", partsOf(findSet("gia-dinh")!)[0].words[0].word);
    const ask = async (right: boolean) => { const round = (await openPlay(user, "gia-dinh", 1, "go"))!; const r = await answerPlay(user, id, right ? rightFor(round, id) : "xxx"); await run("DELETE FROM word_rounds WHERE user_id = ?", [user]); return r; };
    const row = async () => (await listWords(user))[0];
    expect((await ask(true))!.right).toBe(true);
    expect(await row()).toMatchObject({ box: 0, dueOn: inDays(1), seen: 1, hits: 1 });
    await ask(true);
    expect(await row()).toMatchObject({ box: 0, dueOn: inDays(1), seen: 2 });
    await run("UPDATE words SET due_on = ? WHERE user_id = ?", [dayInVietnam(), user]);
    await ask(true);
    expect(await row()).toMatchObject({ box: 1, dueOn: inDays(3) });
    expect((await ask(false))!.right).toBe(false);
    expect(await row()).toMatchObject({ box: 0, dueOn: inDays(1), seen: 4, hits: 3 });
    expect(await getWordStats(user)).toMatchObject({ total: 1, "dang-hoc": 1, seen: 4, hits: 3, due: 0 });
  });

  it("lượt Trộn luôn chia đều kiểu câu, kể cả khi xen từ có tiếng với từ chưa có tiếng", () => {
    const full = ["hinh", "nghe", "chep", "dien", "go", "ghep"] as const, silent = ["hinh", "dien", "go", "ghep"] as const;
    for (let n = 0; n < 300; n++) {
      const can = Array.from({ length: 10 }, (_, i) => [...((i * 7 + n) % 3 ? full : silent)]);
      const modes = spreadModes(can, `hat-${n}`);
      modes.forEach((m, i) => expect(can[i]).toContain(m));
      expect(modes).not.toContain("ghep");
      const counts = [...Map.groupBy(modes, (m) => m).values()].map((l) => l.length);
      expect(counts.length).toBeGreaterThanOrEqual(4);
      expect(Math.max(...counts)).toBeLessThanOrEqual(4);
    }
  });

  it("thoát ra vào lại còn đúng chỗ; hỏi lại câu sai không tính thêm; xong thì đóng lượt", async () => {
    const round = (await openPlay(user, "mon-an", 1, "tron"))!;
    expect(new Set(round.questions.map((q) => q.mode)).size).toBeGreaterThan(2);
    const [first, ...rest] = round.questions;
    expect((await answerPlay(user, first.id, "sai rồi"))!.card.word).toBe(wordOf(first.id).word);
    await answerPlay(user, rest[0].id, rightFor(round, rest[0].id));
    const again = (await openPlay(user, "mon-an", 1, "tron"))!;
    expect(again.questions).toEqual(round.questions);
    expect(again.done).toEqual({ [first.id]: 0, [rest[0].id]: 1 });
    expect(await openRound(user)).toMatchObject({ setId: "mon-an", part: 1, left: round.questions.length - 1 });
    for (const q of rest.slice(1)) await answerPlay(user, q.id, rightFor(round, q.id));
    await answerPlay(user, first.id, rightFor(round, first.id));
    expect((await one<{ seen: number }>("SELECT seen FROM word_days WHERE user_id = ?", [user]))!.seen).toBe(round.questions.length);
    expect([await openRound(user), await currentRound(user)]).toEqual([null, null]);
    expect((await getSets(user)).find((s) => s.id === "mon-an")!.saved).toBe(round.questions.length);
  });

  it("không trả lời được câu ngoài lượt hoặc lượt của người khác", async () => {
    const round = (await openPlay(user, "mon-an", 1, "go"))!;
    const other = await newUser();
    expect(await answerPlay(other, round.questions[0].id, "x")).toBeNull();
    expect(await answerPlay(user, wordKey("gia-dinh", "mother"), "mother")).toBeNull();
    expect(await playHint(other, round.questions[0].id)).toBeNull();
    expect(await playHint(user, round.questions[0].id)).toMatch(/^\S·+/);
    expect(await openPlay(user, "khong-co", 1, "tron")).toBeNull();
  });

  it("chơi với từ của tôi lấy từ hay quên trước; ôn bằng thẻ cũng vào thống kê", async () => {
    expect(await openPlay(user, MINE, 0, "tron")).toBeNull();
    const round = (await openPlay(user, "thoi-tiet", 1, "go"))!;
    for (const q of round.questions) await answerPlay(user, q.id, rightFor(round, q.id));
    const mine = (await openPlay(user, MINE, 0, "hinh"))!;
    expect(mine.questions.every((q) => round.questions.some((r) => wordOf(r.id).word === wordOf(q.id).word))).toBe(true);
    const before = await getWordStats(user);
    await answerCard(user, wordOf(round.questions[0].id).word, true);
    expect((await getWordStats(user)).seen).toBe(before.seen + 1);
  });

  it("từ thiếu câu ví dụ thì không có câu điền", () => {
    const bare = words.find((w) => !w.example);
    if (bare) expect(modesFor(bare)).not.toContain("dien");
  });
});

it("từ nào và câu ví dụ nào cũng có giọng đọc (thiếu thì chạy npm run am-thanh)", () => {
  const silent = sets.flatMap((s) => s.words).filter((w) => !CLIPS.includes(audioId(wordLines(w.word))) || (w.example && !CLIPS.includes(audioId(exampleLines(w.example)))));
  expect(silent.map((w) => w.word)).toEqual([]);
});
