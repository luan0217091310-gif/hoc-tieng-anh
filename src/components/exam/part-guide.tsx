"use client";
import { useState } from "react";
import type { Part } from "@content/types.ts";
import { partFamily } from "@/lib/exam.ts";
import { PART_DETAILS } from "@/lib/exam-guide.ts";
import { PART_NAME } from "@/lib/labels.ts";
import { Icon } from "../ui.tsx";

const STANDARD = { toeic: "Đề chuẩn ETS", vstep: "Đề chuẩn VSTEP (QĐ 729/QĐ-BGDĐT)", ielts: "Đề IELTS thật" };

export function PartGuideCard({ part, countInExam }: { part: Part; countInExam?: number }) {
  const info = PART_DETAILS[part];
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border-t border-ke pt-3 sm:col-span-2">
          <p className="text-sm font-semibold text-chu-phu">Thi cái gì</p>
          <p className="mt-1">{info.what}</p>
        </div>
        <div className="border-t border-ke pt-3">
          <p className="text-sm font-semibold text-chu-phu">Số câu</p>
          <p className="mt-1 tabular-nums">{countInExam !== undefined ? `${countInExam} câu trong đề này` : info.standardCount}{countInExam !== undefined && <span className="block text-sm text-chu-phu">{STANDARD[partFamily(part)]}: {info.standardCount}</span>}</p>
        </div>
        <div className="border-t border-ke pt-3">
          <p className="text-sm font-semibold text-chu-phu">Thời gian</p>
          <p className="mt-1">{info.time}</p>
        </div>
        <div className="border-t border-ke pt-3 sm:col-span-2">
          <p className="text-sm font-semibold text-chu-phu">Cách tính điểm</p>
          <p className="mt-1">{info.scoring}</p>
        </div>
      </div>

      <div className="grid gap-6 border-t border-ke pt-4 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-chu-phu">Cách làm từng bước</p>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5">
            {info.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
        <div>
          <p className="text-sm font-semibold text-chu-phu">Lỗi hay mắc</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            {info.pitfalls.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      </div>

      <div className="rounded-khoi border border-ke bg-nen p-4">
        <p className="text-sm font-semibold text-bang">Một câu mẫu đã làm</p>
        <p className="mt-1.5">{info.sample.prompt}</p>
        {info.sample.english && <p lang="en" className="mt-2 text-lg leading-snug">{info.sample.english}</p>}
        {info.sample.options && (
          <ul lang="en" className="mt-2 space-y-1 text-base text-chu-phu">
            {info.sample.options.map((o) => <li key={o}>{o}</li>)}
          </ul>
        )}
        <p className="mt-3 flex items-start gap-2 font-semibold text-dung">
          <Icon name="check" className="mt-1 size-5 shrink-0" />
          <span lang={/[À-ỹ]/.test(info.sample.answer) ? undefined : "en"} className="whitespace-pre-line">{info.sample.answer}</span>
        </p>
        <p className="mt-1.5 text-sm text-chu">{info.sample.why}</p>
      </div>
    </div>
  );
}

/** Bảng xem hướng dẫn tất cả các phần có trong đề thi (dùng ở màn chờ vào phòng thi). */
export function PartGuideTabs({ parts }: { parts: { part: Part; count: number }[] }) {
  const [selected, setSelected] = useState<Part>(parts[0]?.part ?? "p1");
  const current = parts.find((p) => p.part === selected) ?? parts[0];
  if (!current) return null;

  return (
    <section aria-labelledby="huong-dan-cac-phan" className="mt-8 rounded-khoi border border-ke bg-mat p-5 sm:p-6">
      <h3 id="huong-dan-cac-phan" className="text-lg">Hướng dẫn từng phần trong đề</h3>
      <p className="mt-1 text-sm text-chu-phu">Xem trước cấu trúc, thời gian, lỗi hay gặp và câu mẫu của từng phần.</p>
      {parts.length > 1 && (
        <div role="tablist" aria-label="Chọn phần xem hướng dẫn" className="mt-4 flex flex-wrap gap-2">
          {parts.map(({ part, count }) => {
            const active = part === current.part;
            return (
              <button key={part} type="button" role="tab" aria-selected={active} onClick={() => setSelected(part)}
                className={`min-h-11 rounded-o border px-3 text-sm font-semibold tabular-nums transition-colors ${active ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"}`}>
                {PART_NAME[part].split(":")[0]} ({count})
              </button>
            );
          })}
        </div>
      )}
      <div className="mt-5">
        <h4 className="text-lg font-bold">{PART_NAME[current.part]}</h4>
        <div className="mt-3"><PartGuideCard part={current.part} countInExam={current.count} /></div>
      </div>
    </section>
  );
}

/** Màn hướng dẫn hiện ngay trước mỗi phần mới ở chế độ Luyện có gợi ý. */
export function PartIntroScreen({ part, countInExam, onContinue }: { part: Part; countInExam: number; onContinue: () => void }) {
  return (
    <main className="khung max-w-3xl! flex-1 py-8 sm:py-12">
      <p className="text-sm font-semibold text-bang">Hướng dẫn trước khi làm phần này</p>
      <h2 className="mt-1 text-2xl sm:text-3xl">{PART_NAME[part]}</h2>
      <div className="mt-6 rounded-khoi border border-ke bg-mat p-5 sm:p-6">
        <PartGuideCard part={part} countInExam={countInExam} />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" autoFocus className="nut nut-chinh" onClick={onContinue}>Vào {PART_NAME[part].split(":")[0]}</button>
      </div>
    </main>
  );
}
