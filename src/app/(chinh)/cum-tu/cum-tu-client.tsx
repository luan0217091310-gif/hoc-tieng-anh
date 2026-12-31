"use client";
import Link from "@/components/di.tsx";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  COLLOCATION_LEVELS,
  COLLOCATION_TOPICS,
  CORE_VERB_GUIDE,
  CORE_VERBS,
  WORD_FORM_POS,
  type CollocationLevel,
  type CollocationTopic,
  type CoreVerb,
  type WordFormPos,
} from "@content/the-cum-nhom.ts";
import { Board } from "@/components/bang.tsx";
import { SoundButton } from "@/components/player/audio.tsx";
import { Empty, Paper } from "@/components/tranh.tsx";
import { Icon, Sentence } from "@/components/ui.tsx";
import { FlipCard } from "@/components/word/flip.tsx";
import { COLLOCATION_TOPIC_NAME, WORD_FORM_NAME } from "@/lib/labels.ts";
import type {
  ClientCollocationCard,
  ClientVerbQuizItem,
  ClientWordFamily,
  ClientWordFormQuizItem,
  CumTuTab,
  VerbGradeResult,
  WordFormGradeResult,
} from "@/lib/the-cum.ts";
import { chime } from "@/lib/tieng.ts";

const LETTERS = ["A", "B", "C", "D"] as const;

type Props = {
  userId: string;
  tab: CumTuTab;
  dueWords: number;
  cards?: ClientCollocationCard[];
  verbQuiz?: { items: ClientVerbQuizItem[]; initialQueue: string[] };
  families?: ClientWordFamily[];
  formQuiz?: { items: ClientWordFormQuizItem[]; initialQueue: string[] };
};

/** Tô nổi phần cụm từ / dạng từ bọc trong cặp dấu *...* của câu ví dụ. */
function HighlightStar({ text }: { text: string }) {
  return (
    <span lang="en">
      {text.split("*").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="cho-trong font-bold">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}

function readStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* trình duyệt chặn lưu cục bộ thì bỏ qua */
  }
}

function shuffleIds(list: string[]): string[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function CumTuClient({ userId, tab, dueWords: initialDue, cards, verbQuiz, families, formQuiz }: Props) {
  const [dueWords, setDueWords] = useState(initialDue);

  return (
    <div className="space-y-6">
      {tab === "the-cum" && cards && (
        <CollocationDeck userId={userId} cards={cards} dueWords={dueWords} onDueChange={setDueWords} />
      )}
      {tab === "dong-tu" && verbQuiz && (
        <VerbQuizRunner
          userId={userId}
          items={verbQuiz.items}
          initialQueue={verbQuiz.initialQueue}
          onDueChange={setDueWords}
        />
      )}
      {tab === "ho-tu" && families && (
        <WordFamilyExplorer userId={userId} families={families} dueWords={dueWords} onDueChange={setDueWords} />
      )}
      {tab === "dang-tu" && formQuiz && (
        <WordFormQuizRunner
          userId={userId}
          items={formQuiz.items}
          initialQueue={formQuiz.initialQueue}
          onDueChange={setDueWords}
        />
      )}
    </div>
  );
}

/* ============================================================================
 * TAB 1: THẺ LẬT 150 CỤM TỪ (dùng lại FlipCard + lưu thẳng vào /on-tu)
 * ========================================================================== */

type SavedCardState = { topic: CollocationTopic | "tat-ca"; level: CollocationLevel | "tat-ca"; cardId?: string };

function CollocationDeck({
  userId,
  cards,
  dueWords,
  onDueChange,
}: {
  userId: string;
  cards: ClientCollocationCard[];
  dueWords: number;
  onDueChange: (n: number) => void;
}) {
  const storeKey = `capyup:cum-tu-card:${userId}`;
  const [topic, setTopic] = useState<CollocationTopic | "tat-ca">("tat-ca");
  const [level, setLevel] = useState<CollocationLevel | "tat-ca">("tat-ca");
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set(cards.filter((c) => c.saved).map((c) => c.id)));
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const filtered = useMemo(
    () =>
      cards.filter(
        (c) => (topic === "tat-ca" || c.topic === topic) && (level === "tat-ca" || c.level === level),
      ),
    [cards, topic, level],
  );

  // Khôi phục đúng thẻ đang học dở khi quay lại trang.
  useEffect(() => {
    const prev = readStorage<SavedCardState>(storeKey);
    if (prev) {
      const nextTopic = prev.topic === "tat-ca" || COLLOCATION_TOPICS.includes(prev.topic) ? prev.topic : "tat-ca";
      const nextLevel = prev.level === "tat-ca" || COLLOCATION_LEVELS.includes(prev.level) ? prev.level : "tat-ca";
      setTopic(nextTopic);
      setLevel(nextLevel);
      if (prev.cardId) {
        const list = cards.filter(
          (c) => (nextTopic === "tat-ca" || c.topic === nextTopic) && (nextLevel === "tat-ca" || c.level === nextLevel),
        );
        const found = list.findIndex((c) => c.id === prev.cardId);
        if (found >= 0) setIndex(found);
      }
    }
    setHydrated(true);
  }, [storeKey, cards]);

  const safeIndex = filtered.length ? Math.min(index, filtered.length - 1) : 0;
  const current = filtered[safeIndex];

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(storeKey, { topic, level, cardId: current?.id } satisfies SavedCardState);
  }, [hydrated, storeKey, topic, level, current?.id]);

  const flip = useCallback(() => {
    chime("lat");
    setOpen((o) => !o);
  }, []);

  const step = useCallback(
    (delta: number) => {
      if (!filtered.length) return;
      setOpen(false);
      setNotice(null);
      setIndex((i) => (i + delta + filtered.length) % filtered.length);
    },
    [filtered.length],
  );

  async function saveIds(ids: string[], label: string) {
    setSaving(true);
    setNotice(null);
    try {
      const r = await fetch("/api/cum-tu/luu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "cum", ids }),
      });
      const data = await r.json();
      if (!r.ok) {
        setNotice(data.error ?? "Chưa lưu được. Bạn thử lại nhé.");
        return;
      }
      chime("khop");
      setSavedIds((prev) => new Set([...prev, ...ids]));
      onDueChange(data.dueWords);
      setNotice(label);
    } catch {
      setNotice("Không nối được máy chủ. Bạn thử lại khi có mạng.");
    } finally {
      setSaving(false);
    }
  }

  const batchIds = filtered.slice(safeIndex, safeIndex + 10).map((c) => c.id);
  const unsavedInBatch = batchIds.filter((id) => !savedIds.has(id));

  return (
    <div className="space-y-6">
      <Paper title="Lọc bộ thẻ cụm" note="Chọn một chủ đề hoặc trình độ, lật thẻ rồi lưu những cụm bạn muốn đưa vào lịch ôn.">
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo chủ đề">
            <button
              type="button"
              className="chip"
              aria-pressed={topic === "tat-ca"}
              onClick={() => {
                setTopic("tat-ca");
                setIndex(0);
                setOpen(false);
              }}
            >
              Tất cả chủ đề
            </button>
            {COLLOCATION_TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                className="chip"
                aria-pressed={topic === t}
                onClick={() => {
                  setTopic(t);
                  setIndex(0);
                  setOpen(false);
                }}
              >
                {COLLOCATION_TOPIC_NAME[t]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Lọc theo trình độ">
            <span className="mr-1 text-sm font-semibold text-chu-phu">Trình độ:</span>
            <button
              type="button"
              className="chip"
              aria-pressed={level === "tat-ca"}
              onClick={() => {
                setLevel("tat-ca");
                setIndex(0);
                setOpen(false);
              }}
            >
              Tất cả
            </button>
            {COLLOCATION_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                className="chip"
                aria-pressed={level === lv}
                onClick={() => {
                  setLevel(lv);
                  setIndex(0);
                  setOpen(false);
                }}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
      </Paper>

      {!current ? (
        <Empty title="Chưa có cụm nào khớp bộ lọc này">
          Bạn chuyển sang trình độ khác hoặc chọn “Tất cả chủ đề” để xem đủ 150 cụm nhé.
        </Empty>
      ) : (
        <section aria-label="Thẻ cụm đang học" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-chu-phu">
            <span className="tabular-nums">
              Thẻ {safeIndex + 1} / {filtered.length} · {COLLOCATION_TOPIC_NAME[current.topic]} · {current.level}
            </span>
            {savedIds.has(current.id) && (
              <span className="inline-flex items-center gap-1 text-dung">
                <Icon name="check" className="size-4" />
                Đã nằm trong lịch ôn
              </span>
            )}
          </div>

          <FlipCard
            open={open}
            onTap={flip}
            left={{ label: "Thẻ sau", run: () => step(1) }}
            right={{ label: "Thẻ trước", run: () => step(-1) }}
            front={
              <div className="flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center sm:p-8">
                <span className="text-sm font-semibold text-chu-phu">
                  {COLLOCATION_TOPIC_NAME[current.topic]} · {current.level}
                </span>
                <p lang="en" className="font-to text-3xl font-bold leading-snug sm:text-4xl">
                  {current.phrase}
                </p>
                <div className="flex items-center gap-3">
                  <SoundButton sound={current.sound} label={`Nghe cụm ${current.phrase}`} />
                  <span className="text-sm text-chu-phu">Nghe giọng mẫu</span>
                </div>
                <p className="mt-2 text-sm text-chu-phu">Chạm thẻ hoặc bấm Lật thẻ để xem nghĩa và câu ví dụ</p>
              </div>
            }
            back={
              <div className="flex min-h-64 flex-col justify-between gap-4 p-6 sm:p-8">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p lang="en" className="font-to text-2xl font-bold">
                      {current.phrase}
                    </p>
                    <span className="text-sm font-semibold text-chu-phu">{current.level}</span>
                  </div>
                  <p className="text-xl font-semibold text-cam-chu">{current.meaningVi}</p>
                  <div className="flex items-start gap-3 border-t border-ke pt-3">
                    <SoundButton sound={current.exampleSound} label="Nghe câu ví dụ" />
                    <div className="min-w-0 space-y-1">
                      <p className="text-lg leading-relaxed">
                        <HighlightStar text={current.example} />
                      </p>
                      <p className="text-chu-phu">{current.translation}</p>
                    </div>
                  </div>
                </div>
                <p className="border-t border-ke pt-3 text-sm text-chu-phu">{current.tipVi}</p>
              </div>
            }
          />

          <div className="mx-auto flex max-w-xl flex-wrap items-center justify-center gap-3">
            <button type="button" className="nut nut-vien" onClick={() => step(-1)}>
              <Icon name="back" className="size-4" />
              Thẻ trước
            </button>
            <button type="button" className="nut nut-chinh" onClick={flip}>
              <Icon name="flip" className="size-4" />
              {open ? "Xem mặt trước" : "Lật thẻ"}
            </button>
            <button type="button" className="nut nut-vien" onClick={() => step(1)}>
              Thẻ sau
              <Icon name="next" className="size-4" />
            </button>
          </div>

          <div className="mx-auto flex max-w-xl flex-wrap items-center justify-between gap-3 border-t border-ke pt-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="nut nut-vien"
                disabled={saving || savedIds.has(current.id)}
                onClick={() =>
                  void saveIds([current.id], `Đã đưa “${current.phrase}” vào lịch ôn hôm nay.`)
                }
              >
                <Icon name={savedIds.has(current.id) ? "check" : "save"} className="size-4" />
                {savedIds.has(current.id) ? "Đã lưu để ôn" : "Lưu cụm này để ôn"}
              </button>
              {unsavedInBatch.length > 1 && (
                <button
                  type="button"
                  className="nut nut-vien"
                  disabled={saving}
                  onClick={() =>
                    void saveIds(
                      unsavedInBatch,
                      `Đã đưa thêm ${unsavedInBatch.length} cụm vào lịch ôn hôm nay.`,
                    )
                  }
                >
                  Lưu {unsavedInBatch.length} cụm kế tiếp
                </button>
              )}
            </div>
            {dueWords > 0 && (
              <Link href="/on-tu" className="noi inline-flex min-h-11 items-center text-sm font-semibold">
                Ôn từ ({dueWords} thẻ)
              </Link>
            )}
          </div>

          {notice && (
            <p role="status" className="mx-auto max-w-xl text-center font-semibold text-dung">
              {notice}
            </p>
          )}
        </section>
      )}
    </div>
  );
}

/* ============================================================================
 * TAB 2: TRÒ CHỌN ĐỘNG TỪ MAKE / DO / TAKE / HAVE / GET (chấm trên máy chủ)
 * ========================================================================== */

type QuizProgress = { queue: string[]; at: number; right: number; missed: string[] };

function VerbQuizRunner({
  userId,
  items,
  initialQueue,
  onDueChange,
}: {
  userId: string;
  items: ClientVerbQuizItem[];
  initialQueue: string[];
  onDueChange: (n: number) => void;
}) {
  const storeKey = `capyup:cum-tu-v:${userId}`;
  const byId = useMemo(() => new Map(items.map((i) => [i.qid, i])), [items]);

  const [queue, setQueue] = useState<string[]>(initialQueue);
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [picked, setPicked] = useState<CoreVerb | null>(null);
  const [result, setResult] = useState<VerbGradeResult | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const prev = readStorage<QuizProgress>(storeKey);
    if (prev && Array.isArray(prev.queue) && prev.queue.length > 0 && prev.at < prev.queue.length) {
      const valid = prev.queue.filter((id) => byId.has(id));
      if (valid.length > 0 && prev.at < valid.length) {
        setQueue(valid);
        setAt(prev.at);
        setRight(Math.max(0, prev.right ?? 0));
        setMissed((prev.missed ?? []).filter((id) => byId.has(id)));
      }
    }
    setHydrated(true);
  }, [storeKey, byId]);

  useEffect(() => {
    if (!hydrated) return;
    // Nếu câu hiện tại đã chấm xong thì lưu vị trí câu kế để quay lại không bị chấm lặp.
    const nextAt = result ? at + 1 : at;
    writeStorage(storeKey, { queue, at: nextAt, right, missed } satisfies QuizProgress);
  }, [hydrated, storeKey, queue, at, right, missed, result]);

  const current = queue[at] ? byId.get(queue[at]) : undefined;

  const choose = useCallback(
    async (verb: CoreVerb) => {
      if (!current || sending || result) return;
      setSending(true);
      setError(null);
      setPicked(verb);
      setSavedNotice(null);
      try {
        const r = await fetch("/api/cum-tu/cham", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind: "dong-tu", qid: current.qid, verb }),
        });
        const data = await r.json();
        if (!r.ok) {
          setError(data.error ?? "Chưa chấm được câu này.");
          setPicked(null);
          return;
        }
        const graded = data as VerbGradeResult;
        setResult(graded);
        chime(graded.correct ? "dung" : "sai");
        if (graded.correct) setRight((n) => n + 1);
        else setMissed((m) => (m.includes(current.qid) ? m : [...m, current.qid]));
      } catch {
        setError("Không nối được máy chủ. Bạn thử lại nhé.");
        setPicked(null);
      } finally {
        setSending(false);
      }
    },
    [current, sending, result],
  );

  const next = useCallback(() => {
    setPicked(null);
    setResult(null);
    setError(null);
    setSavedNotice(null);
    setAt((n) => n + 1);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (!current) return;
      if (!result && e.key >= "1" && e.key <= "5") {
        const verb = CORE_VERBS[Number(e.key) - 1];
        if (verb) void choose(verb);
      } else if (result && e.key === "Enter") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, result, choose, next]);

  function startRound(ids: string[]) {
    setQueue(ids);
    setAt(0);
    setRight(0);
    setMissed([]);
    setPicked(null);
    setResult(null);
    setError(null);
    setSavedNotice(null);
  }

  async function saveCurrentPhrase() {
    if (!result) return;
    const r = await fetch("/api/cum-tu/luu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "cum", ids: [result.collocationId] }),
    });
    const data = await r.json();
    if (r.ok) {
      chime("khop");
      setResult({ ...result, saved: true });
      onDueChange(data.dueWords);
      setSavedNotice(`Đã đưa “${result.phrase}” vào lịch ôn hôm nay.`);
    }
  }

  if (!current) {
    return (
      <Board
        art={right * 2 >= queue.length ? "c-mung" : "c-nghi"}
        title={`Xong lượt luyện: đúng ${right} trên ${queue.length} câu`}
        dots={[right, queue.length]}
        actions={
          <>
            {missed.length > 0 && (
              <button type="button" className="nut nut-phan nut-to" onClick={() => startRound(shuffleIds(missed))}>
                Làm lại {missed.length} câu chưa đúng
              </button>
            )}
            <button
              type="button"
              className={missed.length > 0 ? "nut nut-vien" : "nut nut-phan nut-to"}
              onClick={() => startRound(shuffleIds(items.map((i) => i.qid)).slice(0, 10))}
            >
              Lượt 10 câu mới
            </button>
          </>
        }
      >
        Ghi nhớ nhanh: mỗi lần chọn nhầm giữa make, do, take, have, get, lưu cụm đó vào lịch ôn là sẽ gặp lại.
      </Board>
    );
  }

  return (
    <div className="space-y-6">
      <details className="giay rounded-[22px]! px-5 py-2">
        <summary className="noi inline-flex min-h-11 items-center font-semibold">
          Mẹo phân biệt nhanh make, do, take, have, get
        </summary>
        <ul className="danh-sach pb-3 pt-1">
          {CORE_VERBS.map((v) => (
            <li key={v} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-2.5">
              <strong lang="en" className="text-lg">
                {v}
              </strong>
              <span>{CORE_VERB_GUIDE[v]}</span>
            </li>
          ))}
        </ul>
      </details>

      <Paper
        title={
          <span className="tabular-nums">
            Câu {at + 1} / {queue.length}
          </span>
        }
        note={`${COLLOCATION_TOPIC_NAME[current.topic]} · Trình độ ${current.level} · Đúng ${right} câu`}
      >
        <p className="mt-5 text-xl leading-relaxed sm:text-2xl">
          <Sentence text={current.sentence} fill={result?.answerVerb} />
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5" role="group" aria-label="Chọn động từ đi kèm">
          {CORE_VERBS.map((verb, i) => {
            const isPicked = picked === verb;
            const isAnswer = result?.answerVerb === verb;
            const ket = result ? (isAnswer || (isPicked && result.correct) ? "dung" : isPicked ? "sai" : undefined) : undefined;
            return (
              <button
                key={verb}
                type="button"
                data-chu={String(i + 1)}
                data-khoa={result ? "" : undefined}
                data-ket={ket}
                disabled={sending || Boolean(result)}
                onClick={() => void choose(verb)}
                className={`phim-chon text-lg font-bold ${result && !ket ? "opacity-60" : ""}`}
              >
                <span lang="en">{verb}</span>
              </button>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="mt-4 font-semibold text-sai">
            {error}
          </p>
        )}

        {result && (
          <div className="mt-6 space-y-4 border-t border-ke pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 font-bold ${result.correct ? "text-dung" : "text-sai"}`}
              >
                <Icon name={result.correct ? "check" : "cross"} />
                {!result.correct
                  ? `Chưa đúng, cụm này đi với “${result.answerVerb}”`
                  : picked === result.answerVerb
                    ? "Đúng rồi!"
                    : `“${picked}” cũng đúng. Cách nói hay gặp hơn:`}
              </span>
              <SoundButton sound={result.sound} label={`Nghe cụm ${result.phrase}`} />
              <span lang="en" className="font-to text-lg font-bold">
                {result.phrase}
              </span>
              <span className="text-chu-phu">({result.meaningVi})</span>
            </div>

            <p className="text-chu-phu">{result.translation}</p>
            <p>{result.tipVi}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button type="button" className="nut nut-chinh" onClick={next}>
                {at + 1 < queue.length ? "Câu tiếp theo" : "Xem kết quả lượt này"}
                <Icon name="next" className="size-4" />
              </button>
              <button
                type="button"
                className="nut nut-vien"
                disabled={result.saved}
                onClick={() => void saveCurrentPhrase()}
              >
                <Icon name={result.saved ? "check" : "save"} className="size-4" />
                {result.saved ? "Đã lưu để ôn" : "Lưu cụm này để ôn"}
              </button>
            </div>
            {savedNotice && (
              <p role="status" className="text-sm font-semibold text-dung">
                {savedNotice}
              </p>
            )}
          </div>
        )}
      </Paper>
    </div>
  );
}

/* ============================================================================
 * TAB 3: 80 HỌ TỪ (Danh từ · Động từ · Tính từ · Trạng từ)
 * ========================================================================== */

type SavedFamilyState = { level: CollocationLevel | "tat-ca"; selectedId?: string };

function WordFamilyExplorer({
  userId,
  families,
  dueWords,
  onDueChange,
}: {
  userId: string;
  families: ClientWordFamily[];
  dueWords: number;
  onDueChange: (n: number) => void;
}) {
  const storeKey = `capyup:cum-tu-fam:${userId}`;
  const [level, setLevel] = useState<CollocationLevel | "tat-ca">("tat-ca");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(families[0]?.id ?? "");
  const [savedWords, setSavedWords] = useState<Set<string>>(() => {
    const out = new Set<string>();
    for (const fam of families) {
      for (const pos of WORD_FORM_POS) {
        if (fam.forms[pos].saved) out.add(fam.forms[pos].word.toLowerCase());
      }
    }
    return out;
  });
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const prev = readStorage<SavedFamilyState>(storeKey);
    if (prev) {
      if (prev.level === "tat-ca" || COLLOCATION_LEVELS.includes(prev.level)) setLevel(prev.level);
      if (prev.selectedId && families.some((f) => f.id === prev.selectedId)) setSelectedId(prev.selectedId);
    }
    setHydrated(true);
  }, [storeKey, families]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(storeKey, { level, selectedId } satisfies SavedFamilyState);
  }, [hydrated, storeKey, level, selectedId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return families.filter((fam) => {
      if (level !== "tat-ca" && fam.level !== level) return false;
      if (!q) return true;
      if (fam.root.toLowerCase().includes(q)) return true;
      return WORD_FORM_POS.some(
        (pos) =>
          fam.forms[pos].word.toLowerCase().includes(q) ||
          fam.forms[pos].meaningVi.toLowerCase().includes(q),
      );
    });
  }, [families, level, query]);

  const active = filtered.find((f) => f.id === selectedId) ?? filtered[0];

  async function saveForm(familyId: string, pos?: WordFormPos) {
    setSaving(true);
    setNotice(null);
    try {
      const r = await fetch("/api/cum-tu/luu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "ho-tu", familyId, ...(pos ? { pos } : {}) }),
      });
      const data = await r.json();
      if (!r.ok) {
        setNotice(data.error ?? "Chưa lưu được.");
        return;
      }
      chime("khop");
      const added: string[] = data.words ?? [];
      setSavedWords((prev) => new Set([...prev, ...added.map((w) => w.toLowerCase())]));
      onDueChange(data.dueWords);
      setNotice(
        added.length === 1
          ? `Đã đưa “${added[0]}” vào lịch ôn hôm nay.`
          : `Đã đưa đủ ${added.length} dạng của họ từ vào lịch ôn hôm nay.`,
      );
    } catch {
      setNotice("Không nối được máy chủ. Bạn thử lại nhé.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <Paper title="80 họ từ thông dụng" note="Mỗi họ có đủ bốn dạng đã đối chiếu từ điển kèm phiên âm, giọng đọc và câu ví dụ.">
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc họ từ theo trình độ">
            <button
              type="button"
              className="chip"
              aria-pressed={level === "tat-ca"}
              onClick={() => setLevel("tat-ca")}
            >
              Tất cả ({families.length})
            </button>
            {COLLOCATION_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                className="chip"
                aria-pressed={level === lv}
                onClick={() => setLevel(lv)}
              >
                {lv} ({families.filter((f) => f.level === lv).length})
              </button>
            ))}
          </div>

          <label className="relative block w-full sm:w-64">
            <span className="sr-only">Tìm họ từ</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm từ, ví dụ: success…"
              className="min-h-11 w-full rounded-o border-2 border-vien bg-nen px-3.5 py-2 text-base"
            />
          </label>
        </div>
      </Paper>

      {!active ? (
        <Empty title="Không thấy họ từ nào khớp">
          Thử xóa chữ tìm kiếm hoặc chọn trình độ “Tất cả” để xem đủ 80 họ từ.
        </Empty>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:items-start">
          <section aria-label="Danh sách họ từ" className="giay to-giay">
            <p className="mb-3 text-sm font-semibold text-chu-phu tabular-nums">
              Hiện {filtered.length} / {families.length} họ từ
            </p>
            <ul className="flex flex-wrap gap-2 lg:max-h-[36rem] lg:flex-col lg:flex-nowrap lg:overflow-y-auto lg:pr-1">
              {filtered.map((fam) => {
                const isSelected = fam.id === active.id;
                return (
                  <li key={fam.id}>
                    <button
                      type="button"
                      aria-current={isSelected ? "true" : undefined}
                      onClick={() => {
                        setSelectedId(fam.id);
                        setNotice(null);
                      }}
                      className="chip w-full justify-between text-left"
                    >
                      <span lang="en" className="truncate font-bold">
                        {fam.root}
                      </span>
                      <span className="text-xs opacity-80">{fam.level}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <Paper
            title={
              <span>
                Họ từ <span lang="en">{active.root}</span>
              </span>
            }
            note={`Trình độ ${active.level} · So sánh đuôi từ và vị trí trong câu của bốn từ loại`}
            action={
              <button
                type="button"
                className="nut nut-vien"
                disabled={
                  saving || WORD_FORM_POS.every((p) => savedWords.has(active.forms[p].word.toLowerCase()))
                }
                onClick={() => void saveForm(active.id)}
              >
                <Icon name="save" className="size-4" />
                Lưu cả 4 dạng
              </button>
            }
          >
            {notice && (
              <p role="status" className="mt-3 font-semibold text-dung">
                {notice}
              </p>
            )}

            <ul className="danh-sach mt-4">
              {WORD_FORM_POS.map((pos) => {
                const f = active.forms[pos];
                const isSaved = savedWords.has(f.word.toLowerCase());
                return (
                  <li key={pos} className="space-y-2 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-nen px-3 py-1 text-sm font-semibold text-chu-phu">
                          {WORD_FORM_NAME[pos]}
                        </span>
                        <SoundButton sound={f.sound} label={`Nghe từ ${f.word}`} />
                        <strong lang="en" className="font-to text-xl">
                          {f.word}
                        </strong>
                        {f.ipa && (
                          <span lang="en" className="text-sm text-chu-phu">
                            {f.ipa}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="nut nut-vien px-3! text-sm"
                        disabled={saving || isSaved}
                        onClick={() => void saveForm(active.id, pos)}
                      >
                        <Icon name={isSaved ? "check" : "save"} className="size-4" />
                        {isSaved ? "Đã lưu" : "Lưu để ôn"}
                      </button>
                    </div>

                    <p className="font-semibold text-cam-chu">{f.meaningVi}</p>

                    <div className="flex items-start gap-2.5">
                      <SoundButton sound={f.exampleSound} label={`Nghe ví dụ của ${f.word}`} />
                      <div className="min-w-0">
                        <p className="text-lg leading-relaxed">
                          <HighlightStar text={f.example} />
                        </p>
                        <p className="text-chu-phu">{f.translation}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ke pt-4">
              <Link href="/cum-tu?tab=dang-tu" className="nut nut-chinh">
                Làm bài điền dạng từ TOEIC
                <Icon name="next" className="size-4" />
              </Link>
              {dueWords > 0 && (
                <Link href="/on-tu" className="noi inline-flex min-h-11 items-center text-sm font-semibold">
                  Ôn từ ({dueWords} thẻ đến hẹn)
                </Link>
              )}
            </div>
          </Paper>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * TAB 4: BÀI ĐIỀN ĐÚNG DẠNG TỪ KIỂU TOEIC PART 5 (chấm trên máy chủ)
 * ========================================================================== */

function WordFormQuizRunner({
  userId,
  items,
  initialQueue,
  onDueChange,
}: {
  userId: string;
  items: ClientWordFormQuizItem[];
  initialQueue: string[];
  onDueChange: (n: number) => void;
}) {
  const storeKey = `capyup:cum-tu-f:${userId}`;
  const byId = useMemo(() => new Map(items.map((i) => [i.qid, i])), [items]);

  const [queue, setQueue] = useState<string[]>(initialQueue);
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<WordFormGradeResult | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const prev = readStorage<QuizProgress>(storeKey);
    if (prev && Array.isArray(prev.queue) && prev.queue.length > 0 && prev.at < prev.queue.length) {
      const valid = prev.queue.filter((id) => byId.has(id));
      if (valid.length > 0 && prev.at < valid.length) {
        setQueue(valid);
        setAt(prev.at);
        setRight(Math.max(0, prev.right ?? 0));
        setMissed((prev.missed ?? []).filter((id) => byId.has(id)));
      }
    }
    setHydrated(true);
  }, [storeKey, byId]);

  useEffect(() => {
    if (!hydrated) return;
    const nextAt = result ? at + 1 : at;
    writeStorage(storeKey, { queue, at: nextAt, right, missed } satisfies QuizProgress);
  }, [hydrated, storeKey, queue, at, right, missed, result]);

  const current = queue[at] ? byId.get(queue[at]) : undefined;

  const choose = useCallback(
    async (choiceIndex: number) => {
      if (!current || sending || result) return;
      setSending(true);
      setError(null);
      setPicked(choiceIndex);
      setSavedNotice(null);
      try {
        const r = await fetch("/api/cum-tu/cham", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind: "dang-tu", qid: current.qid, choiceIndex }),
        });
        const data = await r.json();
        if (!r.ok) {
          setError(data.error ?? "Chưa chấm được câu này.");
          setPicked(null);
          return;
        }
        const graded = data as WordFormGradeResult;
        setResult(graded);
        chime(graded.correct ? "dung" : "sai");
        if (graded.correct) setRight((n) => n + 1);
        else setMissed((m) => (m.includes(current.qid) ? m : [...m, current.qid]));
      } catch {
        setError("Không nối được máy chủ. Bạn thử lại nhé.");
        setPicked(null);
      } finally {
        setSending(false);
      }
    },
    [current, sending, result],
  );

  const next = useCallback(() => {
    setPicked(null);
    setResult(null);
    setError(null);
    setSavedNotice(null);
    setAt((n) => n + 1);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (!current) return;
      if (!result && e.key >= "1" && e.key <= "4") {
        void choose(Number(e.key) - 1);
      } else if (result && e.key === "Enter") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, result, choose, next]);

  function startRound(ids: string[]) {
    setQueue(ids);
    setAt(0);
    setRight(0);
    setMissed([]);
    setPicked(null);
    setResult(null);
    setError(null);
    setSavedNotice(null);
  }

  async function saveAnswerWord() {
    if (!result) return;
    const r = await fetch("/api/cum-tu/luu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "ho-tu", familyId: result.familyId, pos: result.targetPos }),
    });
    const data = await r.json();
    if (r.ok) {
      chime("khop");
      setResult({ ...result, saved: true });
      onDueChange(data.dueWords);
      setSavedNotice(`Đã đưa “${result.answerWord}” vào lịch ôn hôm nay.`);
    }
  }

  if (!current) {
    return (
      <Board
        art={right * 2 >= queue.length ? "c-mung" : "c-nghi"}
        title={`Xong lượt điền dạng từ: đúng ${right} trên ${queue.length} câu`}
        dots={[right, queue.length]}
        actions={
          <>
            {missed.length > 0 && (
              <button type="button" className="nut nut-phan nut-to" onClick={() => startRound(shuffleIds(missed))}>
                Làm lại {missed.length} câu chưa đúng
              </button>
            )}
            <button
              type="button"
              className={missed.length > 0 ? "nut nut-vien" : "nut nut-phan nut-to"}
              onClick={() => startRound(shuffleIds(items.map((i) => i.qid)).slice(0, 10))}
            >
              Lượt 10 câu mới
            </button>
          </>
        }
      >
        Khi gặp câu dạng từ trong TOEIC Part 5, nhìn chữ đứng ngay trước và ngay sau chỗ trống trước khi dịch cả câu.
      </Board>
    );
  }

  return (
    <Paper
      title={
        <span className="tabular-nums">
          Câu {at + 1} / {queue.length} · Điền dạng từ (TOEIC Part 5)
        </span>
      }
      note={`Trình độ ${current.level} · Đúng ${right} câu`}
    >
      <p className="mt-5 text-xl leading-relaxed sm:text-2xl">
        <Sentence text={current.sentence} fill={result?.answerWord} />
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2" role="group" aria-label="Chọn dạng từ đúng">
        {current.options.map((opt, idx) => {
          const isPicked = picked === idx;
          const isAnswer = result?.correctIndex === idx;
          const ket = result ? (isAnswer ? "dung" : isPicked ? "sai" : undefined) : undefined;
          return (
            <button
              key={opt}
              type="button"
              data-chu={LETTERS[idx]}
              data-khoa={result ? "" : undefined}
              data-ket={ket}
              disabled={sending || Boolean(result)}
              onClick={() => void choose(idx)}
              className={`phim-chon text-lg ${result && !ket ? "opacity-60" : ""}`}
            >
              <span lang="en" className="font-semibold">
                {opt}
              </span>
            </button>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="mt-4 font-semibold text-sai">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-6 space-y-4 border-t border-ke pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 font-bold ${result.correct ? "text-dung" : "text-sai"}`}
            >
              <Icon name={result.correct ? "check" : "cross"} />
              {result.correct
                ? `Đúng rồi! (${WORD_FORM_NAME[result.targetPos]})`
                : `Đáp án là “${result.answerWord}” (${WORD_FORM_NAME[result.targetPos]})`}
            </span>
            <SoundButton sound={result.sound} label={`Nghe từ ${result.answerWord}`} />
            <span className="text-chu-phu">{result.meaningVi}</span>
          </div>

          <p className="text-chu-phu">{result.translation}</p>
          <p>{result.explainVi}</p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button type="button" className="nut nut-chinh" onClick={next}>
              {at + 1 < queue.length ? "Câu tiếp theo" : "Xem kết quả lượt này"}
              <Icon name="next" className="size-4" />
            </button>
            <button
              type="button"
              className="nut nut-vien"
              disabled={result.saved}
              onClick={() => void saveAnswerWord()}
            >
              <Icon name={result.saved ? "check" : "save"} className="size-4" />
              {result.saved ? "Đã lưu để ôn" : "Lưu từ này để ôn"}
            </button>
          </div>
          {savedNotice && (
            <p role="status" className="text-sm font-semibold text-dung">
              {savedNotice}
            </p>
          )}
        </div>
      )}
    </Paper>
  );
}
