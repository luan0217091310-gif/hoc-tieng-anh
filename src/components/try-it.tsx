"use client";
import Link from "@/components/di.tsx";
import { useState } from "react";
import { Icon, Sentence } from "./ui.tsx";

const OPTIONS = ["learn", "learned", "learning"] as const;
const NOTES: Record<(typeof OPTIONS)[number], string> = {
  learn: "Đúng. “Every day” là việc lặp lại, nên dùng hiện tại đơn, và “I” đi với “learn” không thêm -s.",
  learned: "Chưa đúng. “Learned” là quá khứ, còn “every day” nói việc vẫn làm mỗi ngày. Thử “learn”.",
  learning: "Chưa đúng. “Learning” cần “am” đứng trước. Với “every day”, chỉ cần “learn”.",
};

export function TryIt() {
  const [picked, setPicked] = useState<(typeof OPTIONS)[number]>();
  return (
    <div className="mt-10 sm:mt-14">
      <p className="mb-3 text-white/85">Thử một câu:</p>
      <Sentence text="I ___ a little English every day." fill={picked} className="block text-3xl leading-snug sm:text-5xl sm:leading-tight" />
      <div className="mt-6 flex flex-wrap gap-3">
        {OPTIONS.map((o) => (
          <button key={o} type="button" lang="en" aria-pressed={picked === o} onClick={() => setPicked(o)}
            className="nut border-white/60 text-lg hover:bg-white/10 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-bang-dam">
            {o}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-5 flex min-h-20 max-w-xl gap-3 sm:min-h-14">
        {picked && <><Icon name={picked === "learn" ? "check" : "cross"} className="mt-0.5 size-6 text-phan" /><span>{NOTES[picked]}</span></>}
      </p>
      <Link href="/dang-ky" className="nut nut-phan mt-4">Tạo tài khoản để bắt đầu</Link>
    </div>
  );
}
