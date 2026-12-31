"use client";
import { useRef, useState } from "react";
import type { DiaryPrompt } from "@content/nhat-ky.ts";
import { removeDiaryAction } from "@/lib/actions.ts";
import { WRITING } from "@/lib/labels.ts";
import type { Lines } from "@/lib/nhat-ky.ts";
import type { Review } from "@/lib/rules.ts";
import { chime } from "@/lib/tieng.ts";
import { Board } from "../bang.tsx";
import Link from "../di.tsx";
import { Door, StudyBar, StudyTop } from "../khung-hoc.tsx";
import { ReviewView } from "../player/review.tsx";
import { Submit } from "../submit.tsx";
import { Icon } from "../ui.tsx";
import { SAVE_NOTE, useDraft } from "./nhap.ts";

type Value = { id: string; prompt: string; lines: Lines; done: boolean };
const body = ({ id, prompt, lines }: Value, viec: string) => ({ viec, id, prompt, lines });

export function DiaryEditor({ who, page, at, prompts }: { who: string; page: Value; at: number; /** Gợi ý của trang này đứng đầu, rồi tới các gợi ý chưa dùng. */ prompts: DiaryPrompt[] }) {
  const { value, change, send, state, settle } = useDraft(page, { key: `nhat-ky:${who}:${page.id}`, at, url: "/api/nhat-ky", body });
  const [checked, setChecked] = useState<{ part: string; review: Review } | null>(null);
  const [kept, setKept] = useState(false), [busy, setBusy] = useState(false), advice = useRef<HTMLDivElement>(null);
  const spot = Math.max(0, prompts.findIndex((p) => p.id === value.prompt)), prompt = prompts[spot];
  const filled = value.lines.filter((l) => l.trim()).length, part = JSON.stringify(value.lines);
  const write = (i: number, text: string) => change((v) => ({ ...v, lines: v.lines.with(i, text) as Lines }));

  async function look() {
    setBusy(true);
    const reply = await send("do");
    setBusy(false);
    if (reply) { setChecked({ part, review: reply.review as Review }); requestAnimationFrame(() => advice.current?.scrollIntoView({ block: "nearest" })); }
  }
  async function keep() {
    setBusy(true);
    const reply = await send("cat");
    setBusy(false);
    if (reply) { settle({ ...value, done: true }, reply.at); setKept(true); chime("dung"); scrollTo({ top: 0 }); }
  }

  if (kept)
    return (
      <main className="pb-16">
        <Board art="c-ghi-chu" title="Đã cất vào sổ" actions={<>
          <Link href="/nhat-ky" className="nut nut-phan nut-to">Mở sổ nhật ký</Link>
          <a href="/nhat-ky/viet" className="noi inline-flex min-h-11 items-center text-white!">Viết trang khác</a>
        </>}>
          <p lang="en" className="space-y-1.5 [overflow-wrap:anywhere]">{value.lines.filter((l) => l.trim()).map((l, i) => <span key={i} className="block">{l}</span>)}</p>
        </Board>
      </main>
    );

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Door />
      <StudyTop back="/nhat-ky" stopHint="Chữ đang viết được lưu, vào lại vẫn còn" title={WRITING.diary} place={`${filled}/3 câu`} done={filled} total={3} />
      <main className="khung max-w-3xl! flex-1 py-6 sm:py-8">
        <section className="giay to-giay cau-vao space-y-6 sm:p-8!">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
            <h2 className="text-2xl sm:text-3xl">{prompt.title}</h2>
            {!value.done && prompts.length > 1 && <button type="button" className="noi inline-flex min-h-11 items-center gap-1.5" onClick={() => change((v) => ({ ...v, prompt: prompts[(spot + 1) % prompts.length].id }))}><Icon name="replay" />Đổi gợi ý</button>}
          </div>
          {!value.lines[0].trim() && <p>Chưa biết bắt đầu ra sao? <button type="button" lang="en" className="chip ml-1 text-left" onClick={() => write(0, `${prompt.start} `)}>{prompt.start} …</button></p>}
          {prompt.asks.map((ask, i) => (
            <label key={i} className="block"><span className="mb-1.5 block font-semibold">{i + 1}. {ask}</span>
              <textarea lang="en" rows={1} maxLength={400} value={value.lines[i]} readOnly={busy} onChange={(e) => write(i, e.target.value)} autoCapitalize="sentences" autoCorrect="off" autoComplete="off" spellCheck={false} className="field-sizing-content text-lg! leading-relaxed" style={{ minHeight: "calc(1lh + 1.5rem)" }} />
            </label>
          ))}
          {checked && <div ref={advice} className="scroll-mb-36 scroll-mt-28"><ReviewView review={checked.review} title={checked.part === part ? "Chỗ nên xem lại" : "Góp ý cho bản vừa rồi"} /></div>}
        </section>
      </main>
      <StudyBar>
        {state && state !== "luu" && <p role="alert" className="w-full font-semibold text-sai">{SAVE_NOTE[state]}</p>}
        <span role="status" className="text-sm text-chu-phu">{state === "luu" ? SAVE_NOTE.luu : ""}</span>
        <span className="ml-auto flex flex-wrap justify-end gap-3">
          <button type="button" className="nut nut-vien" disabled={busy || !filled || checked?.part === part} onClick={() => void look()}>{checked ? "Dò lại" : "Dò lỗi"}</button>
          <button type="button" className="nut nut-chinh" disabled={busy || !filled} onClick={() => void keep()}>{value.done ? "Lưu lại" : "Cất vào sổ"}</button>
        </span>
      </StudyBar>
    </div>
  );
}

/** Xóa một trang: hỏi lại một lần ngay tại chỗ, tiêu điểm đứng ở nút giữ lại. */
export function RemovePage({ id, title }: { id: string; title: string }) {
  const [asking, setAsking] = useState(false);
  if (!asking) return <button type="button" className="noi min-h-11" aria-label={`Xóa trang ${title}`} onClick={() => setAsking(true)}>Xóa</button>;
  return (
    <form action={removeDiaryAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <span>Xóa rồi không lấy lại được.</span>
      <button type="button" autoFocus className="nut nut-vien" onClick={() => setAsking(false)}>Giữ lại</button>
      <Submit className="nut nut-vien text-sai!" waiting="Đang xóa…">Xóa hẳn</Submit>
    </form>
  );
}
