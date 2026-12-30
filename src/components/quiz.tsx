"use client";

import { useState } from "react";
import { Icon } from "@/components/ui.tsx";
import type { QuizQuestion, QuizResult } from "@/lib/media-progress.ts";

/** Vài câu hỏi sau khi nghe podcast hoặc xem video. `answer` chấm ở máy chủ rồi mới trả lời giải thích về. */
export function Quiz({ slug, questions: list, initial, answer, redo }: {
  slug: string; questions: QuizQuestion[]; initial: QuizResult[];
  answer: (slug: string, index: number, picked: number) => Promise<QuizResult[]>; redo: (slug: string) => Promise<void>;
}) {
  const [answers, setAnswers] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(initial.length);
  const result = answers[index];
  const question = list[index];
  const [picked, setPicked] = useState<number>();
  async function submit() {
    setBusy(true);
    setError(false);
    try {
      if (!question) {
        await redo(slug);
        setAnswers([]);
        setIndex(0);
      } else if (picked !== undefined) {
        setAnswers(await answer(slug, index, picked));
      }
    } catch { setError(true); } finally { setBusy(false); }
  }
  const correct = result?.picked === result?.right;
  return <section className="mt-8 rounded-khoi border border-ke bg-mat p-4 sm:p-8">
    <h2 className="text-2xl">Bạn nghe được gì?</h2>
    {question ? <>
      <p className="mt-3 text-chu-phu">Câu {index + 1} trên {list.length}</p>
      <fieldset key={index} disabled={busy || !!result} className="mt-2 grid gap-2">
        <legend lang="en" className="mb-4 text-xl font-semibold">{question.ask}</legend>
        {question.options.map((o, i) =>
          <label key={o} className="flex min-h-12 items-center gap-3 rounded-o border border-vien px-3 py-2 has-checked:bg-bang-nhat">
            <input type="radio" name="choice" checked={(result?.picked ?? picked) === i} onChange={() => setPicked(i)}/>
            <span lang="en">{o}</span>
          </label>)}
      </fieldset>
      {result && <div className="mt-4" role="status">
        <strong className={`flex items-center gap-2 ${correct ? "text-dung" : "text-sai"}`}>
          <Icon name={correct ? "check" : "cross"}/>{correct ? "Đúng" : "Chưa đúng"}
        </strong>
        {!correct && <p lang="en" className="mt-2 font-semibold">{question.options[result.right]}</p>}
        <p className="mt-2">{result.why}</p>
      </div>}
    </> : <p className="mt-4">Bạn trả lời đúng {answers.filter(r => r.picked === r.right).length} trên {list.length} câu.</p>}
    {error && <p role="alert">Chưa lưu được. Hãy thử lại.</p>}
    <button className="nut nut-chinh mt-5" disabled={busy || (!!question && !result && picked === undefined)}
      onClick={result ? () => { setPicked(undefined); setIndex(index + 1); } : submit}>
      {busy ? "Đang lưu…" : error ? "Thử lại" : !question ? "Làm lại" : !result ? "Kiểm tra" : index + 1 === list.length ? "Xem kết quả" : "Câu tiếp theo"}
    </button>
  </section>;
}
