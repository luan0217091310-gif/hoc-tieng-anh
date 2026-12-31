import "server-only";
import {
  LINKING_ITEMS,
  SENTENCE_STRESS_ITEMS,
  WORD_STRESS_ITEMS,
  type Intonation,
  type LinkingGroupId,
  type SentenceStressGroup,
  type StressRuleId,
} from "@content/phat-am-nang-cao.ts";
import type { Line, Voice } from "@content/types.ts";
import { diffWords, type DiffPart } from "./compare.ts";
import { mixed } from "./grade.ts";
import { sound, type Sound } from "./study.ts";

/* Dữ liệu và chấm bài cho 3 phần phát âm nâng cao: nối âm/nuốt âm, trọng âm từ, trọng âm câu & ngữ điệu.
 * Toàn bộ đáp án, lời thoại chép chính tả và lời giải thích chỉ trả về sau khi người học nộp qua API. */

export type ClientLinkingStudy = {
  id: string;
  group: LinkingGroupId;
  phrase: string;
  marked: string;
  ipaSlow: string;
  ipaNatural: string;
  meaningVi: string;
  tipVi: string;
  slowSound: Sound;
  naturalSound: Sound;
};

export type ClientLinkingQuiz = {
  id: string;
  group: LinkingGroupId;
  contextVi: string;
  wordCount: number;
  sound: Sound;
};

export type ClientWordStress = {
  id: string;
  ruleId: StressRuleId;
  word: string;
  syllables: string[];
  meaningVi: string;
  sound: Sound;
};

export type ClientSentenceStress = {
  id: string;
  group: SentenceStressGroup;
  tokens: string[];
  focusCount: number;
  contextVi: string;
  whyChoices: string[];
  sound: Sound;
};

export type AdvancedPronunciationData = {
  linkingStudy: ClientLinkingStudy[];
  linkingQuiz: ClientLinkingQuiz[];
  wordStress: ClientWordStress[];
  sentenceStress: ClientSentenceStress[];
};

const voiceOf = (v?: Voice): Voice => v ?? "W";

/** Thứ tự xáo cố định cho 3 lý do của mỗi câu ngữ điệu để đáp án đúng không luôn đứng đầu. */
export function whyOrder(id: string): number[] {
  return mixed(3, `ngu-dieu-ly-do|${id}`);
}

export function getAdvancedPronunciationData(): AdvancedPronunciationData {
  const linkingStudy: ClientLinkingStudy[] = LINKING_ITEMS.map((item) => {
    const v = voiceOf(item.voice);
    return {
      id: item.id,
      group: item.group,
      phrase: item.phrase,
      marked: item.marked,
      ipaSlow: item.ipaSlow,
      ipaNatural: item.ipaNatural,
      meaningVi: item.meaningVi,
      tipVi: item.tipVi,
      slowSound: sound(item.slowWords.map((w): Line => [v, w])),
      naturalSound: sound([[v, item.phrase]]),
    };
  });

  const linkingQuiz: ClientLinkingQuiz[] = LINKING_ITEMS.map((item) => {
    const v = voiceOf(item.voice);
    return {
      id: item.id,
      group: item.group,
      contextVi: item.contextVi,
      wordCount: item.dictation.trim().split(/\s+/).length,
      sound: sound([[v, item.dictation]]),
    };
  });

  const wordStress: ClientWordStress[] = WORD_STRESS_ITEMS.map((item) => ({
    id: item.id,
    ruleId: item.ruleId,
    word: item.word,
    syllables: item.syllables,
    meaningVi: item.meaningVi,
    sound: sound([[voiceOf(item.voice), item.word]]),
  }));

  const sentenceStress: ClientSentenceStress[] = SENTENCE_STRESS_ITEMS.map((item) => {
    const order = whyOrder(item.id);
    return {
      id: item.id,
      group: item.group,
      tokens: item.tokens,
      focusCount: item.focusIndices.length,
      contextVi: item.contextVi,
      whyChoices: order.map((idx) => item.whyOptions[idx]),
      sound: sound([[voiceOf(item.voice), item.sentence]]),
    };
  });

  return { linkingStudy, linkingQuiz, wordStress, sentenceStress };
}

/* ---------- Chấm bài ở máy chủ ---------- */

export type LinkingGradeResult = {
  ok: boolean;
  score: number;
  parts: DiffPart[];
  right: number;
  total: number;
  phrase: string;
  marked: string;
  dictation: string;
  dictationMarked: string;
  dictationVi: string;
  tipVi: string;
};

export function gradeLinkingDictation(id: string, text: string): LinkingGradeResult | null {
  const item = LINKING_ITEMS.find((x) => x.id === id);
  if (!item) return null;
  const diff = diffWords(item.dictation, text);
  const shown = diff.parts.filter((p) => p.kind !== "extra");
  const right = shown.filter((p) => p.kind === "ok").length;
  const hasExtra = diff.parts.some((p) => p.kind === "extra");
  return {
    ok: right === shown.length && !hasExtra && text.trim().length > 0,
    score: diff.score,
    parts: diff.parts,
    right,
    total: shown.length,
    phrase: item.phrase,
    marked: item.marked,
    dictation: item.dictation,
    dictationMarked: item.dictationMarked,
    dictationVi: item.dictationVi,
    tipVi: item.tipVi,
  };
}

export type WordStressGradeResult = {
  ok: boolean;
  stressIndex: number;
  ipa: string;
  ruleId: StressRuleId;
  explainVi: string;
};

export function gradeWordStress(id: string, choice: number): WordStressGradeResult | null {
  const item = WORD_STRESS_ITEMS.find((x) => x.id === id);
  if (!item) return null;
  return {
    ok: choice === item.stressIndex,
    stressIndex: item.stressIndex,
    ipa: item.ipa,
    ruleId: item.ruleId,
    explainVi: item.explainVi,
  };
}

export type SentenceStressGradeResult = {
  ok: boolean;
  wordsOk: boolean;
  toneOk: boolean;
  whyOk: boolean;
  focusIndices: number[];
  intonation: Intonation;
  correctWhyIndex: number;
  vi: string;
  explainVi: string;
};

export function gradeSentenceStress(
  id: string,
  pickedIndices: number[],
  intonation: Intonation,
  whyChoice: number,
): SentenceStressGradeResult | null {
  const item = SENTENCE_STRESS_ITEMS.find((x) => x.id === id);
  if (!item) return null;
  const expected = [...item.focusIndices].sort((a, b) => a - b);
  const picked = [...new Set(pickedIndices)].sort((a, b) => a - b);
  const wordsOk = picked.length === expected.length && picked.every((v, i) => v === expected[i]);
  const toneOk = intonation === item.intonation;
  const order = whyOrder(item.id);
  const correctWhyIndex = order.indexOf(0);
  const whyOk = whyChoice === correctWhyIndex;
  return {
    ok: wordsOk && toneOk && whyOk,
    wordsOk,
    toneOk,
    whyOk,
    focusIndices: item.focusIndices,
    intonation: item.intonation,
    correctWhyIndex,
    vi: item.vi,
    explainVi: item.explainVi,
  };
}
