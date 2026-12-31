"use client";

import { useState } from "react";
import { CLINIC_GROUPS, type ClinicGroupId } from "@content/sua-loi.ts";
import Link from "@/components/di.tsx";
import { Art, PageHead } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { CLINIC_GROUP_NAME } from "@/lib/labels.ts";
import type { ClientClinicItem, ClinicFixGradeResult, ClinicPracticeGradeResult } from "@/lib/sua-loi.ts";
import { chime } from "@/lib/tieng.ts";

type QueueEntry = { item: ClientClinicItem; retried?: boolean };

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQueue(items: ClientClinicItem[], group: "tat-ca" | ClinicGroupId, randomize: boolean): QueueEntry[] {
  const pool = group === "tat-ca" ? items : items.filter((x) => x.group === group);
  const chosen = randomize ? shuffle(pool) : pool;
  return (group === "tat-ca" ? chosen.slice(0, 10) : chosen).map((item) => ({ item }));
}

async function postClinic<T>(payload: unknown): Promise<{ data?: T; error?: string }> {
  try {
    const res = await fetch("/api/sua-loi/cham", {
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

export function SuaLoiClient({
  items,
  initialGroup = "tat-ca",
}: {
  items: ClientClinicItem[];
  initialGroup?: "tat-ca" | ClinicGroupId;
}) {
  const [group, setGroup] = useState<"tat-ca" | ClinicGroupId>(initialGroup);
  const [queue, setQueue] = useState<QueueEntry[]>(() => buildQueue(items, initialGroup, false));
  const [at, setAt] = useState(0);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [editedText, setEditedText] = useState("");
  const [fixResult, setFixResult] = useState<ClinicFixGradeResult | null>(null);
  const [busyFix, setBusyFix] = useState(false);
  const [fixError, setFixError] = useState<string | null>(null);
  const [firstTryRight, setFirstTryRight] = useState(0);

  // Bước 2: câu tương tự để tự viết
  const [practiceText, setPracticeText] = useState("");
  const [practiceResult, setPracticeResult] = useState<ClinicPracticeGradeResult | null>(null);
  const [busyPractice, setBusyPractice] = useState(false);
  const [practiceError, setPracticeError] = useState<string | null>(null);

  const current = queue[at];
  const initialCount = queue.filter((e) => !e.retried).length;

  const resetQuestion = () => {
    setPickedIndex(null);
    setEditedText("");
    setFixResult(null);
    setFixError(null);
    setPracticeText("");
    setPracticeResult(null);
    setPracticeError(null);
  };

  const startGroup = (nextGroup: "tat-ca" | ClinicGroupId, randomize: boolean) => {
    setGroup(nextGroup);
    setQueue(buildQueue(items, nextGroup, randomize));
    setAt(0);
    setFirstTryRight(0);
    resetQuestion();
  };

  const handlePickSegment = (idx: number) => {
    if (!current || fixResult || busyFix) return;
    setPickedIndex(idx);
    if (!editedText.trim()) {
      setEditedText(current.item.segments.join(" "));
    }
  };

  const handleDropPickedWord = () => {
    if (!current || pickedIndex === null || fixResult || busyFix) return;
    const nextSegments = current.item.segments.filter((_, i) => i !== pickedIndex);
    const joined = nextSegments.join(" ").replace(/\s+([,?.!])/g, "$1");
    setEditedText(joined ? joined[0].toUpperCase() + joined.slice(1) : "");
  };

  const submitFix = async (revealOnly = false) => {
    if (!current || busyFix || fixResult) return;
    setBusyFix(true);
    setFixError(null);
    const { data, error } = await postClinic<ClinicFixGradeResult>({
      kind: "sua",
      id: current.item.id,
      pickedIndex: revealOnly ? null : pickedIndex,
      text: revealOnly ? "" : editedText,
    });
    setBusyFix(false);
    if (error || !data) {
      setFixError(error ?? "Không chấm được câu này.");
      return;
    }
    setFixResult(data);
    chime(data.ok ? "dung" : "sai");
    if (data.ok) {
      if (!current.retried) setFirstTryRight((n) => n + 1);
    } else {
      setQueue((prev) => [...prev, { item: current.item, retried: true }]);
    }
  };

  const submitPractice = async (revealOnly = false) => {
    if (!current || !fixResult || busyPractice || practiceResult) return;
    setBusyPractice(true);
    setPracticeError(null);
    const { data, error } = await postClinic<ClinicPracticeGradeResult>({
      kind: "viet",
      id: current.item.id,
      text: revealOnly ? "" : practiceText,
    });
    setBusyPractice(false);
    if (error || !data) {
      setPracticeError(error ?? "Không chấm được câu tự viết này.");
      return;
    }
    setPracticeResult(data);
    chime(data.ok ? "dung" : "sai");
  };

  const handleNext = () => {
    resetQuestion();
    setAt((n) => n + 1);
  };

  return (
    <div className="khung">
      <PageHead
        title="Phòng sửa lỗi người Việt hay mắc"
        art="c-loi"
        wall="cam"
        back={{ href: "/luyen-tap", name: "Luyện tập" }}
      >
        Mỗi câu có đúng một chỗ sai do dịch từng chữ sang tiếng Anh. Bấm vào chỗ sai, sửa cho đúng rồi viết thêm một câu tương tự.
      </PageHead>

      {/* Chọn nhóm lỗi: danh sách gọn trên điện thoại, chip trên màn lớn */}
      <div className="mt-6 sm:hidden">
        <label htmlFor="loc-nhom-loi" className="block text-sm font-semibold text-chu">
          Nhóm lỗi cần luyện
        </label>
        <select
          id="loc-nhom-loi"
          value={group}
          onChange={(e) => startGroup(e.target.value as "tat-ca" | ClinicGroupId, true)}
          className="mt-1.5"
        >
          <option value="tat-ca">Trộn 10 câu ({items.length} câu)</option>
          {CLINIC_GROUPS.map((g) => (
            <option key={g} value={g}>
              {CLINIC_GROUP_NAME[g]} ({items.filter((x) => x.group === g).length})
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6 hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Chọn nhóm lỗi">
        <button
          type="button"
          aria-pressed={group === "tat-ca"}
          onClick={() => startGroup("tat-ca", true)}
          className="chip"
        >
          Trộn 10 câu ({items.length} câu)
        </button>
        {CLINIC_GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => startGroup(g, true)}
            className="chip"
          >
            {CLINIC_GROUP_NAME[g]}
          </button>
        ))}
      </div>

      {!current ? (
        <section className="giay hien mt-6 flex max-w-4xl flex-col items-center gap-x-8 gap-y-3 p-6 sm:flex-row sm:p-8">
          <Art name="c-mung" className="h-44 w-auto" />
          <div>
            <h2 className="text-2xl">
              {firstTryRight === initialCount
                ? `Sửa đúng ngay cả ${initialCount} câu`
                : `Xong lượt luyện: đúng ngay ${firstTryRight} trên ${initialCount} câu`}
            </h2>
            <p className="mt-2 text-chu-phu">
              Những câu bạn sửa nhầm đã tự động xếp vào mục Ôn lại để gặp lại đúng lúc sắp quên.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="nut nut-chinh" onClick={() => startGroup(group, true)}>
                Luyện lượt mới
              </button>
              <Link href="/on-lai" className="nut nut-vien">
                Xem mục Ôn lại
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <div className="mt-6 flex items-end gap-10">
          <section key={at} className="giay cau-vao w-full max-w-3xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-chu-phu">
              <span className="font-semibold text-chu">
                {current.retried
                  ? `Sửa lại câu vừa nhầm (${at - initialCount + 1}/${queue.length - initialCount})`
                  : `Câu ${at + 1} / ${initialCount}`}
                {" · "}
                {CLINIC_GROUP_NAME[current.item.group]} ({current.item.level})
              </span>
              <span className="tabular-nums">Đúng ngay lần đầu: {firstTryRight}/{initialCount}</span>
            </div>

            <p className="mt-3 text-chu-phu">
              Ý cần diễn đạt: <strong className="font-semibold text-chu">{current.item.meaningVi}</strong>
            </p>

            {/* Bước 1: Bấm vào chỗ sai */}
            <div className="mt-5">
              <p className="text-sm font-bold text-chu">1. Bấm vào chỗ sai trong câu dưới đây:</p>
              <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Chọn chỗ sai trong câu">
                {current.item.segments.map((seg, idx) => {
                  const selected = pickedIndex === idx;
                  const isRealError = fixResult?.errorIndices.includes(idx) ?? false;
                  const wrongPick = fixResult !== null && selected && !isRealError;
                  return (
                    <button
                      key={`${seg}-${idx}`}
                      type="button"
                      disabled={busyFix || fixResult !== null}
                      aria-pressed={selected}
                      onClick={() => handlePickSegment(idx)}
                      lang="en"
                      className={
                        fixResult === null
                          ? "chip text-lg"
                          : isRealError
                            ? "chip bg-dung-nhat! text-dung! shadow-[inset_0_0_0_2px_var(--color-dung)]! text-lg font-bold"
                            : wrongPick
                              ? "chip bg-sai-nhat! text-sai! shadow-[inset_0_0_0_2px_var(--color-sai)]! text-lg"
                              : "chip text-lg opacity-75"
                      }
                    >
                      {seg}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bước 2: Sửa lại câu cho đúng */}
            {pickedIndex !== null && (
              <form
                className="mt-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  void submitFix(false);
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="o-sua-cau" className="text-sm font-bold text-chu">
                    2. Sửa lại câu này cho đúng (đã chọn “<span lang="en">{current.item.segments[pickedIndex]}</span>”):
                  </label>
                  {!fixResult && (
                    <button
                      type="button"
                      onClick={handleDropPickedWord}
                      className="noi text-sm"
                    >
                      Bỏ từ “<span lang="en">{current.item.segments[pickedIndex]}</span>” khỏi câu
                    </button>
                  )}
                </div>
                <input
                  id="o-sua-cau"
                  type="text"
                  lang="en"
                  autoComplete="off"
                  spellCheck={false}
                  disabled={!!fixResult || busyFix}
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  placeholder="Viết lại câu đã sửa…"
                  className="mt-2"
                />

                {fixError && (
                  <p role="alert" className="mt-3 font-semibold text-sai">
                    {fixError}{" "}
                    <button type="button" className="underline underline-offset-4" onClick={() => void submitFix(false)}>
                      Thử lại
                    </button>
                  </p>
                )}

                {!fixResult && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button type="submit" disabled={busyFix || !editedText.trim()} className="nut nut-chinh">
                      {busyFix ? "Đang chấm…" : "Kiểm tra câu sửa"}
                    </button>
                    <button type="button" disabled={busyFix} onClick={() => void submitFix(true)} className="nut nut-vien">
                      Chưa thấy lỗi, xem đáp án
                    </button>
                  </div>
                )}
              </form>
            )}

            {pickedIndex === null && !fixResult && (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="text-sm text-chu-phu">Hãy chạm vào một từ bị sai ở trên để mở ô sửa.</span>
                <button type="button" disabled={busyFix} onClick={() => void submitFix(true)} className="noi text-sm">
                  Xem đáp án
                </button>
              </div>
            )}

            {/* Phản hồi sau khi chấm câu sửa + câu tương tự để tự viết */}
            {fixResult && (
              <div className="hien mt-6 space-y-5 border-t border-ke pt-5" aria-live="polite">
                <p className={`flex items-center gap-2 font-semibold ${fixResult.ok ? "text-dung" : "text-sai"}`}>
                  <Icon name={fixResult.ok ? "check" : "cross"} className="size-5" />
                  {fixResult.ok
                    ? "Chính xác. Bạn tìm đúng chỗ sai và sửa rất gọn."
                    : fixResult.fixOk
                      ? "Câu bạn sửa đã đúng, nhưng chỗ sai gốc nằm ở từ được tô xanh ở trên."
                      : "Chưa đúng. Xem câu đúng và lý do bên dưới nhé."}
                </p>

                <div className="hop space-y-2.5 p-4">
                  <p className="text-sm font-semibold text-chu-phu">Câu đúng</p>
                  <p lang="en" className="text-xl font-bold text-dung">
                    {fixResult.correct}
                  </p>
                  {fixResult.accepted.length > 1 && (
                    <p className="text-sm text-chu-phu">
                      Cách viết đúng khác:{" "}
                      <span lang="en" className="font-semibold text-chu">
                        {fixResult.accepted.slice(1).join(" · ")}
                      </span>
                    </p>
                  )}
                  <p className="pt-1 text-sm font-semibold text-chu-phu">Vì sao người Việt hay sai chỗ này</p>
                  <p className="text-chu">{fixResult.whyVi}</p>
                  {fixResult.queuedReview && (
                    <p className="pt-1 text-sm text-chu-phu">
                      Đã thêm câu này vào{" "}
                      <Link href="/on-lai" className="noi">
                        mục Ôn lại
                      </Link>{" "}
                      để nhắc lại vào ngày mai.
                    </p>
                  )}
                </div>

                {/* Bước 3: Tự viết câu tương tự */}
                <div className="border-t border-ke pt-4">
                  <h2 className="text-lg font-bold text-chu">Tự viết một câu tương tự</h2>
                  <p className="mt-1 text-chu-phu">
                    Viết bằng tiếng Anh: <strong className="font-semibold text-chu">“{fixResult.practiceVi}”</strong>
                  </p>
                  <form
                    className="mt-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      void submitPractice(false);
                    }}
                  >
                    <label htmlFor="o-tu-viet-tuong-tu" className="sr-only">
                      Câu tiếng Anh tương tự của bạn
                    </label>
                    <input
                      id="o-tu-viet-tuong-tu"
                      type="text"
                      lang="en"
                      autoComplete="off"
                      spellCheck={false}
                      disabled={!!practiceResult || busyPractice}
                      value={practiceText}
                      onChange={(e) => setPracticeText(e.target.value)}
                      placeholder="Gõ câu tiếng Anh tương tự…"
                    />
                    {practiceError && (
                      <p role="alert" className="mt-2 font-semibold text-sai">
                        {practiceError}
                      </p>
                    )}
                    {!practiceResult && (
                      <div className="mt-3 flex flex-wrap gap-3">
                        <button type="submit" disabled={busyPractice || !practiceText.trim()} className="nut nut-vien">
                          {busyPractice ? "Đang chấm…" : "Chấm câu tự viết"}
                        </button>
                        <button type="button" disabled={busyPractice} onClick={() => void submitPractice(true)} className="noi text-sm">
                          Xem câu mẫu
                        </button>
                      </div>
                    )}
                  </form>

                  {practiceResult && (
                    <div className="hien mt-3 space-y-2 rounded-2xl bg-nen p-3.5" aria-live="polite">
                      <p className={`flex items-center gap-2 text-sm font-semibold ${practiceResult.ok ? "text-dung" : "text-sai"}`}>
                        <Icon name={practiceResult.ok ? "check" : "cross"} className="size-4" />
                        {practiceResult.ok ? "Viết chuẩn rồi!" : "Xem đối chiếu với câu mẫu:"}
                      </p>
                      <p lang="en" className="flex flex-wrap gap-x-1.5 gap-y-1 text-base">
                        {practiceResult.parts.map((p, i) =>
                          p.kind === "ok" ? (
                            <span key={i} className="font-semibold text-dung">{p.text}</span>
                          ) : p.kind === "wrong" ? (
                            <span key={i} className="inline-flex items-baseline gap-1">
                              <span className="text-sai line-through">{p.said}</span>
                              <span className="rounded bg-dung-nhat px-1 font-semibold text-dung">{p.text}</span>
                            </span>
                          ) : p.kind === "missing" ? (
                            <span key={i} className="cho-trong font-semibold text-cam-chu">{p.text}</span>
                          ) : (
                            <span key={i} className="text-sai line-through">{p.said}</span>
                          ),
                        )}
                      </p>
                      <p className="text-sm text-chu-phu">
                        Câu mẫu: <strong lang="en" className="text-chu">{practiceResult.sample}</strong>
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button type="button" onClick={handleNext} className="nut nut-chinh ml-auto">
                    {at + 1 < queue.length ? "Câu tiếp theo" : "Xem tổng kết"}
                  </button>
                </div>
              </div>
            )}
          </section>

          <div
            key={`${at}-${fixResult?.ok ?? "wait"}`}
            className={`hidden shrink-0 lg:block ${!fixResult ? "ngoi-vao" : fixResult.ok ? "gat-dau" : "nghieng-dau"}`}
            aria-hidden
          >
            <Art name={!fixResult ? "c-viet" : fixResult.ok ? "c-dung" : "c-thu-lai"} className="h-64 w-auto" />
          </div>
        </div>
      )}
    </div>
  );
}
