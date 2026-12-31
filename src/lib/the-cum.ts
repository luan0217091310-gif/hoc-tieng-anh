import "server-only";
import { COLLOCATIONS, VERB_QUIZ_ITEMS } from "@content/the-cum.ts";
import {
  CORE_VERBS,
  WORD_FORM_POS,
  type CollocationLevel,
  type CollocationTopic,
  type CoreVerb,
  type WordFormPos,
} from "@content/the-cum-nhom.ts";
import { WORD_FAMILIES } from "@content/ho-tu.ts";
import { exampleLines, wordLines } from "./audio-id.ts";
import { all, batch } from "./db.ts";
import { mixed } from "./grade.ts";
import { countDueWords, dayInVietnam, sound, type Sound } from "./study.ts";
import { ipa } from "./words.ts";

export type CumTuTab = "the-cum" | "dong-tu" | "ho-tu" | "dang-tu";

export type CumTuCounts = {
  collocations: number;
  verbQuiz: number;
  families: number;
  formQuiz: number;
  dueWords: number;
};

export type ClientCollocationCard = {
  id: string;
  phrase: string;
  topic: CollocationTopic;
  level: CollocationLevel;
  meaningVi: string;
  example: string;
  translation: string;
  tipVi: string;
  sound: Sound;
  exampleSound: Sound;
  saved: boolean;
};

/** Câu hỏi chọn make/do/take/have/get gửi xuống trình duyệt — KHÔNG kèm động từ đáp án, cụm đầy đủ hay mẹo. */
export type ClientVerbQuizItem = {
  qid: string;
  level: CollocationLevel;
  topic: CollocationTopic;
  sentence: string;
};

export type VerbGradeResult = {
  /** Đúng cả khi chọn động từ khác mà người bản xứ vẫn nói trong câu này ("have a seat"). */
  correct: boolean;
  answerVerb: CoreVerb;
  collocationId: string;
  phrase: string;
  meaningVi: string;
  example: string;
  translation: string;
  tipVi: string;
  sound: Sound;
  exampleSound: Sound;
  saved: boolean;
};

export type ClientWordForm = {
  pos: WordFormPos;
  word: string;
  ipa: string | null;
  meaningVi: string;
  example: string;
  translation: string;
  sound: Sound;
  exampleSound: Sound;
  saved: boolean;
};

export type ClientWordFamily = {
  id: string;
  root: string;
  level: CollocationLevel;
  forms: Record<WordFormPos, ClientWordForm>;
};

/** Câu điền dạng từ kiểu TOEIC Part 5 gửi xuống trình duyệt — KHÔNG kèm đáp án hay lời giải thích. */
export type ClientWordFormQuizItem = {
  qid: string;
  level: CollocationLevel;
  sentence: string;
  options: [string, string, string, string];
};

export type WordFormGradeResult = {
  correct: boolean;
  correctIndex: number;
  answerWord: string;
  targetPos: WordFormPos;
  meaningVi: string;
  translation: string;
  explainVi: string;
  familyId: string;
  root: string;
  sound: Sound;
  saved: boolean;
};

/* ---------- Bảng tra cứu nội bộ trên máy chủ (mã mờ, không để lộ đáp án trong mã câu) ---------- */

const VERB_BY_QID = new Map<string, (typeof VERB_QUIZ_ITEMS)[number]>(
  VERB_QUIZ_ITEMS.map((item, idx) => [`vq-${idx + 1}`, item]),
);
const VERB_QID_LIST = [...VERB_BY_QID.entries()];

const FAMILY_BY_ID = new Map(WORD_FAMILIES.map((f) => [f.id, f] as const));
const COLLOCATION_BY_ID = new Map(COLLOCATIONS.map((c) => [c.id, c] as const));

const FORM_BY_QID = new Map<string, (typeof WORD_FAMILIES)[number]>(
  WORD_FAMILIES.map((fam, idx) => [`fq-${idx + 1}`, fam]),
);
const FORM_QID_LIST = [...FORM_BY_QID.entries()];

/** Thứ tự xáo cố định của 4 lựa chọn cho mỗi câu Part 5, để đáp án đúng rải đều A/B/C/D. */
function formOptionOrder(familyId: string): WordFormPos[] {
  const idx = mixed(WORD_FORM_POS.length, `ho-tu|${familyId}`);
  return idx.map((i) => WORD_FORM_POS[i]);
}

function shuffleArray<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

async function savedWordSet(userId: string): Promise<Set<string>> {
  const rows = await all<{ word: string }>("SELECT word FROM words WHERE user_id = ?", [userId]);
  return new Set(rows.map((r) => r.word.toLowerCase()));
}

export async function getTabCounts(userId: string): Promise<CumTuCounts> {
  return {
    collocations: COLLOCATIONS.length,
    verbQuiz: VERB_QUIZ_ITEMS.length,
    families: WORD_FAMILIES.length,
    formQuiz: WORD_FAMILIES.length,
    dueWords: await countDueWords(userId),
  };
}

export async function getCollocationCards(userId: string): Promise<ClientCollocationCard[]> {
  const saved = await savedWordSet(userId);
  return COLLOCATIONS.map((c) => ({
    id: c.id,
    phrase: c.phrase,
    topic: c.topic,
    level: c.level,
    meaningVi: c.meaningVi,
    example: c.example,
    translation: c.translation,
    tipVi: c.tipVi,
    sound: sound(wordLines(c.phrase)),
    exampleSound: sound(exampleLines(c.example)),
    saved: saved.has(c.phrase.toLowerCase()),
  }));
}

/**
 * Trả về danh sách câu chọn động từ không chứa đáp án, kèm lượt mở đầu 10 câu
 * đã trộn đều trên máy chủ (mỗi động từ make/do/take/have/get lấy 2 câu).
 */
export function getVerbQuizData(): { items: ClientVerbQuizItem[]; initialQueue: string[] } {
  const items: ClientVerbQuizItem[] = VERB_QID_LIST.map(([qid, c]) => ({
    qid,
    level: c.level,
    topic: c.topic,
    sentence: c.quizSentence,
  }));
  const picked: string[] = [];
  for (const verb of CORE_VERBS) {
    const group = VERB_QID_LIST.filter(([, c]) => c.verb === verb).map(([qid]) => qid);
    picked.push(...shuffleArray(group).slice(0, 2));
  }
  return { items, initialQueue: shuffleArray(picked) };
}

export async function getWordFamilies(userId: string): Promise<ClientWordFamily[]> {
  const saved = await savedWordSet(userId);
  return WORD_FAMILIES.map((fam) => ({
    id: fam.id,
    root: fam.root,
    level: fam.level,
    forms: Object.fromEntries(
      WORD_FORM_POS.map((pos) => {
        const f = fam.forms[pos];
        return [
          pos,
          {
            pos,
            word: f.word,
            ipa: ipa(f.word),
            meaningVi: f.meaningVi,
            example: f.example,
            translation: f.translation,
            sound: sound(wordLines(f.word)),
            exampleSound: sound(exampleLines(f.example)),
            saved: saved.has(f.word.toLowerCase()),
          },
        ];
      }),
    ) as Record<WordFormPos, ClientWordForm>,
  }));
}

/**
 * Trả về 80 câu điền dạng từ kiểu TOEIC Part 5 không kèm đáp án/giải thích,
 * kèm lượt mở đầu 10 câu đã trộn đều theo 4 từ loại trên máy chủ.
 */
export function getWordFormQuizData(): { items: ClientWordFormQuizItem[]; initialQueue: string[] } {
  const items: ClientWordFormQuizItem[] = FORM_QID_LIST.map(([qid, fam]) => {
    const order = formOptionOrder(fam.id);
    const options = order.map((pos) => fam.forms[pos].word) as [string, string, string, string];
    return {
      qid,
      level: fam.level,
      sentence: fam.quiz.sentence,
      options,
    };
  });
  // Lấy 3 danh từ, 3 động từ, 2 tính từ, 2 trạng từ (hoặc xáo đều 2 mỗi loại + 2 ngẫu nhiên)
  const picked: string[] = [];
  const rest: string[] = [];
  for (const pos of WORD_FORM_POS) {
    const group = shuffleArray(FORM_QID_LIST.filter(([, f]) => f.quiz.targetPos === pos).map(([qid]) => qid));
    picked.push(...group.slice(0, 2));
    rest.push(...group.slice(2));
  }
  picked.push(...shuffleArray(rest).slice(0, 2));
  return { items, initialQueue: shuffleArray(picked) };
}

export async function gradeVerbChoice(userId: string, qid: string, verb: CoreVerb): Promise<VerbGradeResult | null> {
  const item = VERB_BY_QID.get(qid);
  if (!item) return null;
  const saved = await savedWordSet(userId);
  return {
    correct: verb === item.verb || Boolean(item.also?.includes(verb)),
    answerVerb: item.verb,
    collocationId: item.id,
    phrase: item.phrase,
    meaningVi: item.meaningVi,
    example: item.example,
    translation: item.translation,
    tipVi: item.tipVi,
    sound: sound(wordLines(item.phrase)),
    exampleSound: sound(exampleLines(item.example)),
    saved: saved.has(item.phrase.toLowerCase()),
  };
}

export async function gradeWordForm(userId: string, qid: string, choiceIndex: number): Promise<WordFormGradeResult | null> {
  const fam = FORM_BY_QID.get(qid);
  if (!fam || choiceIndex < 0 || choiceIndex >= WORD_FORM_POS.length) return null;
  const order = formOptionOrder(fam.id);
  const correctIndex = order.indexOf(fam.quiz.targetPos);
  const answer = fam.forms[fam.quiz.targetPos];
  const saved = await savedWordSet(userId);
  return {
    correct: choiceIndex === correctIndex,
    correctIndex,
    answerWord: answer.word,
    targetPos: fam.quiz.targetPos,
    meaningVi: answer.meaningVi,
    translation: fam.quiz.translation,
    explainVi: fam.quiz.explainVi,
    familyId: fam.id,
    root: fam.root,
    sound: sound(wordLines(answer.word)),
    saved: saved.has(answer.word.toLowerCase()),
  };
}

const UPSERT_WORD = `INSERT INTO words (user_id, word, meaning, example, translation, due_on, added_at) VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(user_id, word) DO UPDATE SET due_on = COALESCE(words.due_on, excluded.due_on), box = CASE WHEN words.due_on IS NULL THEN 0 ELSE words.box END`;

/** Lưu 1 hoặc nhiều cụm từ vào bảng `words` để ôn ngay trên thẻ lật /on-tu. */
export async function saveCollocationsToWords(
  userId: string,
  ids: string[],
): Promise<{ savedCount: number; words: string[]; dueWords: number }> {
  const today = dayInVietnam();
  const now = Date.now();
  const picked = ids
    .map((id) => COLLOCATION_BY_ID.get(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  if (!picked.length) return { savedCount: 0, words: [], dueWords: await countDueWords(userId) };
  await batch(
    picked.map((c, i) => ({
      sql: UPSERT_WORD,
      args: [userId, c.phrase, c.meaningVi, c.example, c.translation, today, now + i],
    })),
  );
  return {
    savedCount: picked.length,
    words: picked.map((c) => c.phrase),
    dueWords: await countDueWords(userId),
  };
}

/** Lưu 1 dạng từ (hoặc cả 4 dạng) trong một họ từ vào bảng `words` để ôn ngay trên /on-tu. */
export async function saveFamilyToWords(
  userId: string,
  familyId: string,
  pos?: WordFormPos,
): Promise<{ savedCount: number; words: string[]; dueWords: number } | null> {
  const fam = FAMILY_BY_ID.get(familyId);
  if (!fam) return null;
  const today = dayInVietnam();
  const now = Date.now();
  const list = pos ? [fam.forms[pos]] : WORD_FORM_POS.map((p) => fam.forms[p]);
  await batch(
    list.map((f, i) => ({
      sql: UPSERT_WORD,
      args: [userId, f.word, f.meaningVi, f.example, f.translation, today, now + i],
    })),
  );
  return {
    savedCount: list.length,
    words: list.map((f) => f.word),
    dueWords: await countDueWords(userId),
  };
}
