"use client";

import { useEffect, useRef, useState } from "react";
import {
  LINKING_GROUP_GUIDE,
  LINKING_GROUP_LABELS,
  SENTENCE_GROUP_LABELS,
  WORD_STRESS_RULES,
  type Intonation,
  type LinkingGroupId,
  type SentenceStressGroup,
  type StressRuleId,
} from "@content/phat-am-nhom.ts";
import { playSound } from "@/components/player/audio.tsx";
import { Art } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import type {
  ClientLinkingQuiz,
  ClientLinkingStudy,
  ClientSentenceStress,
  ClientWordStress,
  LinkingGradeResult,
  SentenceStressGradeResult,
  WordStressGradeResult,
} from "@/lib/phat-am.ts";
import type { Sound } from "@/lib/study.ts";
import { chime } from "@/lib/tieng.ts";

const LINKING_GROUPS: ("tat-ca" | LinkingGroupId)[] = ["tat-ca", "noi-phu-nguyen", "nuot-am", "dong-hoa", "rut-gon"];
const SENTENCE_GROUPS: ("tat-ca" | SentenceStressGroup)[] = ["tat-ca", "len-giong", "hoi-thong-tin", "tuong-phan"];

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Tô nổi bật chỗ nối (‿) và âm nuốt/lướt trong ngoặc (...) bằng JSX an toàn. */
function MarkedPhrase({ text, className = "" }: { text: string; className?: string }) {
  const pieces = text.split(/(‿|\([^)]+\))/g);
  return (
    <span lang="en" className={className}>
      {pieces.map((part, i) => {
        if (part === "‿") {
          return (
            <span key={i} className="mx-0.5 inline-block rounded bg-cam-nhat px-1 font-sans font-bold text-cam-chu" aria-label="nối sang">
              ‿
            </span>
          );
        }
        if (/^\([^)]+\)$/.test(part)) {
          return (
            <span key={i} className="mx-0.5 inline-block rounded bg-bang-nhat px-1 text-bang line-through decoration-2">
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

async function postGrade<T>(payload: unknown): Promise<{ data?: T; error?: string }> {
  try {
    const res = await fetch("/api/phat-am/cham", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => null)) as (T & { error?: string }) | null;
    if (!res.ok || !json) {
      return { error: json?.error ?? "Không gửi được bài chấm. Bạn thử lại nhé." };
    }
    return { data: json };
  } catch {
    return { error: "Mất kết nối khi chấm bài. Kiểm tra mạng rồi bấm Thử lại." };
  }
}

/* ==========================================================================
 * TAB 3: NỐI ÂM, NUỐT ÂM (Xem mẫu chậm/tự nhiên + Nghe và chép lại)
 * ========================================================================== */

type LinkingQueueEntry = { item: ClientLinkingQuiz; retried?: boolean };

export function LinkingTab({
  study,
  quiz,
  speed,
}: {
  study: ClientLinkingStudy[];
  quiz: ClientLinkingQuiz[];
  speed: number;
}) {
  const [mode, setMode] = useState<"mau" | "chep">("mau");
  const [group, setGroup] = useState<"tat-ca" | LinkingGroupId>("tat-ca");
  const [selectedId, setSelectedId] = useState<string>(study[0]?.id ?? "");
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Trạng thái Nghe và chép lại
  const [quizGroup, setQuizGroup] = useState<"tat-ca" | LinkingGroupId>("tat-ca");
  const [queue, setQueue] = useState<LinkingQueueEntry[]>(() => quiz.slice(0, 10).map((item) => ({ item })));
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<LinkingGradeResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firstTryRight, setFirstTryRight] = useState(0);

  const stopRef = useRef<(() => void) | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const detailRef = useRef<HTMLElement>(null);

  const stopAll = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    stopRef.current?.();
    stopRef.current = null;
    setPlayingKey(null);
  };

  useEffect(() => () => stopAll(), []);

  const play = (s: Sound, key: string, rate = speed) => {
    stopAll();
    setPlayingKey(key);
    stopRef.current = playSound(s, rate, () => {
      setPlayingKey((cur) => (cur === key ? null : cur));
      stopRef.current = null;
    });
  };

  const playCompare = (item: ClientLinkingStudy) => {
    stopAll();
    setPlayingKey(`slow-${item.id}`);
    stopRef.current = playSound(item.slowSound, 1, () => {
      timerRef.current = setTimeout(() => {
        setPlayingKey(`nat-${item.id}`);
        stopRef.current = playSound(item.naturalSound, speed, () => {
          setPlayingKey(null);
          stopRef.current = null;
        });
      }, 450);
    });
  };

  const filteredStudy = group === "tat-ca" ? study : study.filter((s) => s.group === group);
  const selected = filteredStudy.find((s) => s.id === selectedId) ?? filteredStudy[0] ?? study[0];

  const startDictation = (nextGroup: "tat-ca" | LinkingGroupId, randomize: boolean) => {
    stopAll();
    setQuizGroup(nextGroup);
    const pool = nextGroup === "tat-ca" ? quiz : quiz.filter((q) => q.group === nextGroup);
    const chosen = randomize ? shuffle(pool) : pool;
    setQueue((nextGroup === "tat-ca" ? chosen.slice(0, 10) : chosen).map((item) => ({ item })));
    setAt(0);
    setAnswer("");
    setResult(null);
    setError(null);
    setFirstTryRight(0);
  };

  const current = queue[at];
  const initialCount = queue.filter((e) => !e.retried).length;

  const submitDictation = async (textToSend: string) => {
    if (!current || busy || result) return;
    setBusy(true);
    setError(null);
    const { data, error: err } = await postGrade<LinkingGradeResult>({
      kind: "noi-am",
      id: current.item.id,
      text: textToSend,
    });
    setBusy(false);
    if (err || !data) {
      setError(err ?? "Không chấm được câu này.");
      return;
    }
    setResult(data);
    chime(data.ok ? "dung" : "sai");
    if (data.ok) {
      if (!current.retried) setFirstTryRight((n) => n + 1);
    } else {
      setQueue((prev) => [...prev, { item: current.item, retried: true }]);
    }
  };

  const nextDictation = () => {
    stopAll();
    setAnswer("");
    setResult(null);
    setError(null);
    setAt((n) => n + 1);
  };

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Cách luyện nối âm">
        <button
          type="button"
          aria-pressed={mode === "mau"}
          onClick={() => { stopAll(); setMode("mau"); }}
          className="chip"
        >
          Xem mẫu ({study.length} cụm)
        </button>
        <button
          type="button"
          aria-pressed={mode === "chep"}
          onClick={() => { stopAll(); setMode("chep"); }}
          className="chip"
        >
          Nghe và chép lại
        </button>
      </div>

      {mode === "mau" ? (
        <div className="mt-5">
          <div className="sm:hidden">
            <label htmlFor="loc-nhom-noi-am" className="block text-sm font-semibold text-chu">Nhóm nối âm</label>
            <select
              id="loc-nhom-noi-am"
              value={group}
              onChange={(e) => {
                const g = e.target.value as "tat-ca" | LinkingGroupId;
                setGroup(g);
                const first = (g === "tat-ca" ? study : study.filter((s) => s.group === g))[0];
                if (first) setSelectedId(first.id);
              }}
              className="mt-1.5"
            >
              {LINKING_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g === "tat-ca"
                    ? `Tất cả (${study.length})`
                    : `${LINKING_GROUP_LABELS[g]} (${study.filter((s) => s.group === g).length})`}
                </option>
              ))}
            </select>
          </div>
          <div className="hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Nhóm nối âm">
            {LINKING_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => {
                  setGroup(g);
                  const first = (g === "tat-ca" ? study : study.filter((s) => s.group === g))[0];
                  if (first) setSelectedId(first.id);
                }}
                className="chip"
              >
                {g === "tat-ca"
                  ? `Tất cả (${study.length})`
                  : `${LINKING_GROUP_LABELS[g]} (${study.filter((s) => s.group === g).length})`}
              </button>
            ))}
          </div>

          {group !== "tat-ca" && (
            <p className="mt-3 max-w-2xl text-chu-phu">{LINKING_GROUP_GUIDE[group]}</p>
          )}

          {selected && (
            <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
              {/* Chi tiết cụm đang chọn */}
              <section
                ref={detailRef}
                aria-live="polite"
                className="order-first giay scroll-mt-28 p-5 sm:p-6 lg:order-2 lg:sticky lg:top-24"
              >
                <p className="text-sm font-semibold text-cam-chu">{LINKING_GROUP_LABELS[selected.group]}</p>
                <h2 lang="en" className="mt-1 text-3xl font-bold">{selected.phrase}</h2>
                <p className="mt-1 text-chu-phu">{selected.meaningVi}</p>

                <div className="hop mt-4 p-4">
                  <p className="text-sm font-semibold text-chu-phu">Chỗ nối / nuốt âm</p>
                  <p className="mt-1.5 text-2xl font-bold leading-snug">
                    <MarkedPhrase text={selected.marked} />
                  </p>
                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                    <div>
                      <span className="block text-chu-phu">Đọc tách từng từ</span>
                      <span lang="en" className="font-semibold text-chu">{selected.ipaSlow}</span>
                    </div>
                    <div>
                      <span className="block text-chu-phu">Đọc liền tự nhiên</span>
                      <span lang="en" className="font-semibold text-cam-chu">{selected.ipaNatural}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => playCompare(selected)}
                    className="nut nut-chinh w-full sm:w-auto"
                  >
                    <Icon name={playingKey === `slow-${selected.id}` || playingKey === `nat-${selected.id}` ? "stop" : "play"} />
                    Nghe chậm rồi tự nhiên
                  </button>
                  <button
                    type="button"
                    onClick={() => play(selected.slowSound, `slow-${selected.id}`, 1)}
                    className="nut nut-vien flex-1 sm:flex-none"
                  >
                    <Icon name={playingKey === `slow-${selected.id}` ? "stop" : "play"} />
                    Bản chậm
                  </button>
                  <button
                    type="button"
                    onClick={() => play(selected.naturalSound, `nat-${selected.id}`, speed)}
                    className="nut nut-vien flex-1 sm:flex-none"
                  >
                    <Icon name={playingKey === `nat-${selected.id}` ? "stop" : "play"} />
                    Bản tự nhiên
                  </button>
                </div>

                <div className="mt-5 border-t border-ke pt-4">
                  <h3 className="text-base font-bold text-chu">Cách nghe và đọc</h3>
                  <p className="mt-1 text-chu-phu">{selected.tipVi}</p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      startDictation(selected.group, false);
                      setMode("chep");
                    }}
                    className="noi inline-flex min-h-11 items-center gap-1.5"
                  >
                    <Icon name="next" />
                    Chuyển sang nghe chép nhóm này
                  </button>
                </div>
              </section>

              {/* Danh sách cụm nối âm */}
              <ul className="order-2 danh-sach giay overflow-hidden px-4 sm:px-5 lg:order-1">
                {filteredStudy.map((item) => {
                  const active = item.id === selected.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedId(item.id);
                          playCompare(item);
                          const rect = detailRef.current?.getBoundingClientRect();
                          if (rect && (rect.top < 0 || rect.top > window.innerHeight * 0.7)) {
                            detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                          }
                        }}
                        className={`flex min-h-14 w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3.5 text-left transition-colors ${active ? "text-cam-chu" : "hover:text-cam-chu"}`}
                      >
                        <span className="min-w-0">
                          <span lang="en" className="block text-lg font-bold">{item.phrase}</span>
                          <span className="block text-sm text-chu-phu">{item.meaningVi}</span>
                        </span>
                        <span className="text-sm font-semibold">
                          <MarkedPhrase text={item.marked} />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-5">
          <div className="sm:hidden">
            <label htmlFor="loc-nhom-chep" className="block text-sm font-semibold text-chu">Nhóm nghe chép</label>
            <select
              id="loc-nhom-chep"
              value={quizGroup}
              onChange={(e) => startDictation(e.target.value as "tat-ca" | LinkingGroupId, true)}
              className="mt-1.5"
            >
              {LINKING_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g === "tat-ca" ? "Trộn 10 câu" : LINKING_GROUP_LABELS[g]}
                </option>
              ))}
            </select>
          </div>
          <div className="hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Chọn nhóm nghe chép">
            {LINKING_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={quizGroup === g}
                onClick={() => startDictation(g, true)}
                className="chip"
              >
                {g === "tat-ca" ? "Trộn 10 câu" : LINKING_GROUP_LABELS[g]}
              </button>
            ))}
          </div>

          {!current ? (
            <section className="giay hien mt-6 flex max-w-4xl flex-col items-center gap-x-8 gap-y-3 p-6 sm:flex-row sm:p-8">
              <Art name="c-mung" className="h-44 w-auto" />
              <div>
                <h2 className="text-2xl">
                  {firstTryRight === initialCount
                    ? `Chép đúng ngay cả ${initialCount} câu nối âm`
                    : `Xong lượt chép: đúng ngay ${firstTryRight} trên ${initialCount} câu`}
                </h2>
                <p className="mt-2 text-chu-phu">
                  Nghe quen nhịp nối âm ở câu ngắn sẽ giúp bạn bắt kịp hội thoại tốc độ thật nhanh hơn.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" className="nut nut-chinh" onClick={() => startDictation(quizGroup, true)}>
                    Luyện lượt mới
                  </button>
                  <button type="button" className="nut nut-vien" onClick={() => setMode("mau")}>
                    Xem lại các cụm mẫu
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <div className="mt-6 flex items-end gap-10">
              <section key={at} className="giay cau-vao w-full max-w-3xl p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-chu-phu">
                  <span className="font-semibold text-chu">
                    {current.retried
                      ? `Chép lại câu vừa nhầm (${at - initialCount + 1}/${queue.length - initialCount})`
                      : `Câu ${at + 1} / ${initialCount}`}
                  </span>
                  <span className="tabular-nums">Đúng ngay lần đầu: {firstTryRight}/{initialCount}</span>
                </div>

                <p className="mt-3 text-chu-phu">
                  Ngữ cảnh: <strong className="font-semibold text-chu">{current.item.contextVi}</strong> · {current.item.wordCount} từ
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => play(current.item.sound, `dict-${current.item.id}`, speed)}
                    className="nut nut-chinh w-full sm:w-auto"
                  >
                    <Icon name={playingKey === `dict-${current.item.id}` ? "stop" : "play"} />
                    {playingKey === `dict-${current.item.id}` ? "Đang phát…" : "Nghe câu tự nhiên"}
                  </button>
                  <button
                    type="button"
                    onClick={() => play(current.item.sound, `dict-slow-${current.item.id}`, 0.75)}
                    className="nut nut-vien w-full sm:w-auto"
                  >
                    <Icon name={playingKey === `dict-slow-${current.item.id}` ? "stop" : "play"} />
                    Nghe chậm (0,75×)
                  </button>
                </div>

                <form
                  className="mt-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void submitDictation(answer);
                  }}
                >
                  <label htmlFor="o-chep-noi-am" className="block text-sm font-semibold text-chu">
                    Chép lại câu tiếng Anh bạn nghe được
                  </label>
                  <input
                    id="o-chep-noi-am"
                    type="text"
                    lang="en"
                    autoComplete="off"
                    spellCheck={false}
                    disabled={!!result || busy}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Gõ câu bạn nghe được…"
                    className="mt-2"
                  />

                  {error && (
                    <p role="alert" className="mt-3 font-semibold text-sai">
                      {error}{" "}
                      <button type="button" className="underline underline-offset-4" onClick={() => void submitDictation(answer)}>
                        Thử lại
                      </button>
                    </p>
                  )}

                  {!result && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button type="submit" disabled={busy || !answer.trim()} className="nut nut-chinh">
                        {busy ? "Đang chấm…" : "Kiểm tra"}
                      </button>
                      <button type="button" disabled={busy} onClick={() => void submitDictation("")} className="nut nut-vien">
                        Chưa nghe ra, xem đáp án
                      </button>
                    </div>
                  )}
                </form>

                {result && (
                  <div className="hien mt-5 space-y-4 border-t border-ke pt-4" aria-live="polite">
                    <p className={`flex items-center gap-2 font-semibold ${result.ok ? "text-dung" : "text-sai"}`}>
                      <Icon name={result.ok ? "check" : "cross"} className="size-5" />
                      {result.ok
                        ? "Chính xác cả câu."
                        : `Đúng ${result.right}/${result.total} từ. Xem chỗ nối âm bên dưới rồi nghe lại nhé.`}
                    </p>

                    <div className="hop space-y-2 p-4">
                      <p className="text-sm font-semibold text-chu-phu">Đối chiếu từng từ</p>
                      <p lang="en" className="flex flex-wrap gap-x-2 gap-y-1 text-lg leading-relaxed">
                        {result.parts.map((p, idx) =>
                          p.kind === "ok" ? (
                            <span key={idx} className="font-semibold text-dung">{p.text}</span>
                          ) : p.kind === "wrong" ? (
                            <span key={idx} className="inline-flex items-baseline gap-1">
                              <span className="text-sai line-through">{p.said}</span>
                              <span className="rounded bg-dung-nhat px-1.5 font-semibold text-dung">{p.text}</span>
                            </span>
                          ) : p.kind === "missing" ? (
                            <span key={idx} className="cho-trong font-semibold text-cam-chu">{p.text}</span>
                          ) : (
                            <span key={idx} className="text-sai line-through">{p.said}</span>
                          ),
                        )}
                      </p>
                      <p className="pt-1 text-sm font-semibold text-chu-phu">Chỗ nối âm trong câu</p>
                      <p className="text-lg font-bold">
                        <MarkedPhrase text={result.dictationMarked} />
                      </p>
                      <p className="text-sm text-chu-phu">{result.dictationVi}</p>
                    </div>

                    <p className="text-chu-phu">
                      <strong className="font-semibold text-chu">Mẹo ({result.phrase}):</strong> {result.tipVi}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => play(current.item.sound, `replay-${current.item.id}`, speed)}
                        className="nut nut-vien"
                      >
                        <Icon name="replay" />
                        Nghe lại câu này
                      </button>
                      <button type="button" onClick={nextDictation} className="nut nut-chinh ml-auto">
                        {at + 1 < queue.length ? "Câu tiếp theo" : "Xem tổng kết"}
                      </button>
                    </div>
                  </div>
                )}
              </section>
              <div
                key={`${at}-${result?.ok ?? "wait"}`}
                className={`hidden shrink-0 lg:block ${!result ? "ngoi-vao" : result.ok ? "gat-dau" : "nghieng-dau"}`}
                aria-hidden
              >
                <Art name={!result ? "c-nghe" : result.ok ? "c-dung" : "c-thu-lai"} className="h-64 w-auto" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
 * TAB 4: TRỌNG ÂM TỪ (6 quy tắc ngắn + 60 từ nghe và bấm vào âm tiết nhấn)
 * ========================================================================== */

type StressQueueEntry = { item: ClientWordStress; retried?: boolean };

export function WordStressTab({ items, speed }: { items: ClientWordStress[]; speed: number }) {
  const [ruleFilter, setRuleFilter] = useState<"tat-ca" | StressRuleId>("tat-ca");
  const [queue, setQueue] = useState<StressQueueEntry[]>(() => items.slice(0, 12).map((item) => ({ item })));
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<WordStressGradeResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firstTryRight, setFirstTryRight] = useState(0);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [showRules, setShowRules] = useState(false);

  const stopRef = useRef<(() => void) | null>(null);
  const stopAll = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlayingKey(null);
  };
  useEffect(() => () => stopAll(), []);

  const playWord = (item: ClientWordStress, rate = speed) => {
    stopAll();
    const key = `${item.id}-${rate}`;
    setPlayingKey(key);
    stopRef.current = playSound(item.sound, rate, () => {
      setPlayingKey((cur) => (cur === key ? null : cur));
      stopRef.current = null;
    });
  };

  const startGroup = (filter: "tat-ca" | StressRuleId) => {
    stopAll();
    setRuleFilter(filter);
    const pool = filter === "tat-ca" ? items : items.filter((w) => w.ruleId === filter);
    const chosen = filter === "tat-ca" ? shuffle(pool).slice(0, 12) : shuffle(pool);
    setQueue(chosen.map((item) => ({ item })));
    setAt(0);
    setPicked(null);
    setResult(null);
    setError(null);
    setFirstTryRight(0);
  };

  const current = queue[at];
  const initialCount = queue.filter((e) => !e.retried).length;

  const chooseSyllable = async (idx: number) => {
    if (!current || busy || result) return;
    setBusy(true);
    setError(null);
    setPicked(idx);
    const { data, error: err } = await postGrade<WordStressGradeResult>({
      kind: "trong-am-tu",
      id: current.item.id,
      choice: idx,
    });
    setBusy(false);
    if (err || !data) {
      setPicked(null);
      setError(err ?? "Không chấm được từ này.");
      return;
    }
    setResult(data);
    chime(data.ok ? "dung" : "sai");
    if (data.ok) {
      if (!current.retried) setFirstTryRight((n) => n + 1);
    } else {
      setQueue((prev) => [...prev, { item: current.item, retried: true }]);
    }
  };

  const handleNext = () => {
    stopAll();
    setPicked(null);
    setResult(null);
    setError(null);
    setAt((n) => n + 1);
  };

  const ruleInfo = result ? WORD_STRESS_RULES.find((r) => r.id === result.ruleId) : null;

  return (
    <div className="mt-6">
      {/* 6 quy tắc ngắn hay dùng */}
      <div className="giay p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl">6 quy tắc trọng âm hay dùng</h2>
            <p className="text-sm text-chu-phu">Mở nhanh khi cần nhớ lại quy tắc, rồi chọn nhóm từ để luyện nghe.</p>
          </div>
          <button
            type="button"
            aria-expanded={showRules}
            onClick={() => setShowRules((v) => !v)}
            className="nut nut-vien min-h-11 px-4 text-sm"
          >
            {showRules ? "Thu gọn quy tắc" : "Xem 6 quy tắc"}
          </button>
        </div>

        {showRules && (
          <ul className="danh-sach mt-4 grid gap-x-6 lg:grid-cols-2">
            {WORD_STRESS_RULES.map((rule, idx) => (
              <li key={rule.id} className="py-3.5 first:border-t-0 lg:nth-2:border-t-0">
                <p className="font-bold text-chu">
                  <span className="mr-2 inline-grid size-6 place-items-center rounded-full bg-cam-nhat text-xs font-extrabold text-cam-chu tabular-nums">
                    {idx + 1}
                  </span>
                  {rule.title}
                </p>
                <p className="mt-1 text-sm text-chu">{rule.ruleVi}</p>
                <p lang="en" className="mt-1.5 flex flex-wrap gap-2 text-sm font-bold text-cam-chu">
                  {rule.examples.map((ex) => (
                    <span key={ex} className="rounded bg-nen px-2 py-0.5">{ex}</span>
                  ))}
                </p>
                <p className="mt-1 text-xs text-chu-phu">{rule.noteVi}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Bộ lọc chọn nhóm từ theo quy tắc */}
      <div className="mt-5 sm:hidden">
        <label htmlFor="loc-nhom-trong-am" className="block text-sm font-semibold text-chu">Nhóm từ trọng âm</label>
        <select
          id="loc-nhom-trong-am"
          value={ruleFilter}
          onChange={(e) => startGroup(e.target.value as "tat-ca" | StressRuleId)}
          className="mt-1.5"
        >
          <option value="tat-ca">Trộn 12 từ ({items.length} từ)</option>
          {WORD_STRESS_RULES.map((rule) => (
            <option key={rule.id} value={rule.id}>{rule.title}</option>
          ))}
        </select>
      </div>
      <div className="mt-5 hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Chọn nhóm quy tắc trọng âm">
        <button type="button" aria-pressed={ruleFilter === "tat-ca"} onClick={() => startGroup("tat-ca")} className="chip">
          Trộn 12 từ ({items.length} từ)
        </button>
        {WORD_STRESS_RULES.map((rule) => (
          <button
            key={rule.id}
            type="button"
            aria-pressed={ruleFilter === rule.id}
            onClick={() => startGroup(rule.id)}
            className="chip"
          >
            {rule.title}
          </button>
        ))}
      </div>

      {!current ? (
        <section className="giay hien mt-6 flex max-w-4xl flex-col items-center gap-x-8 gap-y-3 p-6 sm:flex-row sm:p-8">
          <Art name="c-mung" className="h-44 w-auto" />
          <div>
            <h2 className="text-2xl">
              {firstTryRight === initialCount
                ? `Nghe đúng trọng âm cả ${initialCount} từ`
                : `Xong lượt luyện: đúng ngay ${firstTryRight} trên ${initialCount} từ`}
            </h2>
            <p className="mt-2 text-chu-phu">
              Nhấn đúng âm tiết mạnh giúp câu tiếng Anh tự nhiên và dễ nghe hơn hẳn, dù từng âm lẻ chưa hoàn hảo.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="nut nut-chinh" onClick={() => startGroup(ruleFilter)}>
                Luyện lượt mới
              </button>
              <button type="button" className="nut nut-vien" onClick={() => setShowRules(true)}>
                Xem lại 6 quy tắc
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className="mt-6 flex items-end gap-10">
          <section key={at} className="giay cau-vao w-full max-w-3xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-chu-phu">
              <span className="font-semibold text-chu">
                {current.retried
                  ? `Nghe lại từ vừa nhầm (${at - initialCount + 1}/${queue.length - initialCount})`
                  : `Từ ${at + 1} / ${initialCount}`}
              </span>
              <span className="tabular-nums">Đúng ngay lần đầu: {firstTryRight}/{initialCount}</span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => playWord(current.item, speed)}
                className="nut nut-chinh min-h-14 w-full sm:w-auto"
              >
                <Icon name={playingKey === `${current.item.id}-${speed}` ? "stop" : "play"} />
                Nghe từ “{current.item.word}”
              </button>
              <button
                type="button"
                onClick={() => playWord(current.item, 0.75)}
                className="nut nut-vien w-full sm:w-auto"
              >
                Nghe chậm (0,75×)
              </button>
            </div>

            <p className="mt-4 text-chu-phu">
              Nghĩa: <strong className="font-semibold text-chu">{current.item.meaningVi}</strong>. Bấm vào âm tiết được đọc mạnh, cao và rõ nhất:
            </p>

            <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label={`Các âm tiết của từ ${current.item.word}`}>
              {current.item.syllables.map((syl, idx) => {
                const isRight = result !== null && result.stressIndex === idx;
                const isWrongPick = result !== null && picked === idx && !result.ok;
                return (
                  <button
                    key={`${syl}-${idx}`}
                    type="button"
                    disabled={busy || result !== null}
                    onClick={() => void chooseSyllable(idx)}
                    aria-label={`Âm tiết ${idx + 1}: ${syl}`}
                    className={`min-h-16 min-w-20 flex-1 rounded-[20px] px-4 py-3 text-center transition-transform ${
                      result === null
                        ? "nut nut-vien"
                        : isRight
                          ? "nay bg-dung-nhat font-bold text-dung shadow-[inset_0_0_0_3px_var(--color-dung)]"
                          : isWrongPick
                            ? "lac bg-sai-nhat font-bold text-sai shadow-[inset_0_0_0_3px_var(--color-sai)]"
                            : "bg-nen text-chu-phu"
                    }`}
                  >
                    <span className="block text-xs font-semibold opacity-75">Âm {idx + 1}</span>
                    <span lang="en" className="block text-2xl font-bold">
                      {isRight ? syl.toUpperCase() : syl}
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
              <div className="hien mt-5 space-y-4 border-t border-ke pt-4" aria-live="polite">
                <p className={`flex items-center gap-2 font-semibold ${result.ok ? "text-dung" : "text-sai"}`}>
                  <Icon name={result.ok ? "check" : "cross"} className="size-5" />
                  {result.ok
                    ? `Đúng. Nhấn ở âm tiết ${result.stressIndex + 1} (${current.item.syllables[result.stressIndex].toUpperCase()}).`
                    : `Chưa đúng. Trọng âm rơi vào âm tiết ${result.stressIndex + 1} (${current.item.syllables[result.stressIndex].toUpperCase()}).`}
                </p>

                <div className="hop p-4">
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span lang="en" className="text-2xl font-bold text-chu">{current.item.word}</span>
                    <span lang="en" className="text-lg font-semibold text-cam-chu">{result.ipa}</span>
                  </p>
                  <p className="mt-2 text-chu-phu">{result.explainVi}</p>
                  {ruleInfo && (
                    <p className="mt-1.5 text-sm text-chu-phu">
                      <strong className="font-semibold text-chu">Quy tắc:</strong> {ruleInfo.title} — {ruleInfo.ruleVi}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={() => playWord(current.item, speed)} className="nut nut-vien">
                    <Icon name="replay" />
                    Nghe lại
                  </button>
                  <button type="button" onClick={handleNext} className="nut nut-chinh ml-auto">
                    {at + 1 < queue.length ? "Từ tiếp theo" : "Xem tổng kết"}
                  </button>
                </div>
              </div>
            )}
          </section>
          <div
            key={`${at}-${result?.ok ?? "wait"}`}
            className={`hidden shrink-0 lg:block ${!result ? "ngoi-vao" : result.ok ? "gat-dau" : "nghieng-dau"}`}
            aria-hidden
          >
            <Art name={!result ? "c-nghe" : result.ok ? "c-dung" : "c-thu-lai"} className="h-64 w-auto" />
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
 * TAB 5: TRỌNG ÂM CÂU VÀ NGỮ ĐIỆU (15 câu: bấm từ nhấn + chọn lên/xuống + vì sao)
 * ========================================================================== */

type SentenceQueueEntry = { item: ClientSentenceStress; retried?: boolean };

export function SentenceStressTab({ items, speed }: { items: ClientSentenceStress[]; speed: number }) {
  const [group, setGroup] = useState<"tat-ca" | SentenceStressGroup>("tat-ca");
  const [queue, setQueue] = useState<SentenceQueueEntry[]>(() => items.slice(0, 8).map((item) => ({ item })));
  const [at, setAt] = useState(0);
  const [pickedWords, setPickedWords] = useState<number[]>([]);
  const [tone, setTone] = useState<Intonation | null>(null);
  const [why, setWhy] = useState<number | null>(null);
  const [result, setResult] = useState<SentenceStressGradeResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firstTryRight, setFirstTryRight] = useState(0);
  const [playing, setPlaying] = useState(false);

  const stopRef = useRef<(() => void) | null>(null);
  const stopAll = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
  };
  useEffect(() => () => stopAll(), []);

  const playSentence = (item: ClientSentenceStress, rate = speed) => {
    stopAll();
    setPlaying(true);
    stopRef.current = playSound(item.sound, rate, () => {
      setPlaying(false);
      stopRef.current = null;
    });
  };

  const startGroup = (nextGroup: "tat-ca" | SentenceStressGroup) => {
    stopAll();
    setGroup(nextGroup);
    const pool = nextGroup === "tat-ca" ? items : items.filter((s) => s.group === nextGroup);
    const chosen = nextGroup === "tat-ca" ? shuffle(pool).slice(0, 8) : shuffle(pool);
    setQueue(chosen.map((item) => ({ item })));
    setAt(0);
    setPickedWords([]);
    setTone(null);
    setWhy(null);
    setResult(null);
    setError(null);
    setFirstTryRight(0);
  };

  const current = queue[at];
  const initialCount = queue.filter((e) => !e.retried).length;

  const toggleWord = (idx: number) => {
    if (result || busy || !current) return;
    setPickedWords((prev) => {
      if (prev.includes(idx)) return prev.filter((x) => x !== idx);
      if (current.item.focusCount === 1) return [idx];
      if (prev.length >= current.item.focusCount) return [...prev.slice(1), idx];
      return [...prev, idx];
    });
  };

  const canSubmit = !!current && pickedWords.length === current.item.focusCount && tone !== null && why !== null && !busy && !result;

  const handleSubmit = async () => {
    if (!canSubmit || !current || tone === null || why === null) return;
    setBusy(true);
    setError(null);
    const { data, error: err } = await postGrade<SentenceStressGradeResult>({
      kind: "ngu-dieu",
      id: current.item.id,
      pickedIndices: pickedWords,
      intonation: tone,
      whyChoice: why,
    });
    setBusy(false);
    if (err || !data) {
      setError(err ?? "Không chấm được câu này.");
      return;
    }
    setResult(data);
    chime(data.ok ? "dung" : "sai");
    if (data.ok) {
      if (!current.retried) setFirstTryRight((n) => n + 1);
    } else {
      setQueue((prev) => [...prev, { item: current.item, retried: true }]);
    }
  };

  const handleNext = () => {
    stopAll();
    setPickedWords([]);
    setTone(null);
    setWhy(null);
    setResult(null);
    setError(null);
    setAt((n) => n + 1);
  };

  return (
    <div className="mt-6">
      <div className="sm:hidden">
        <label htmlFor="loc-nhom-ngu-dieu" className="block text-sm font-semibold text-chu">Nhóm ngữ điệu</label>
        <select
          id="loc-nhom-ngu-dieu"
          value={group}
          onChange={(e) => startGroup(e.target.value as "tat-ca" | SentenceStressGroup)}
          className="mt-1.5"
        >
          {SENTENCE_GROUPS.map((g) => (
            <option key={g} value={g}>
              {g === "tat-ca" ? `Trộn 8 câu (${items.length} câu)` : SENTENCE_GROUP_LABELS[g]}
            </option>
          ))}
        </select>
      </div>
      <div className="hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Chọn nhóm ngữ điệu">
        {SENTENCE_GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => startGroup(g)}
            className="chip"
          >
            {g === "tat-ca" ? `Trộn 8 câu (${items.length} câu)` : SENTENCE_GROUP_LABELS[g]}
          </button>
        ))}
      </div>

      {!current ? (
        <section className="giay hien mt-6 flex max-w-4xl flex-col items-center gap-x-8 gap-y-3 p-6 sm:flex-row sm:p-8">
          <Art name="c-mung" className="h-44 w-auto" />
          <div>
            <h2 className="text-2xl">
              {firstTryRight === initialCount
                ? `Bắt đúng trọng âm và ngữ điệu cả ${initialCount} câu`
                : `Xong lượt luyện: đúng ngay ${firstTryRight} trên ${initialCount} câu`}
            </h2>
            <p className="mt-2 text-chu-phu">
              Chỉ cần nhấn đúng từ khóa và lên xuống đúng chỗ ở cuối câu là giọng tiếng Anh nghe có hồn và dễ hiểu hơn rất nhiều.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="nut nut-chinh" onClick={() => startGroup(group)}>
                Luyện lượt mới
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className="mt-6 flex items-end gap-10">
          <section key={at} className="giay cau-vao w-full max-w-3xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-chu-phu">
              <span className="font-semibold text-chu">
                {current.retried
                  ? `Nghe lại câu vừa nhầm (${at - initialCount + 1}/${queue.length - initialCount})`
                  : `Câu ${at + 1} / ${initialCount}`}
              </span>
              <span className="tabular-nums">Đúng ngay lần đầu: {firstTryRight}/{initialCount}</span>
            </div>

            <p className="mt-3 text-chu-phu">
              Ngữ cảnh: <strong className="font-semibold text-chu">{current.item.contextVi}</strong>
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => playSentence(current.item, speed)}
                className="nut nut-chinh min-h-14 w-full sm:w-auto"
              >
                <Icon name={playing ? "stop" : "play"} />
                {playing ? "Đang phát…" : "Nghe câu mẫu"}
              </button>
              <button
                type="button"
                onClick={() => playSentence(current.item, 0.75)}
                className="nut nut-vien w-full sm:w-auto"
              >
                Nghe chậm (0,75×)
              </button>
            </div>

            {/* Bước 1: Bấm từ được nhấn trọng tâm */}
            <div className="mt-6">
              <p className="text-sm font-bold text-chu">
                1. Bấm vào {current.item.focusCount === 1 ? "1 từ được nhấn mạnh nhất" : `${current.item.focusCount} từ được nhấn đối chiếu`} trong câu:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Chọn từ được nhấn trọng tâm">
                {current.item.tokens.map((tok, idx) => {
                  const selected = pickedWords.includes(idx);
                  const isExpected = result?.focusIndices.includes(idx) ?? false;
                  const wrongPick = result !== null && selected && !isExpected;
                  return (
                    <button
                      key={`${tok}-${idx}`}
                      type="button"
                      disabled={busy || result !== null}
                      aria-pressed={selected}
                      onClick={() => toggleWord(idx)}
                      lang="en"
                      className={
                        result === null
                          ? "chip text-lg"
                          : isExpected
                            ? "chip bg-dung-nhat! text-dung! shadow-[inset_0_0_0_2px_var(--color-dung)]! text-lg font-bold"
                            : wrongPick
                              ? "chip bg-sai-nhat! text-sai! shadow-[inset_0_0_0_2px_var(--color-sai)]! text-lg"
                              : "chip text-lg opacity-70"
                      }
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bước 2: Chọn giọng lên hay xuống */}
            <div className="mt-6">
              <p className="text-sm font-bold text-chu">2. Giọng ở cuối câu đi lên hay đi xuống?</p>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Hướng giọng cuối câu">
                {(
                  [
                    ["len", "↗", "Giọng đi lên", "Âm điệu nâng nhẹ lên ở cuối câu"],
                    ["xuong", "↘", "Giọng đi xuống", "Âm điệu hạ xuống dứt khoát ở cuối câu"],
                  ] as const
                ).map(([val, arrow, label, hint]) => {
                  const ket = result
                    ? result.intonation === val
                      ? "dung"
                      : tone === val
                        ? "sai"
                        : undefined
                    : undefined;
                  return (
                    <label key={val} className="phim-chon" data-chu={arrow} data-ket={ket} data-khoa={result ? true : undefined}>
                      <input
                        type="radio"
                        name={`tone-${current.item.id}`}
                        checked={tone === val}
                        disabled={!!result || busy}
                        onChange={() => setTone(val)}
                      />
                      <span>
                        <span className="block font-bold">{label}</span>
                        <span className="block text-sm text-chu-phu">{hint}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Bước 3: Chọn vì sao */}
            <div className="mt-6">
              <p className="text-sm font-bold text-chu">3. Vì sao lại lên / xuống giọng như vậy?</p>
              <div className="mt-2.5 space-y-2.5" role="radiogroup" aria-label="Lý do ngữ điệu">
                {current.item.whyChoices.map((text, idx) => {
                  const letter = ["A", "B", "C"][idx];
                  const ket = result
                    ? result.correctWhyIndex === idx
                      ? "dung"
                      : why === idx
                        ? "sai"
                        : undefined
                    : undefined;
                  return (
                    <label key={idx} className="phim-chon" data-chu={letter} data-ket={ket} data-khoa={result ? true : undefined}>
                      <input
                        type="radio"
                        name={`why-${current.item.id}`}
                        checked={why === idx}
                        disabled={!!result || busy}
                        onChange={() => setWhy(idx)}
                      />
                      <span className="text-sm sm:text-base">{text}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-4 font-semibold text-sai">
                {error}{" "}
                <button type="button" className="underline underline-offset-4" onClick={() => void handleSubmit()}>
                  Thử lại
                </button>
              </p>
            )}

            {!result ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="button" disabled={!canSubmit} onClick={() => void handleSubmit()} className="nut nut-chinh">
                  {busy ? "Đang chấm…" : "Kiểm tra"}
                </button>
                {!canSubmit && (
                  <span className="text-sm text-chu-phu">
                    Chọn đủ {current.item.focusCount} từ nhấn, hướng giọng và lý do để chấm.
                  </span>
                )}
              </div>
            ) : (
              <div className="hien mt-6 space-y-4 border-t border-ke pt-4" aria-live="polite">
                <p className={`flex items-center gap-2 font-semibold ${result.ok ? "text-dung" : "text-sai"}`}>
                  <Icon name={result.ok ? "check" : "cross"} className="size-5" />
                  {result.ok
                    ? "Đúng cả ba phần: từ nhấn, hướng giọng và lý do."
                    : [
                        !result.wordsOk ? "Chưa đúng từ được nhấn." : "Đúng từ nhấn.",
                        !result.toneOk ? "Chưa đúng hướng giọng cuối câu." : "Đúng hướng giọng.",
                        !result.whyOk ? "Xem lại lý do nhé." : "Đúng lý do.",
                      ].join(" ")}
                </p>

                <div className="hop space-y-2 p-4">
                  <p lang="en" className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-xl leading-relaxed">
                    {current.item.tokens.map((tok, idx) => (
                      <span
                        key={idx}
                        className={
                          result.focusIndices.includes(idx)
                            ? "rounded bg-cam-nhat px-1.5 py-0.5 font-bold text-cam-chu"
                            : undefined
                        }
                      >
                        {tok}
                      </span>
                    ))}
                    <span className="ml-0.5 inline-block font-sans font-extrabold text-bang">
                      {result.intonation === "len" ? "↗" : "↘"}
                    </span>
                  </p>
                  <p className="text-sm text-chu-phu">{result.vi}</p>
                  <p className="pt-1 text-chu">{result.explainVi}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={() => playSentence(current.item, speed)} className="nut nut-vien">
                    <Icon name="replay" />
                    Nghe lại câu này
                  </button>
                  <button type="button" onClick={handleNext} className="nut nut-chinh ml-auto">
                    {at + 1 < queue.length ? "Câu tiếp theo" : "Xem tổng kết"}
                  </button>
                </div>
              </div>
            )}
          </section>
          <div
            key={`${at}-${result?.ok ?? "wait"}`}
            className={`hidden shrink-0 lg:block ${!result ? "ngoi-vao" : result.ok ? "gat-dau" : "nghieng-dau"}`}
            aria-hidden
          >
            <Art name={!result ? "c-nghe" : result.ok ? "c-dung" : "c-thu-lai"} className="h-64 w-auto" />
          </div>
        </div>
      )}
    </div>
  );
}
