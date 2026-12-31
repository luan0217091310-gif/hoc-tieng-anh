import { existsSync } from "node:fs";
import { dictionary as cmu } from "cmu-pronouncing-dictionary";
import { describe, expect, it } from "vitest";
import { CLIPS } from "@content/am-thanh.ts";
import { CONFUSION_GROUPS, PHONEMES, pronunciationClips } from "@content/phat-am.ts";
import {
  advancedPronunciationClips,
  LINKING_ITEMS,
  SENTENCE_STRESS_ITEMS,
  WORD_STRESS_ITEMS,
  WORD_STRESS_RULES,
} from "@content/phat-am-nang-cao.ts";
import { audioId } from "@/lib/audio-id.ts";
import {
  getAdvancedPronunciationData,
  gradeLinkingDictation,
  gradeSentenceStress,
  gradeWordStress,
  whyOrder,
} from "@/lib/phat-am.ts";

describe("bảng 44 âm và cặp âm dễ lẫn", () => {
  it("có đủ 44 âm chuẩn IPA với mã và ký hiệu không trùng", () => {
    expect(PHONEMES).toHaveLength(44);
    expect(PHONEMES.filter((p) => p.group === "nguyen-am-don")).toHaveLength(12);
    expect(PHONEMES.filter((p) => p.group === "nguyen-am-doi")).toHaveLength(8);
    expect(PHONEMES.filter((p) => p.group === "phu-am")).toHaveLength(24);
    expect(new Set(PHONEMES.map((p) => p.id)).size).toBe(44);
    expect(new Set(PHONEMES.map((p) => p.symbol)).size).toBe(44);
  });

  it("mỗi âm đều có hướng dẫn đặt lưỡi tiếng Việt và 4 từ mẫu", () => {
    for (const p of PHONEMES) {
      expect(p.tongue.length, p.id).toBeGreaterThan(20);
      expect(p.tipVi.length, p.id).toBeGreaterThan(15);
      expect(p.examples, p.id).toHaveLength(4);
      expect(new Set(p.examples.map((e) => e.word)).size, p.id).toBe(4);
      for (const ex of p.examples) {
        expect(ex.ipa, `${p.id}:${ex.word}`).toMatch(/^\/.+\/$/);
        expect(ex.vi, `${p.id}:${ex.word}`).toBeTruthy();
      }
      if (p.pairWith) {
        expect(PHONEMES.some((other) => other.id === p.pairWith), p.pairWith).toBe(true);
      }
    }
  });

  it("các nhóm cặp âm dễ lẫn có đủ ship/sheep, bad/bed, thin/tin và âm cuối s/z/t/d", () => {
    const pairs = CONFUSION_GROUPS.flatMap((g) => g.items.map((i) => `${i.wordA}/${i.wordB}`));
    expect(pairs).toContain("ship/sheep");
    expect(pairs).toContain("bad/bed");
    expect(pairs).toContain("thin/tin");
    expect(CONFUSION_GROUPS.some((g) => g.id === "am-cuoi-s-z")).toBe(true);
    expect(CONFUSION_GROUPS.some((g) => g.id === "am-cuoi-t-d")).toBe(true);

    for (const g of CONFUSION_GROUPS) {
      expect(g.items.length, g.id).toBeGreaterThanOrEqual(5);
      for (const item of g.items) {
        expect(item.wordA).not.toBe(item.wordB);
        expect(item.ipaA).toMatch(/^\/.+\/$/);
        expect(item.ipaB).toMatch(/^\/.+\/$/);
        expect(item.viA && item.viB && item.note).toBeTruthy();
      }
    }
  });

  it("mọi từ mẫu, cặp âm và bài phát âm nâng cao đều có tệp âm thanh (thiếu thì chạy npm run am-thanh)", () => {
    const needed = [...pronunciationClips(), ...advancedPronunciationClips()].map(audioId);
    expect(needed.filter((id) => !CLIPS.includes(id))).toEqual([]);
    expect(CLIPS.filter((id) => !existsSync(`public/audio/${id}.mp3`))).toEqual([]);
  });

  it("pronunciationClips chỉ chứa từ mẫu và cặp âm, không kéo câu chép chính tả vào bản đồ âm thanh trang", () => {
    const baseTexts = new Set(pronunciationClips().map((lines) => lines.map(([, text]) => text).join(" ")));
    for (const item of LINKING_ITEMS) {
      expect(baseTexts.has(item.dictation), item.id).toBe(false);
    }
  });
});

describe("phát âm nâng cao: nối âm, trọng âm từ, trọng âm câu và ngữ điệu", () => {
  it("nối âm & nuốt âm có đủ 30 cụm rõ ràng, đủ nhóm và có câu chép chính tả", () => {
    expect(LINKING_ITEMS).toHaveLength(30);
    expect(new Set(LINKING_ITEMS.map((i) => i.id)).size).toBe(30);
    expect(new Set(LINKING_ITEMS.map((i) => i.phrase.toLowerCase())).size).toBe(30);
    const phrases = LINKING_ITEMS.map((i) => i.phrase);
    expect(phrases.some((p) => p.includes("want to"))).toBe(true);
    expect(phrases).toContain("next day");
    expect(phrases).toContain("pick it up");
    for (const item of LINKING_ITEMS) {
      expect(item.slowWords.length, item.id).toBeGreaterThanOrEqual(2);
      expect(item.ipaSlow, item.id).toMatch(/^\/.+\/$/);
      expect(item.ipaNatural, item.id).toMatch(/^\/.+\/$/);
      expect(item.marked && item.meaningVi && item.tipVi && item.dictation && item.dictationVi && item.contextVi, item.id).toBeTruthy();
      expect(item.dictation.toLowerCase(), item.id).toContain(item.slowWords.slice(0, 2).join(" ").toLowerCase().replace("nice to", "meet you"));
    }
  });

  it("trọng âm từ có 6 quy tắc và 60 từ, đối chiếu khớp 100% CMU Pronouncing Dictionary", () => {
    expect(WORD_STRESS_RULES).toHaveLength(6);
    expect(WORD_STRESS_ITEMS).toHaveLength(60);
    expect(new Set(WORD_STRESS_ITEMS.map((i) => i.id)).size).toBe(60);
    expect(new Set(WORD_STRESS_ITEMS.map((i) => i.word.toLowerCase())).size).toBe(60);
    const dict = cmu as Record<string, string>;
    for (const item of WORD_STRESS_ITEMS) {
      const raw = dict[item.word.toLowerCase()];
      expect(raw, `CMU thiếu ${item.word}`).toBeTruthy();
      const stresses = raw.split("#")[0].trim().split(/\s+/).filter((p) => /\d$/.test(p)).map((p) => p.slice(-1));
      expect(item.syllables.length, `${item.word}: số âm tiết`).toBe(stresses.length);
      expect(stresses.indexOf("1"), `${item.word}: vị trí trọng âm chính`).toBe(item.stressIndex);
      expect(item.ipa, item.word).toMatch(/^\/.*ˈ.*\/$/);
      expect(item.syllables.join("").toLowerCase(), item.word).toBe(item.word.toLowerCase());
      expect(WORD_STRESS_RULES.some((r) => r.id === item.ruleId), item.word).toBe(true);
    }
  });

  it("trọng âm câu và ngữ điệu có đủ 15 câu (4 lên giọng, 11 xuống giọng), hợp lệ từ nhấn và lý do", () => {
    expect(SENTENCE_STRESS_ITEMS).toHaveLength(15);
    expect(new Set(SENTENCE_STRESS_ITEMS.map((i) => i.id)).size).toBe(15);
    expect(SENTENCE_STRESS_ITEMS.filter((i) => i.intonation === "len")).toHaveLength(4);
    expect(SENTENCE_STRESS_ITEMS.filter((i) => i.intonation === "xuong")).toHaveLength(11);
    for (const item of SENTENCE_STRESS_ITEMS) {
      expect(item.tokens.join(" "), item.id).toBe(item.sentence);
      expect(item.focusIndices.length, item.id).toBeGreaterThanOrEqual(1);
      for (const idx of item.focusIndices) {
        expect(idx, item.id).toBeGreaterThanOrEqual(0);
        expect(idx, item.id).toBeLessThan(item.tokens.length);
      }
      expect(new Set(item.whyOptions).size, item.id).toBe(3);
      expect(item.contextVi && item.vi && item.explainVi, item.id).toBeTruthy();
    }
  });

  it("dữ liệu gửi xuống trình duyệt không làm lộ đáp án, lời thoại chép hay giải thích", () => {
    const data = getAdvancedPronunciationData();
    const quizJson = JSON.stringify({
      linkingQuiz: data.linkingQuiz,
      wordStress: data.wordStress,
      sentenceStress: data.sentenceStress,
    });
    for (const item of LINKING_ITEMS) {
      expect(quizJson).not.toContain(item.dictation);
      expect(quizJson).not.toContain(item.dictationVi);
    }
    for (const item of WORD_STRESS_ITEMS) {
      expect(quizJson).not.toContain(item.explainVi);
      expect(quizJson).not.toContain(item.ipa);
    }
    for (const item of SENTENCE_STRESS_ITEMS) {
      expect(quizJson).not.toContain(item.explainVi);
      expect(quizJson).not.toContain(item.vi);
    }
    expect(quizJson).not.toContain("stressIndex");
    expect(quizJson).not.toContain("focusIndices");
  });

  it("hàm chấm bài trên máy chủ chấm đúng/sai chuẩn cho cả 3 phần", () => {
    const link = LINKING_ITEMS[0];
    expect(gradeLinkingDictation(link.id, link.dictation)?.ok).toBe(true);
    expect(gradeLinkingDictation(link.id, "wrong text")?.ok).toBe(false);

    const ws = WORD_STRESS_ITEMS[0];
    expect(gradeWordStress(ws.id, ws.stressIndex)?.ok).toBe(true);
    expect(gradeWordStress(ws.id, (ws.stressIndex + 1) % ws.syllables.length)?.ok).toBe(false);

    const ss = SENTENCE_STRESS_ITEMS[0];
    const rightWhy = whyOrder(ss.id).indexOf(0);
    expect(gradeSentenceStress(ss.id, ss.focusIndices, ss.intonation, rightWhy)?.ok).toBe(true);
    const wrongTone = ss.intonation === "len" ? "xuong" : "len";
    const bad = gradeSentenceStress(ss.id, ss.focusIndices, wrongTone, rightWhy);
    expect(bad?.ok).toBe(false);
    expect(bad?.wordsOk).toBe(true);
    expect(bad?.toneOk).toBe(false);
    expect(bad?.whyOk).toBe(true);
  });
});
