import { existsSync } from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { CLIPS } from "@content/am-thanh.ts";
import { WORD_FAMILIES, wordFamilyClips } from "@content/ho-tu.ts";
import { COLLOCATIONS, VERB_QUIZ_ITEMS, collocationClips } from "@content/the-cum.ts";
import { COLLOCATION_TOPICS, CORE_VERBS, WORD_FORM_POS } from "@content/the-cum-nhom.ts";
import { audioId } from "@/lib/audio-id.ts";
import { findMistakes } from "@/lib/rules.ts";
import {
  getCollocationCards,
  getVerbQuizData,
  getWordFamilies,
  getWordFormQuizData,
  gradeVerbChoice,
  gradeWordForm,
  saveCollocationsToWords,
  saveFamilyToWords,
} from "@/lib/the-cum.ts";
import { dueCards } from "@/lib/vocab.ts";
import { ipa } from "@/lib/words.ts";
import { newUser, useTempDb } from "./may-thu.ts";

describe("Thẻ cụm (150 cụm) và họ từ (80 họ) — nội dung & âm thanh (#96)", () => {
  it("đủ 150 cụm từ, 75 câu make/do/take/have/get chia đều 15 mỗi động từ, không trùng và sạch lỗi ngữ pháp", () => {
    expect(COLLOCATIONS).toHaveLength(150);
    expect(VERB_QUIZ_ITEMS).toHaveLength(75);

    for (const verb of CORE_VERBS) {
      expect(VERB_QUIZ_ITEMS.filter((c) => c.verb === verb)).toHaveLength(15);
    }
    for (const topic of COLLOCATION_TOPICS) {
      expect(COLLOCATIONS.filter((c) => c.topic === topic).length).toBeGreaterThanOrEqual(20);
    }

    const ids = new Set<string>();
    const phrases = new Set<string>();
    for (const c of COLLOCATIONS) {
      expect(ids.has(c.id), c.id).toBe(false);
      ids.add(c.id);
      expect(phrases.has(c.phrase.toLowerCase()), c.phrase).toBe(false);
      phrases.add(c.phrase.toLowerCase());
      expect(c.example.split("*"), c.id).toHaveLength(3);
      expect(findMistakes(c.example.replaceAll("*", ""), true), `${c.id} example`).toEqual([]);
      if (c.verb && c.quizSentence) {
        expect(c.quizSentence, c.id).toContain("___");
        expect(findMistakes(c.quizSentence.replace("___", c.verb), true), `${c.id} quiz`).toEqual([]);
      }
    }
  });

  it("đủ 80 họ từ (4 dạng khác nhau, có IPA) và 80 câu điền dạng từ cân đều 4 từ loại", () => {
    expect(WORD_FAMILIES).toHaveLength(80);
    for (const pos of WORD_FORM_POS) {
      expect(WORD_FAMILIES.filter((f) => f.quiz.targetPos === pos)).toHaveLength(20);
    }

    const ids = new Set<string>();
    for (const fam of WORD_FAMILIES) {
      expect(ids.has(fam.id), fam.id).toBe(false);
      ids.add(fam.id);
      const words = WORD_FORM_POS.map((p) => fam.forms[p].word.toLowerCase());
      expect(new Set(words).size, `${fam.id} phải có 4 dạng khác nhau`).toBe(4);
      for (const pos of WORD_FORM_POS) {
        const entry = fam.forms[pos];
        expect(ipa(entry.word), `${fam.id}.${pos} thiếu IPA`).toBeTruthy();
        expect(entry.example.split("*"), `${fam.id}.${pos}`).toHaveLength(3);
        expect(entry.example.split("*")[1].toLowerCase(), `${fam.id}.${pos}`).toBe(entry.word.toLowerCase());
        expect(findMistakes(entry.example.replaceAll("*", ""), true), `${fam.id}.${pos}`).toEqual([]);
      }
      expect(fam.quiz.sentence, fam.id).toContain("___");
      const filled = fam.quiz.sentence.replace("___", fam.forms[fam.quiz.targetPos].word);
      expect(findMistakes(filled, true), `${fam.id} quiz`).toEqual([]);
    }
  });

  it("mọi cụm từ, dạng từ và câu ví dụ đều đã có tệp mp3 Kokoro trong public/audio và content/am-thanh.ts", () => {
    const clipSet = new Set(CLIPS);
    const missingFile: string[] = [];
    const missingList: string[] = [];
    const all = [...collocationClips(), ...wordFamilyClips()];
    for (const lines of all) {
      const id = audioId(lines);
      if (!existsSync(path.resolve("public/audio", `${id}.mp3`))) missingFile.push(id);
      if (!clipSet.has(id)) missingList.push(id);
    }
    expect(missingFile, `thiếu tệp mp3: ${missingFile.slice(0, 5).join(", ")}`).toEqual([]);
    expect(missingList, `thiếu trong CLIPS: ${missingList.slice(0, 5).join(", ")}`).toEqual([]);
  });
});

describe("Thẻ cụm và họ từ — máy chủ không lộ đáp án, chấm bài và nối lịch ôn /on-tu (#96)", () => {
  useTempDb();
  let userId = "";

  beforeAll(async () => {
    userId = await newUser();
  });

  it("dữ liệu trò make/do/take/have/get không lộ đáp án và chấm đúng trên máy chủ", async () => {
    const { items, initialQueue } = getVerbQuizData();
    expect(items).toHaveLength(75);
    expect(initialQueue).toHaveLength(10);
    expect(new Set(initialQueue).size).toBe(10);

    const serialized = JSON.stringify(items);
    for (const sample of VERB_QUIZ_ITEMS.slice(0, 10)) {
      expect(serialized).not.toContain(sample.tipVi);
      expect(serialized).not.toContain(sample.phrase);
    }
    // Mã câu mờ (vq-1..75), không chứa tên động từ đáp án
    expect(items.every((i) => /^vq-\d+$/.test(i.qid))).toBe(true);

    const first = VERB_QUIZ_ITEMS[0];
    const ok = await gradeVerbChoice(userId, "vq-1", first.verb);
    expect(ok?.correct).toBe(true);
    expect(ok?.answerVerb).toBe(first.verb);
    const wrongVerb = CORE_VERBS.find((v) => v !== first.verb)!;
    const bad = await gradeVerbChoice(userId, "vq-1", wrongVerb);
    expect(bad?.correct).toBe(false);
    expect(bad?.answerVerb).toBe(first.verb);
  });

  it("động từ thứ hai mà người bản xứ vẫn nói thì cũng tính đúng, và chỉ ghi ở câu cần ghi", async () => {
    const seat = VERB_QUIZ_ITEMS.findIndex((c) => c.phrase === "take a seat");
    expect(await gradeVerbChoice(userId, `vq-${seat + 1}`, "have")).toMatchObject({ correct: true, answerVerb: "take" });
    expect(await gradeVerbChoice(userId, `vq-${seat + 1}`, "do")).toMatchObject({ correct: false, answerVerb: "take" });
    for (const c of VERB_QUIZ_ITEMS) {
      expect(c.quizSentence.replace("___", c.verb), c.id).toBe(c.example.replaceAll("*", ""));
      expect(c.also ?? [], c.id).not.toContain(c.verb);
      // Mẹo phải nói tới cách nói thứ hai, kẻo người học tưởng máy chấm nhầm.
      for (const v of c.also ?? []) expect(c.tipVi.toLowerCase(), c.id).toMatch(new RegExp(`\\b${v}\\b`));
    }
    expect(JSON.stringify(getVerbQuizData().items)).not.toContain("also");
  });

  it("dữ liệu bài điền dạng từ TOEIC Part 5 không lộ đáp án/giải thích và xáo đều A/B/C/D", async () => {
    const { items, initialQueue } = getWordFormQuizData();
    expect(items).toHaveLength(80);
    expect(initialQueue).toHaveLength(10);

    const serialized = JSON.stringify(items);
    for (const fam of WORD_FAMILIES.slice(0, 10)) {
      expect(serialized).not.toContain(fam.quiz.explainVi);
      expect(serialized).not.toContain(fam.quiz.translation);
    }

    // Kiểm tra đáp án đúng không bị dồn vào vị trí 0
    const indices = new Set<number>();
    for (let idx = 0; idx < 20; idx++) {
      const graded = await gradeWordForm(userId, `fq-${idx + 1}`, 0);
      expect(graded).not.toBeNull();
      indices.add(graded!.correctIndex);
    }
    expect(indices.size).toBeGreaterThanOrEqual(3);

    const g0 = await gradeWordForm(userId, "fq-1", 0);
    const gRight = await gradeWordForm(userId, "fq-1", g0!.correctIndex);
    expect(gRight?.correct).toBe(true);
    expect(gRight?.answerWord).toBe(WORD_FAMILIES[0].forms[WORD_FAMILIES[0].quiz.targetPos].word);
  });

  it("lưu cụm từ và họ từ đi thẳng vào lịch ôn /on-tu (dueCards)", async () => {
    const res1 = await saveCollocationsToWords(userId, ["ct-make-1", "ct-do-1"]);
    expect(res1.savedCount).toBe(2);

    const res2 = await saveFamilyToWords(userId, "ht-1", "tt");
    expect(res2?.savedCount).toBe(1);
    expect(res2?.words).toEqual(["successful"]);

    const due = await dueCards(userId);
    const words = due.map((c) => c.word);
    expect(words).toContain("make a decision");
    expect(words).toContain("do homework");
    expect(words).toContain("successful");

    const cards = await getCollocationCards(userId);
    expect(cards.find((c) => c.id === "ct-make-1")?.saved).toBe(true);
    const fams = await getWordFamilies(userId);
    expect(fams.find((f) => f.id === "ht-1")?.forms.tt.saved).toBe(true);
  });
});
