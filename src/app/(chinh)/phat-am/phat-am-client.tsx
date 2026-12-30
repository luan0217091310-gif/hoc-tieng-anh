"use client";

import { useEffect, useRef, useState } from "react";
import {
  CONFUSION_GROUPS,
  GROUP_LABELS,
  PHONEMES,
  type ConfusionGroup,
  type PairItem,
  type Phoneme,
  type PhonemeGroup,
} from "@content/phat-am.ts";
import type { Voice } from "@content/types.ts";
import { playSound } from "@/components/player/audio.tsx";
import { Icon } from "@/components/ui.tsx";
import type { Sound } from "@/lib/study.ts";
import { MouthDiagram } from "./mouth-diagram.tsx";

type Tab = "bang" | "phan-biet";
type GroupFilter = "tat-ca" | PhonemeGroup;
type QuizEntry = { group: ConfusionGroup; item: PairItem; target: "A" | "B"; retried?: boolean };

const SPEEDS = [0.75, 1, 1.25] as const;

const GROUPS: GroupFilter[] = ["tat-ca", "nguyen-am-don", "nguyen-am-doi", "phu-am"];

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuizQueue(groupId: string, randomize: boolean): QuizEntry[] {
  const groups = groupId === "tat-ca" ? CONFUSION_GROUPS : CONFUSION_GROUPS.filter((g) => g.id === groupId);
  const entries = groups.flatMap((group) =>
    group.items.map((item, idx): QuizEntry => ({
      group,
      item,
      target: randomize ? (Math.random() < 0.5 ? "A" : "B") : idx % 2 === 0 ? "A" : "B",
    })),
  );
  return randomize ? shuffle(entries) : entries.slice(0, 12);
}

export function PhatAmClient({ audioMap, initialTab = "bang" }: { audioMap: Record<string, string>; initialTab?: Tab }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("tat-ca");
  const [selectedId, setSelectedId] = useState<string>(PHONEMES[0].id);
  const [speed, setSpeed] = useState<number>(1);
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Trạng thái trò nghe phân biệt cặp âm
  const [quizGroupId, setQuizGroupId] = useState<string>(CONFUSION_GROUPS[0].id);
  const [queue, setQueue] = useState<QuizEntry[]>(() => buildQuizQueue(CONFUSION_GROUPS[0].id, false));
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<"A" | "B" | null>(null);
  const [firstTryRight, setFirstTryRight] = useState(0);
  const [pairHighlight, setPairHighlight] = useState<"A" | "B" | "target" | null>(null);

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
    setPairHighlight(null);
  };

  useEffect(() => () => stopAll(), []);

  const soundFor = (word: string, voice: Voice = "W"): Sound => {
    const url = audioMap[`${voice}|${word}`];
    return url ? { audio: url, say: [[voice, word]] } : { say: [[voice, word]] };
  };

  const speakWord = (word: string, voice: Voice = "W", key = word) => {
    stopAll();
    setPlayingKey(key);
    stopRef.current = playSound(soundFor(word, voice), speed, () => {
      setPlayingKey((cur) => (cur === key ? null : cur));
      stopRef.current = null;
    });
  };

  const playBothSequentially = (item: PairItem) => {
    stopAll();
    setPairHighlight("A");
    setPlayingKey(`pair-A-${item.wordA}`);
    stopRef.current = playSound(soundFor(item.wordA, "W"), speed, () => {
      timerRef.current = setTimeout(() => {
        setPairHighlight("B");
        setPlayingKey(`pair-B-${item.wordB}`);
        stopRef.current = playSound(soundFor(item.wordB, "W"), speed, () => {
          setPairHighlight(null);
          setPlayingKey(null);
          stopRef.current = null;
        });
      }, 380);
    });
  };

  const selected = PHONEMES.find((p) => p.id === selectedId) ?? PHONEMES[0];
  const pairCounterpart = selected.pairWith ? PHONEMES.find((p) => p.id === selected.pairWith) : undefined;
  const visibleGroups: PhonemeGroup[] =
    groupFilter === "tat-ca" ? ["nguyen-am-don", "nguyen-am-doi", "phu-am"] : [groupFilter];

  const selectPhoneme = (p: Phoneme) => {
    setSelectedId(p.id);
    const first = p.examples[0];
    speakWord(first.word, first.voice ?? "W", `${p.id}-0`);
    const rect = detailRef.current?.getBoundingClientRect();
    if (rect && (rect.top < 0 || rect.top > window.innerHeight * 0.7)) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const startQuizGroup = (id: string) => {
    stopAll();
    setQuizGroupId(id);
    const next = buildQuizQueue(id, true);
    setQueue(id === "tat-ca" ? next.slice(0, 12) : next);
    setAt(0);
    setPicked(null);
    setFirstTryRight(0);
  };

  const currentEntry = queue[at];
  const initialCount = queue.filter((e) => !e.retried).length;
  const activeGroupInfo = CONFUSION_GROUPS.find((g) => g.id === quizGroupId);

  const playCurrentTarget = () => {
    if (!currentEntry) return;
    const word = currentEntry.target === "A" ? currentEntry.item.wordA : currentEntry.item.wordB;
    stopAll();
    setPairHighlight("target");
    setPlayingKey(`target-${word}`);
    stopRef.current = playSound(soundFor(word, "W"), speed, () => {
      setPairHighlight(null);
      setPlayingKey(null);
      stopRef.current = null;
    });
  };

  const handleChoose = (choice: "A" | "B") => {
    if (!currentEntry || picked !== null) return;
    setPicked(choice);
    const isRight = choice === currentEntry.target;
    if (isRight) {
      if (!currentEntry.retried) setFirstTryRight((n) => n + 1);
    } else {
      setQueue((prev) => [...prev, { ...currentEntry, retried: true }]);
      // Sai thì phát lại cả hai từ để người học nghe đối chiếu ngay.
      playBothSequentially(currentEntry.item);
    }
  };

  const handleNextQuiz = () => {
    stopAll();
    setPicked(null);
    setAt((n) => n + 1);
  };

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl">Phát âm 44 âm chuẩn IPA</h1>
          <p className="mt-2 max-w-2xl text-chu-phu">
            Chạm vào từng âm để xem khẩu miệng, cách đặt lưỡi và nghe 4 từ mẫu, hoặc luyện nghe phân biệt các cặp âm người Việt hay lẫn.
          </p>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Tốc độ đọc">
          <span className="mr-1 text-sm text-chu-phu">Tốc độ</span>
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={speed === s}
              onClick={() => setSpeed(s)}
              className="min-h-11 rounded-o border border-vien bg-mat px-3 text-sm tabular-nums aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:font-semibold aria-pressed:text-white"
            >
              {String(s).replace(".", ",")}×
            </button>
          ))}
        </div>
      </div>

      {/* Chuyển giữa Bảng 44 âm và Trò nghe phân biệt */}
      <div role="tablist" aria-label="Chế độ học phát âm" className="mt-6 flex flex-wrap gap-2 border-b border-ke pb-3">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "bang"}
          onClick={() => {
            stopAll();
            setTab("bang");
          }}
          className={`min-h-11 rounded-o border px-4 font-semibold transition-colors ${
            tab === "bang"
              ? "border-bang bg-bang text-white"
              : "border-vien bg-mat text-chu hover:bg-bang-nhat"
          }`}
        >
          Bảng 44 âm
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "phan-biet"}
          onClick={() => {
            stopAll();
            setTab("phan-biet");
          }}
          className={`min-h-11 rounded-o border px-4 font-semibold transition-colors ${
            tab === "phan-biet"
              ? "border-bang bg-bang text-white"
              : "border-vien bg-mat text-chu hover:bg-bang-nhat"
          }`}
        >
          Nghe phân biệt cặp âm
        </button>
      </div>

      {tab === "bang" ? (
        <div className="mt-6">
          {/* Lọc nhóm âm */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Nhóm âm">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={groupFilter === g}
                onClick={() => setGroupFilter(g)}
                className="min-h-11 rounded-o border border-vien bg-mat px-3.5 text-sm font-semibold hover:bg-bang-nhat aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white sm:text-base"
              >
                {g === "tat-ca"
                  ? `Tất cả (${PHONEMES.length})`
                  : `${GROUP_LABELS[g]} (${PHONEMES.filter((p) => p.group === g).length})`}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
            {/* Chi tiết âm đang chọn: trên điện thoại đứng đầu để nhìn ngay, trên máy tính dính bên phải */}
            <section
              ref={detailRef}
              id="chi-tiet-am"
              aria-live="polite"
              className="order-first rounded-khoi border border-ke bg-mat p-5 lg:order-2 lg:sticky lg:top-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ke pb-4">
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span lang="en" className="text-4xl font-bold text-bang">{selected.symbol}</span>
                    <span className="text-lg font-semibold">{selected.nameVi}</span>
                  </div>
                  <p className="mt-1 text-sm text-chu-phu">
                    {GROUP_LABELS[selected.group]} •{" "}
                    <strong className="font-semibold text-chu">
                      {selected.voiced ? "Hữu thanh (cổ họng rung)" : "Vô thanh (chỉ bật hơi, không rung)"}
                    </strong>
                  </p>
                </div>
                {pairCounterpart && (
                  <button
                    type="button"
                    onClick={() => selectPhoneme(pairCounterpart)}
                    className="nut nut-vien min-h-11 px-3 text-sm"
                  >
                    So sánh với <span lang="en" className="font-bold">{pairCounterpart.symbol}</span>
                  </button>
                )}
              </div>

              <MouthDiagram mouth={selected.mouth} symbol={selected.symbol} />

              <div className="mt-5 space-y-3 text-sm sm:text-base">
                <div>
                  <h2 className="text-base font-bold text-chu">Cách đặt lưỡi và môi</h2>
                  <p className="mt-1 text-chu">{selected.tongue}</p>
                </div>
                <div className="rounded-o border border-ke bg-nen p-3">
                  <h3 className="text-sm font-bold text-chu">Người Việt hay nhầm</h3>
                  <p className="mt-0.5 text-sm text-chu-phu">{selected.tipVi}</p>
                </div>
              </div>

              <div className="mt-5">
                <h2 className="text-base font-bold text-chu">4 từ mẫu (bấm để nghe)</h2>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {selected.examples.map((ex, idx) => {
                    const key = `${selected.id}-${idx}`;
                    const isPlaying = playingKey === key;
                    return (
                      <button
                        key={ex.word}
                        type="button"
                        onClick={() => speakWord(ex.word, ex.voice ?? "W", key)}
                        aria-label={`Nghe từ ${ex.word}, nghĩa là ${ex.vi}`}
                        className={`flex min-h-13 items-center justify-between gap-3 rounded-o border px-3.5 py-2 text-left transition-colors ${
                          isPlaying
                            ? "border-bang bg-bang-nhat"
                            : "border-ke bg-nen hover:border-vien hover:bg-bang-nhat/60"
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-baseline gap-x-2">
                            <span lang="en" className="text-lg font-bold text-chu">{ex.word}</span>
                            <span lang="en" className="text-sm text-chu-phu">{ex.ipa}</span>
                          </span>
                          <span className="block truncate text-sm text-chu-phu">{ex.vi}</span>
                        </span>
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-o bg-bang text-white">
                          <Icon name={isPlaying ? "stop" : "play"} className="size-4" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 border-t border-ke pt-3 text-sm text-chu-phu">
                Phần ghi âm nói theo và chấm điểm từng âm sẽ được nối vào đây sau khi hoàn thành mục chấm giọng (#33).
              </p>
            </section>

            {/* Bảng 44 âm */}
            <div className="order-2 space-y-8 lg:order-1">
              <p className="text-sm text-chu-phu">
                Phụ âm có nhãn <strong className="font-semibold text-chu">rung</strong> là âm hữu thanh (rung cổ họng); không nhãn là âm vô thanh.
              </p>
              {visibleGroups.map((group) => {
                const items = PHONEMES.filter((p) => p.group === group);
                return (
                  <section key={group}>
                    <h2 className="text-xl">{GROUP_LABELS[group]} ({items.length})</h2>
                    <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                      {items.map((p) => {
                        const active = p.id === selected.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => selectPhoneme(p)}
                            className={`flex min-h-17 flex-col items-start justify-between rounded-o border px-3 py-2 text-left transition-colors ${
                              active
                                ? "border-bang bg-bang text-white"
                                : "border-ke bg-mat hover:bg-bang-nhat"
                            }`}
                          >
                            <span className="flex w-full items-baseline justify-between gap-1">
                              <span lang="en" className="text-xl font-bold leading-tight">{p.symbol}</span>
                              {group === "phu-am" && p.voiced && (
                                <span className={`text-sm ${active ? "text-white/85" : "text-chu-phu"}`}>rung</span>
                              )}
                            </span>
                            <span lang="en" className={`text-sm ${active ? "text-white/85" : "text-chu-phu"}`}>
                              {p.examples[0].word}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6">
          {/* Chọn nhóm cặp âm dễ lẫn: danh sách chọn gọn trên điện thoại để thấy ngay khung nghe */}
          <div className="sm:hidden">
            <label htmlFor="chon-cap-am" className="block text-sm font-semibold text-chu">Cặp âm luyện nghe</label>
            <select
              id="chon-cap-am"
              value={quizGroupId}
              onChange={(e) => startQuizGroup(e.target.value)}
              className="mt-1.5"
            >
              {CONFUSION_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>{g.title}</option>
              ))}
              <option value="tat-ca">Trộn tất cả (12 cặp)</option>
            </select>
          </div>
          <div className="hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Chọn cặp âm dễ lẫn">
            {CONFUSION_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={quizGroupId === g.id}
                onClick={() => startQuizGroup(g.id)}
                className="min-h-11 rounded-o border border-vien bg-mat px-3.5 text-sm font-semibold hover:bg-bang-nhat aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
              >
                {g.title}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={quizGroupId === "tat-ca"}
              onClick={() => startQuizGroup("tat-ca")}
              className="min-h-11 rounded-o border border-vien bg-mat px-3.5 text-sm font-semibold hover:bg-bang-nhat aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
            >
              Trộn tất cả (12 cặp)
            </button>
          </div>

          {activeGroupInfo && (
            <p className="mt-4 max-w-2xl text-chu-phu">
              <strong className="font-semibold text-chu">{activeGroupInfo.phonemePair}:</strong> {activeGroupInfo.whyVi}
            </p>
          )}

          {!currentEntry ? (
            <section className="mt-6 max-w-2xl rounded-khoi border border-ke bg-mat p-6">
              <h2 className="text-2xl">
                {firstTryRight === initialCount
                  ? `Nghe đúng ngay cả ${initialCount} cặp`
                  : `Xong lượt luyện: đúng ngay ${firstTryRight} trên ${initialCount} cặp`}
              </h2>
              <p className="mt-2 text-chu-phu">
                Mỗi lần nghe lại cả hai từ ở cặp hay nhầm sẽ giúp tai quen dần với độ dài nguyên âm và âm cuối.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className="nut nut-chinh" onClick={() => startQuizGroup(quizGroupId)}>
                  Luyện lại lượt mới
                </button>
                <button
                  type="button"
                  className="nut nut-vien"
                  onClick={() => {
                    stopAll();
                    setTab("bang");
                  }}
                >
                  Về bảng 44 âm
                </button>
              </div>
            </section>
          ) : (
            <section className="mt-6 max-w-2xl rounded-khoi border border-ke bg-mat p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-chu-phu">
                <span className="font-semibold text-chu">
                  {currentEntry.retried
                    ? `Nghe lại cặp vừa nhầm (${at - initialCount + 1}/${queue.length - initialCount})`
                    : `Cặp ${at + 1} / ${initialCount}`}
                </span>
                <span className="tabular-nums">Đúng ngay lần đầu: {firstTryRight}/{initialCount}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={playCurrentTarget}
                  className="nut nut-chinh min-h-14 w-full sm:w-auto"
                >
                  <Icon name={pairHighlight === "target" ? "stop" : "play"} />
                  {pairHighlight === "target" ? "Đang phát…" : "Nghe từ cần phân biệt"}
                </button>
                {picked === null && (
                  <span className="text-sm text-chu-phu">Nghe kỹ rồi chọn một trong hai từ bên dưới.</span>
                )}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {(["A", "B"] as const).map((side) => {
                  const word = side === "A" ? currentEntry.item.wordA : currentEntry.item.wordB;
                  const wordIpa = side === "A" ? currentEntry.item.ipaA : currentEntry.item.ipaB;
                  const vi = side === "A" ? currentEntry.item.viA : currentEntry.item.viB;
                  const isTarget = currentEntry.target === side;
                  const isPicked = picked === side;
                  const showResult = picked !== null;
                  const speakingThis = pairHighlight === side;

                  let cardStyle = "border-vien bg-nen hover:bg-bang-nhat";
                  if (showResult) {
                    if (isTarget) cardStyle = "border-dung bg-dung-nhat";
                    else if (isPicked) cardStyle = "border-sai bg-sai-nhat";
                    else cardStyle = "border-ke bg-nen opacity-80";
                  }
                  if (speakingThis) cardStyle += " ring-2 ring-bang";

                  return (
                    <div key={side} className={`rounded-khoi border p-4 transition-colors ${cardStyle}`}>
                      {!showResult ? (
                        <button
                          type="button"
                          onClick={() => handleChoose(side)}
                          className="flex min-h-16 w-full flex-col items-start justify-center text-left"
                        >
                          <span lang="en" className="text-2xl font-bold text-chu">{word}</span>
                          <span className="mt-1 text-sm text-chu-phu">{vi}</span>
                        </button>
                      ) : (
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span lang="en" className="text-2xl font-bold text-chu">{word}</span>
                              <span lang="en" className="ml-2 text-base text-chu-phu">{wordIpa}</span>
                              <p className="mt-0.5 text-sm text-chu-phu">{vi}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakWord(word, "W", `side-${side}-${word}`)}
                              aria-label={`Nghe lại từ ${word}`}
                              className="nut nut-vien size-11 p-0!"
                            >
                              <Icon name={playingKey === `side-${side}-${word}` ? "stop" : "play"} />
                            </button>
                          </div>
                          {isTarget && (
                            <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-dung">
                              <Icon name="check" className="size-4" /> Từ vừa phát
                            </p>
                          )}
                          {isPicked && !isTarget && (
                            <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-sai">
                              <Icon name="cross" className="size-4" /> Bạn đã chọn
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {picked !== null && (
                <div className="hien mt-5 space-y-4 border-t border-ke pt-4" aria-live="polite">
                  {picked === currentEntry.target ? (
                    <p className="flex items-center gap-2 font-semibold text-dung">
                      <Icon name="check" className="size-5" />
                      Đúng — từ vừa đọc là “{currentEntry.target === "A" ? currentEntry.item.wordA : currentEntry.item.wordB}”.
                    </p>
                  ) : (
                    <p className="flex items-center gap-2 font-semibold text-sai">
                      <Icon name="cross" className="size-5" />
                      Chưa đúng — từ vừa đọc là “{currentEntry.target === "A" ? currentEntry.item.wordA : currentEntry.item.wordB}”. Nghe lại cả hai để so sánh.
                    </p>
                  )}

                  <p className="text-chu-phu">{currentEntry.item.note}</p>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => playBothSequentially(currentEntry.item)}
                      className="nut nut-vien"
                    >
                      <Icon name="replay" />
                      Nghe lại cả hai ({currentEntry.item.wordA} / {currentEntry.item.wordB})
                    </button>
                    <button type="button" onClick={handleNextQuiz} className="nut nut-chinh ml-auto">
                      {at + 1 < queue.length ? "Cặp tiếp theo" : "Xem tổng kết"}
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
