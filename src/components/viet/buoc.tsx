"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { framed, seed, STEPS, type StepTexts } from "@/lib/ghep-cau.ts";
import { STEP_NAME, WRITING } from "@/lib/labels.ts";
import type { Review } from "@/lib/rules.ts";
import { chime } from "@/lib/tieng.ts";
import type { OpenLesson, StepResult } from "@/lib/viet-buoc.ts";
import { Board } from "../bang.tsx";
import Link from "../di.tsx";
import { Door, StudyBar, StudyTop } from "../khung-hoc.tsx";
import { ReviewView } from "../player/review.tsx";
import { Paper } from "../tranh.tsx";
import { Sentence } from "../ui.tsx";
import { Growing } from "./manh.tsx";
import { SAVE_NOTE, useDraft } from "./nhap.ts";

type Value = { step: number; texts: StepTexts };
const body = ({ step, texts }: Value, viec: string) => ({ viec, step: Math.min(step, STEPS), texts });
/** Phần chữ của riêng một bước, để biết bản đang hiện đã được dò chưa. */
const partOf = ({ step, texts }: Value) => JSON.stringify(step === 1 ? texts.gaps : step === 2 ? texts.join : step === 3 ? texts.topic : texts.para);

type Props = { who: string; lesson: OpenLesson; first: Value; at: number; result?: StepResult; next: { id: string; title: string } | null };

export function StepWriter({ who, lesson, first, at, result: loaded, next }: Props) {
  const { value, change, send, state, settle } = useDraft(first, { key: `viet-buoc:${who}:${lesson.id}`, at, url: `/api/viet-buoc/${lesson.id}`, body });
  const [checked, setChecked] = useState<{ part: string; review: Review } | null>(null);
  const [fresh, setFresh] = useState<StepResult>();
  const [busy, setBusy] = useState(false);
  const router = useRouter(), head = useRef<HTMLHeadingElement>(null), advice = useRef<HTMLDivElement>(null), moved = useRef(false);
  const { step, texts } = value, finished = step > STEPS, result = fresh ?? loaded;
  const lines = framed(lesson, texts.gaps);

  // Quay lại bằng nút lùi của trình duyệt sau khi đã nộp: xin lại trang để có bài mẫu.
  useEffect(() => { if (finished && !result) router.refresh(); }, [finished, result, router]);
  useEffect(() => { if (moved.current) { head.current?.focus({ preventScroll: true }); scrollTo({ top: 0 }); } moved.current = true; }, [step]);

  const write = (part: Partial<StepTexts>) => change((v) => ({ ...v, texts: { ...v.texts, ...part } }));
  function go(to: number) { setChecked(null); change((v) => ({ step: to, texts: seed(to, lesson, v.texts) })); void send(); }
  async function look() {
    setBusy(true);
    const part = partOf(value), reply = await send("do");
    setBusy(false);
    if (reply) { setChecked({ part, review: reply.review as Review }); requestAnimationFrame(() => advice.current?.scrollIntoView({ block: "nearest" })); }
  }
  async function submit() {
    setBusy(true);
    const reply = await send("nop");
    setBusy(false);
    if (!reply) return;
    setFresh(reply.result as StepResult); settle({ step: STEPS + 1, texts }, reply.at); setChecked(null); chime("xong");
  }
  async function reopen() {
    setBusy(true);
    const reply = await send("mo");
    setBusy(false);
    if (reply) { setFresh(undefined); settle({ step: STEPS, texts }, reply.at); }
  }

  if (finished)
    return (
      <main className="pb-16">
        <Board art="c-viet" title={fresh ? "Bạn vừa viết xong một đoạn văn" : lesson.title} actions={<>
          <Link href={next ? `/viet-tung-buoc/${next.id}` : "/viet-tung-buoc"} className="nut nut-phan nut-to">{next ? "Viết bài tiếp theo" : "Xem các bài khác"}</Link>
          {next && <Link href="/viet-tung-buoc" className="noi inline-flex min-h-11 items-center text-white!">Các bài khác</Link>}
        </>}>
          <p>{fresh ? `${lesson.title}, ${fresh.review.words} chữ. Từng câu một, giờ đã thành cả đoạn.` : `Đoạn bạn đã nộp${result ? `, ${result.review.words} chữ` : ""}. Muốn viết hay hơn thì mở ra sửa tiếp.`}</p>
        </Board>
        <div className="khung mt-10 grid max-w-5xl! items-start gap-7 lg:grid-cols-2">
          <Paper title="Đoạn của bạn" action={<button type="button" className="noi min-h-11" disabled={busy} onClick={() => void reopen()}>Sửa đoạn này</button>}>
            <p lang="en" className="mt-2 whitespace-pre-line text-lg leading-relaxed [overflow-wrap:anywhere]">{texts.para}</p>
            {result && <div className="mt-6"><ReviewView review={result.review} title="Góp ý sau khi nộp" /></div>}
            {state && state !== "luu" && <p role="alert" className="mt-3 font-semibold text-sai">{SAVE_NOTE[state]}</p>}
          </Paper>
          {result && <Paper title="Một bài mẫu để so" note="Bài của bạn không cần giống. Xem người ta nối ý ra sao.">
            <p lang="en" className="mt-3 text-lg leading-relaxed">{result.model}</p>
            <p className="hop mt-5 px-4 py-3">{result.note}</p>
          </Paper>}
        </div>
      </main>
    );

  const part = partOf(value), isFresh = checked?.part === part;
  const clean = isFresh && checked.review.notes.length === 0 && checked.review.points.every((p) => p.ok || p.maybe);
  const empty = step === 1 ? texts.gaps.some((g) => !g.trim()) : !(step === 2 ? texts.join : step === 3 ? texts.topic : texts.para).trim();
  const onward = step < STEPS ? `Sang bước ${step + 1}` : "Nộp đoạn này";
  const forward = () => (step < STEPS ? go(step + 1) : void submit());
  const area = "field-sizing-content text-lg! leading-relaxed";
  const box = { lang: "en", readOnly: busy, autoCapitalize: "sentences", autoCorrect: "off", autoComplete: "off", spellCheck: false } as const;

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Door />
      <StudyTop back="/viet-tung-buoc" stopHint="Chữ đang viết được lưu, vào lại đúng bước này" title={lesson.title} note={WRITING.steps} place={`Bước ${step}/${STEPS}`} done={step - 1} total={STEPS} />
      <main className="khung grid max-w-[71rem]! flex-1 content-start items-start gap-6 py-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section key={step} className="giay to-giay cau-vao space-y-6 sm:p-8!">
          <div>
            <h2 ref={head} tabIndex={-1} className="text-2xl outline-none! sm:text-3xl">{STEP_NAME[step - 1]}</h2>
            <p className="mt-1 text-chu-phu sm:text-lg">{[
              "Điền tiếp vào chỗ trống. Chưa nghĩ ra thì bấm một gợi ý rồi sửa lại cho đúng với bạn.",
              lesson.link.how,
              "Viết câu đầu tiên của đoạn, báo cho người đọc biết cả đoạn nói về gì.",
              lesson.add,
            ][step - 1]}</p>
          </div>

          {step === 1 && <ol className="space-y-8">{lesson.frames.map((f, i) => (
            <li key={f.text}>
              <p className="text-xl leading-relaxed [overflow-wrap:anywhere] sm:text-2xl"><Sentence text={f.text} fill={texts.gaps[i].trim() || undefined} /></p>
              <label className="mt-3 block"><span className="mb-1.5 block font-semibold">{f.ask}</span>
                <input {...box} autoCapitalize="none" type="text" maxLength={120} value={texts.gaps[i]} onChange={(e) => write({ gaps: texts.gaps.with(i, e.target.value) as StepTexts["gaps"] })} className="w-full text-lg!" />
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label={`Gợi ý cho câu ${i + 1}`}>
                {f.tries.map((t) => <button key={t} type="button" lang="en" className="chip text-left" aria-pressed={texts.gaps[i] === t} onClick={() => write({ gaps: texts.gaps.with(i, t) as StepTexts["gaps"] })}>{t}</button>)}
              </div>
            </li>
          ))}</ol>}

          {step === 2 && <>
            <div className="grid gap-3 sm:grid-cols-2">{lines.slice(0, 2).map((l, i) => <p key={i} className="hop px-4 py-3"><span className="block text-sm text-chu-phu">Câu {i + 1}</span><span lang="en" className="text-lg [overflow-wrap:anywhere]">{l}</span></p>)}</div>
            <label className="block"><span className="mb-1.5 block font-semibold">Viết lại thành một câu có {lesson.link.words.map((w, i) => <span key={w}>{i > 0 && " hoặc "}“<span lang="en">{w}</span>”</span>)}</span>
              <textarea {...box} rows={2} maxLength={600} value={texts.join} onChange={(e) => write({ join: e.target.value })} className={area} style={{ minHeight: "calc(3lh + 1.5rem)" }} />
            </label>
          </>}

          {step === 3 && <>
            <div className="hop px-4 py-3"><p className="text-sm text-chu-phu">Các câu sẽ đứng sau nó</p><p lang="en" className="mt-0.5 text-lg [overflow-wrap:anywhere]">{texts.join} {lines[2]}</p></div>
            <div role="group" aria-label="Cách mở đầu"><p className="mb-2 font-semibold">Bí thì mở đầu bằng</p><div className="flex flex-wrap gap-2">{lesson.openers.map((o) => <button key={o} type="button" lang="en" className="chip text-left" onClick={() => write({ topic: o })}>{o}</button>)}</div></div>
            <label className="block"><span className="mb-1.5 block font-semibold">Câu chủ đề của bạn</span>
              <textarea {...box} rows={2} maxLength={400} value={texts.topic} onChange={(e) => write({ topic: e.target.value })} className={area} style={{ minHeight: "calc(2lh + 1.5rem)" }} />
            </label>
          </>}

          {step === 4 && <label className="block"><span className="mb-1.5 block font-semibold">Cả đoạn, sửa thoải mái</span>
            <textarea {...box} rows={7} maxLength={3000} value={texts.para} onChange={(e) => write({ para: e.target.value })} className={area} style={{ minHeight: "calc(7lh + 1.5rem)" }} />
          </label>}

          {checked && <div ref={advice} className="scroll-mb-36 scroll-mt-28"><ReviewView review={checked.review} title={isFresh ? (clean ? "Dò xong bước này" : "Tự sửa trước đã") : "Góp ý cho bản vừa rồi"} /></div>}
          {checked && !clean && step === STEPS && <p>Cách sửa và bài mẫu mở ra sau khi nộp.</p>}
        </section>
        <Growing step={step} texts={texts} lines={lines} />
      </main>
      <StudyBar wide>
        {state && state !== "luu" && <p role="alert" className="w-full font-semibold text-sai">{SAVE_NOTE[state]}</p>}
        {step > 1 && <button type="button" className="noi min-h-11" disabled={busy} onClick={() => go(step - 1)}>Bước {step - 1}</button>}
        <span role="status" className="text-sm text-chu-phu">{state === "luu" ? SAVE_NOTE.luu : ""}</span>
        <span className="ml-auto flex flex-wrap justify-end gap-3">
          {checked && !clean && <button type="button" className={`nut ${isFresh ? "nut-chinh" : "nut-vien"}`} disabled={busy || empty} onClick={forward}>{onward}</button>}
          {!isFresh && <button type="button" className="nut nut-chinh" disabled={busy || empty} onClick={() => void look()}>{checked ? "Dò lại" : "Dò lỗi"}</button>}
          {clean && <button type="button" className="nut nut-chinh" disabled={busy} onClick={forward}>{onward}</button>}
        </span>
      </StudyBar>
    </div>
  );
}
