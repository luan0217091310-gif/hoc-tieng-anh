"use client";
import { useEffect } from "react";
import type { Part } from "@content/types.ts";
import type { RawAnswer, Step } from "@/lib/exam-store.ts";
import { PART_NAME } from "@/lib/labels.ts";

const LETTERS = [..."ABCDEFGHIJKL"];

export type SheetEntry = {
  number: number;
  key: string;
  part: Part;
  stepIndex: number;
  groupIndex: number;
  isChoice: boolean;
};

export function buildSheetEntries(steps: Step[]): SheetEntry[] {
  const list: SheetEntry[] = [];
  steps.forEach((step, stepIndex) => {
    step.groups.forEach((group, groupIndex) => {
      group.items.forEach((item, idx) => {
        list.push({
          number: group.from + idx,
          key: item.key,
          part: group.part,
          stepIndex,
          groupIndex,
          isChoice: item.kind === "choice" || item.kind === "hear",
        });
      });
    });
  });
  return list;
}

type Props = {
  open: boolean;
  onClose: () => void;
  entries: SheetEntry[];
  answers: Record<string, RawAnswer>;
  currentStepIndex: number;
  currentGroupIndex?: number;
  practice: boolean;
  canJumpTo: (entry: SheetEntry) => boolean;
  onJump: (entry: SheetEntry) => void;
};

/** Phiếu trả lời toàn bộ đề: hiện câu đã điền / còn trống, bấm để nhảy tới câu được phép. */
export function AnswerSheet({ open, onClose, entries, answers, currentStepIndex, currentGroupIndex, practice, canJumpTo, onJump }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filledCount = entries.filter((e) => {
    const v = answers[e.key];
    return v !== null && v !== undefined && v !== "";
  }).length;
  const byPart = [...Map.groupBy(entries, (e) => e.part)];

  return (
    <section role="region" aria-label="Phiếu trả lời" className="hien border-b-2 border-ke px-4 sm:px-6">
      <div className="max-h-[55dvh] overflow-y-auto py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl">Phiếu trả lời</h2>
            <p className="text-sm text-chu-phu tabular-nums">
              Đã điền {filledCount}/{entries.length} câu, còn trống {entries.length - filledCount} câu.
              {!practice && " Phần nghe đã qua không quay lại được."}
            </p>
          </div>
          <button type="button" className="noi min-h-11 px-2" onClick={onClose}>Đóng phiếu</button>
        </div>

        <div className="mt-4 space-y-4">
          {byPart.map(([part, list]) => (
            <div key={part}>
              <p className="font-semibold">{PART_NAME[part]}</p>
              <div className="mt-2 grid grid-cols-5 gap-2 sm:grid-cols-10 lg:grid-cols-[repeat(15,minmax(0,1fr))]">
                {list.map((entry) => {
                  const val = answers[entry.key];
                  const hasVal = val !== null && val !== undefined && val !== "";
                  const mark = !hasVal ? "—" : typeof val === "number" ? (LETTERS[val] ?? "✓") : "✓";
                  const active = entry.stepIndex === currentStepIndex && (currentGroupIndex === undefined || entry.groupIndex === currentGroupIndex);
                  const jumpable = canJumpTo(entry);
                  const base = `o-phieu ${active ? "dang-lam" : hasVal ? "da-to" : ""}`;
                  if (!jumpable) {
                    return (
                      <span key={entry.key} aria-label={`Câu ${entry.number}: ${hasVal ? `đã chọn ${mark}` : "chưa làm"}`} className={base}>
                        <span>{entry.number}</span><b>{mark}</b>
                      </span>
                    );
                  }
                  return (
                    <button key={entry.key} type="button" onClick={() => { onJump(entry); onClose(); }}
                      aria-label={`Tới câu ${entry.number}: ${hasVal ? `đã làm (${mark})` : "chưa làm"}`}
                      className={base}>
                      <span>{entry.number}</span><b>{mark}</b>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
