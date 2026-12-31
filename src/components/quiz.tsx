"use client";
import { useState } from "react";
import { Icon } from "@/components/ui.tsx";
import type { QuizQuestion, QuizResult } from "@/lib/media-progress.ts";
import { chime } from "@/lib/tieng.ts";
import { Art } from "./tranh.tsx";

/** Vài câu hỏi sau khi đọc truyện, nghe podcast hoặc xem video. `answer` chấm ở máy chủ rồi mới trả lời giải thích về. */
export function Quiz({ slug, title = "Bạn nghe được gì?", questions: list, initial, answer, redo }: {
  slug: string; title?: string; questions: QuizQuestion[]; initial: QuizResult[];
  answer: (slug: string, index: number, picked: number) => Promise<QuizResult[]>; redo: (slug: string) => Promise<void>;
}) {
  const [answers, setAnswers] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(initial.length);
  const [picked, setPicked] = useState<number>();
  const result = answers[index];
  const question = list[index];
  async function submit() {
    setBusy(true);
    setError(false);
    try {
      if (!question) {
        await redo(slug);
        setAnswers([]);
        setIndex(0);
      } else if (picked !== undefined) {
        const next = await answer(slug, index, picked);
        chime(next[index]?.picked === next[index]?.right ? "dung" : "sai");
        setAnswers(next);
      }
    } catch { setError(true); } finally { setBusy(false); }
  }
  function go() {
    setPicked(undefined); setIndex(index + 1);
    if (index + 1 === list.length) chime("xong");
  }
  const correct = result?.picked === result?.right;
  const right = answers.filter((r) => r.picked === r.right).length;
  return (
    <section className="giay to-giay relative mt-24">
      <Art name={!question ? "c-mung" : result ? (correct ? "c-dung" : "c-thu-lai") : "c-nghi"} className="pointer-events-none absolute bottom-[calc(100%-1.6rem)] right-4 -z-10 h-32 w-auto sm:right-10 sm:h-36" />
      <h2 className="text-2xl">{title}</h2>
      {question ? <>
        <p className="text-chu-phu">Câu {index + 1} trên {list.length}</p>
        <fieldset key={index} disabled={busy || !!result} className="cau-vao mt-4 grid gap-2.5">
          <legend lang="en" className="mb-4 text-xl font-semibold">{question.ask}</legend>
          {question.options.map((o, i) =>
            <label key={o} className="phim-chon" data-chu={"ABCD"[i]} data-khoa={result ? true : undefined} data-ket={result ? (result.right === i ? "dung" : result.picked === i ? "sai" : undefined) : undefined}>
              <input type="radio" name="choice" checked={(result?.picked ?? picked) === i} onChange={() => setPicked(i)} />
              <span lang="en" className="text-lg leading-snug">{o}</span>
            </label>)}
        </fieldset>
        {result && <div className="hien mt-5" role="status">
          <strong className={`flex items-center gap-2 font-to text-2xl ${correct ? "text-dung" : "text-sai"}`}>
            <Icon name={correct ? "check" : "cross"} className="size-7" />{correct ? "Đúng" : "Chưa đúng"}
          </strong>
          {!correct && <p lang="en" className="mt-1 text-lg font-semibold">{question.options[result.right]}</p>}
          <p className="mt-1">{result.why}</p>
        </div>}
      </> : <p className="mt-3 text-lg">Bạn trả lời đúng {right} trên {list.length} câu.</p>}
      {error && <p role="alert" className="mt-3 font-semibold text-sai">Chưa lưu được. Hãy thử lại.</p>}
      <button className={`nut mt-5 ${question ? "nut-chinh" : "nut-vien"}`} disabled={busy || (!!question && !result && picked === undefined)} onClick={result ? go : submit}>
        {busy ? "Đang lưu…" : error ? "Thử lại" : !question ? "Làm lại" : !result ? "Kiểm tra" : index + 1 === list.length ? "Xem kết quả" : "Câu tiếp theo"}
      </button>
    </section>
  );
}
