"use client";
import Link from "@/components/di.tsx";
import { useEffect, useRef, useState } from "react";
import { PLAYS } from "@/lib/labels.ts";
import type { PlayQuestion, Round, WordCard } from "@/lib/word-play.ts";
import { hasSound, playSound, SoundButton } from "../player/audio.tsx";
import { Icon } from "../ui.tsx";
import { Pic } from "./pic.tsx";

type Result = { right: boolean; card: WordCard };
const OFFLINE = "Chưa gửi được vì mất mạng. Bạn bấm lại khi có mạng.";

async function send<T>(body: object): Promise<{ data?: T; error?: string }> {
  try {
    const r = await fetch("/api/tu/choi", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await r.json();
    return r.ok ? { data } : { error: data.error };
  } catch { return { error: OFFLINE }; }
}

/** Một lượt luyện từ: hỏi hết các câu, câu sai hỏi lại ở cuối tới khi đúng. */
export function PlayRound({ round, back, next }: { round: Round; back: string; next: React.ReactNode }) {
  // Câu đã trả lời ở lần vào trước thì bỏ qua, câu sai còn nợ thì xếp xuống cuối.
  const [queue, setQueue] = useState(() => [...round.questions.filter((q) => round.done[q.id] === undefined), ...round.questions.filter((q) => round.done[q.id] === 0)]);
  const [fresh] = useState(() => queue.filter((q) => round.done[q.id] === undefined).length);
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(round.done);
  const [missed, setMissed] = useState<WordCard[]>([]);
  const total = round.questions.length;
  const answered = Object.values(done).filter((d) => d !== 0).length;

  const record = (id: string, r: Result) => {
    if (!r.right && done[id] === undefined) setMissed((m) => [...m, r.card]);
    setDone((d) => ({ ...d, [id]: d[id] === undefined ? (r.right ? 1 : 0) : r.right && d[id] === 0 ? 2 : d[id] }));
  };

  const over = round.boards ? round.questions.every((q) => done[q.id]) : at >= queue.length;
  const [left, setLeft] = useState(false);
  if (over && (left || !round.boards)) return <Finish total={total} first={Object.values(done).filter((d) => d === 1).length} missed={missed} back={back}>{next}</Finish>;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-ke bg-mat">
        <div className="khung flex min-h-16 items-center gap-4">
          <Link href={back} className="noi inline-flex min-h-11 items-center">Dừng</Link>
          <h1 className="min-w-0 flex-1 text-center text-base leading-snug">{round.title}<span className="block text-sm font-normal text-chu-phu">{PLAYS[round.play].name}</span></h1>
          <span className="tabular-nums text-chu-phu" aria-label={`Đã xong ${answered} trên ${total} từ`}>{answered}/{total}</span>
        </div>
        <div className="h-1.5 bg-nen" aria-hidden><div className="h-full bg-bang transition-[width] duration-200" style={{ width: `${(answered / total) * 100}%` }} /></div>
      </header>
      {round.boards
        ? <Match round={round} boards={round.boards} done={done} onResult={record} onLeave={() => setLeft(true)} />
        : <Ask key={at} q={queue[at]} again={at >= fresh} onResult={(r) => { record(queue[at].id, r); if (!r.right) setQueue((list) => [...list, list[at]]); }} onNext={() => setAt((n) => n + 1)} />}
    </div>
  );
}

const TASK: Record<PlayQuestion["mode"], string> = {
  hinh: "Từ nào đúng với hình?", nghe: "Bạn nghe thấy gì?", dien: "Từ nào hợp với chỗ trống?", go: "Viết từ tiếng Anh", chep: "Nghe rồi viết lại từ", ghep: "Nối từ với hình",
};

function Ask({ q, again, onResult, onNext }: { q: PlayQuestion; again: boolean; onResult: (r: Result) => void; onNext: () => void }) {
  const [given, setGiven] = useState("");
  const [result, setResult] = useState<Result>();
  const [hint, setHint] = useState<string>();
  const [error, setError] = useState<string>();
  const [sending, setSending] = useState(false);
  const next = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const typing = q.mode === "go" || q.mode === "chep";
  const drawn = !!q.options?.[0].pic;

  useEffect(() => {
    if (typing) input.current?.focus({ preventScroll: true });
    if (q.audio) return playSound({ audio: q.audio }, 1, () => {});
  }, [q, typing]);
  useEffect(() => { if (result) next.current?.focus({ preventScroll: true }); }, [result]);

  async function answer(value: string) {
    if (sending || result || !value.trim()) return;
    setGiven(value); setSending(true); setError(undefined);
    const { data, error } = await send<Result>({ id: q.id, answer: value });
    setSending(false);
    if (!data) { setError(error); return; }
    setResult(data); onResult(data);
    if (hasSound(data.card.sound) && !q.audio) playSound(data.card.sound, 1, () => {});
  }

  useEffect(() => {
    if (!q.options || result) return;
    const key = (e: KeyboardEvent) => { const o = q.options![Number(e.key) - 1]; if (o && !e.ctrlKey && !e.altKey && !e.metaKey) void answer(o.value); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  const isRight = (value: string) => !!result && (drawn ? value === String(result.card.pic) : q.mode === "nghe" ? value === result.card.meaning : value === result.card.word);

  return (
    <>
      <main className="hien khung max-w-3xl! flex-1 py-8 sm:py-12">
        <h2 className="text-xl">{TASK[q.mode]}{again && <span className="font-normal text-chu-phu"> Từ này gặp lại vì lúc nãy chưa đúng.</span>}</h2>
        <div className="mt-5">
          {(q.mode === "hinh" || q.mode === "go") && (q.pic ? <Pic id={q.pic} className="mx-auto size-52 rounded-khoi bg-mat p-3 sm:size-64" /> : <p className="text-3xl font-semibold">{q.meaning}</p>)}
          {q.mode === "go" && q.pic && <p className="mt-4 text-center text-xl font-semibold">{q.meaning}</p>}
          {q.mode === "dien" && (
            <>
              <p lang="en" className="text-3xl leading-snug sm:text-4xl sm:leading-snug">{q.sentence!.split("___")[0]}<span className="cho-trong">{result ? result.card.word : <><span className="sr-only">chỗ trống</span>&nbsp;</>}</span>{q.sentence!.split("___")[1]}</p>
              <p className="mt-3 text-lg text-chu-phu">{q.translation}</p>
            </>
          )}
          {q.audio && <p className="flex items-center gap-3"><SoundButton sound={{ audio: q.audio }} label="Nghe lại" />Nghe lại</p>}
        </div>

        {q.options && (
          <div className={`mt-6 grid gap-3 ${drawn ? "grid-cols-2 sm:grid-cols-4" : "sm:grid-cols-2"}`} role="group" aria-label="Các lựa chọn">
            {q.options.map((o, i) => {
              const right = isRight(o.value);
              const wrong = !!result && !right && given === o.value;
              return (
                <button key={o.value} type="button" disabled={sending || !!result} onClick={() => void answer(o.value)} aria-label={o.pic ? `Hình ${i + 1}` : undefined}
                  className={`relative flex min-h-14 items-center gap-3 rounded-khoi border-2 px-4 py-3 text-left text-lg ${drawn ? "justify-center" : ""} ${right ? "border-dung bg-dung-nhat font-semibold" : wrong ? "border-sai bg-sai-nhat" : "border-ke bg-mat enabled:hover:border-bang"}`}>
                  {o.pic ? <Pic id={o.pic} className="size-28" /> : <span lang={q.mode === "nghe" ? undefined : "en"} className="flex-1">{o.value}</span>}
                  {(right || wrong) && <span className={`${drawn ? "absolute right-2 top-2" : ""} ${right ? "text-dung" : "text-sai"}`}><Icon name={right ? "check" : "cross"} className="size-6" /><span className="sr-only">{right ? "Đúng" : "Chưa đúng"}</span></span>}
                </button>
              );
            })}
          </div>
        )}

        {q.mode === "hinh" && q.pic && !result && <Peek label="Gợi ý nghĩa">{q.meaning}</Peek>}

        {typing && (
          <form className="mt-6" onSubmit={(e) => { e.preventDefault(); void answer(given); }}>
            <label htmlFor="tu-viet" className="font-semibold">Từ của bạn <span className="font-normal text-chu-phu">({q.letters!.length > 1 ? `${q.letters!.length} chữ: ` : ""}{q.letters!.join(" + ")} chữ cái)</span></label>
            <input ref={input} id="tu-viet" lang="en" value={given} onChange={(e) => setGiven(e.target.value)} readOnly={!!result} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={60} className="mt-2 text-2xl!" />
            {!result && (hint
              ? <p className="mt-3">Gợi ý: <span lang="en" className="text-xl font-semibold tracking-widest">{hint}</span></p>
              : <button type="button" className="noi mt-2 min-h-11" onClick={async () => { const { data, error } = await send<{ hint: string }>({ id: q.id, hint: true }); if (data) setHint(data.hint); else setError(error); input.current?.focus(); }}>Gợi ý chữ đầu</button>)}
          </form>
        )}
      </main>

      <div className={`sticky bottom-0 bg-mat pb-[env(safe-area-inset-bottom)] shadow-day ${result ? `border-t-4 ${result.right ? "border-dung" : "border-sai"}` : "border-t border-ke"}`}>
        <div className="khung flex max-w-3xl! flex-wrap items-center gap-4 py-3">
          {error && <p role="alert" className="w-full font-semibold text-sai">{error}</p>}
          {result ? (
            <>
              <div className="hien min-w-0 flex-1 basis-64" aria-live="polite">
                <p className={`flex items-center gap-2 font-bold ${result.right ? "text-dung" : "text-sai"}`}><Icon name={result.right ? "check" : "cross"} className="size-6" />{result.right ? "Đúng" : "Chưa đúng"}</p>
                <Answer card={result.card} />
              </div>
              <button ref={next} type="button" className="nut nut-chinh w-full sm:w-auto" onClick={onNext}>Tiếp</button>
            </>
          ) : typing ? <button type="button" className="nut nut-chinh ml-auto w-full sm:w-auto" disabled={sending || !given.trim()} onClick={() => void answer(given)}>Kiểm tra</button>
            : <p className="text-chu-phu">{sending ? "Đang xem…" : "Chọn một ô ở trên."}</p>}
        </div>
      </div>
    </>
  );
}

function Peek({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return open ? <p className="mt-4">Nghĩa là: <strong>{children}</strong></p> : <button type="button" className="noi mt-3 min-h-11" onClick={() => setOpen(true)}>{label}</button>;
}

function Answer({ card, translated }: { card: WordCard; translated?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      {card.pic && <Pic id={card.pic} className="size-16" />}
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3"><strong lang="en" className="text-xl">{card.word}</strong>{card.ipa && <span className="text-chu-phu">{card.ipa}</span>}<span>{card.meaning}</span><SoundButton sound={card.sound} label={`Nghe từ ${card.word}`} /></p>
        {card.example && <p lang="en" className="leading-snug">{card.example.replaceAll("*", "")}</p>}
        {translated && card.translation && <p className="leading-snug text-chu-phu">{card.translation}</p>}
      </div>
    </div>
  );
}

/** Bàn ghép cặp: chọn một từ rồi chọn hình của nó, thứ tự nào cũng được. */
function Match({ round, boards, done, onResult, onLeave }: { round: Round; boards: string[][]; done: Round["done"]; onResult: (id: string, r: Result) => void; onLeave: () => void }) {
  const size = Math.max(...boards.map((b) => b.length));
  const start = boards.findIndex((_, i) => round.questions.slice(i * size, (i + 1) * size).some((q) => !done[q.id]));
  const [at, setAt] = useState(Math.max(0, start));
  const [word, setWord] = useState<string>();
  const [target, setTarget] = useState<string>();
  const [paired, setPaired] = useState<Record<string, WordCard>>({});
  const [miss, setMiss] = useState<{ id: string; word: string }>();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const questions = round.questions.slice(at * size, (at + 1) * size);
  const used = new Set(Object.values(paired).map((c) => c.word));
  // Vào lại giữa bàn: cặp đã nối ở lần trước không gửi lại từ, nên nối lại cả bàn cho dễ nhìn.
  const complete = questions.every((q) => paired[q.id]);

  async function tryPair(id: string, w: string) {
    setSending(true); setError(undefined); setMiss(undefined);
    const { data, error } = await send<Result>({ id, answer: w });
    setSending(false); setWord(undefined); setTarget(undefined);
    if (!data) { setError(error); return; }
    onResult(id, data);
    if (data.right) { setPaired((p) => ({ ...p, [id]: data.card })); playSound(data.card.sound, 1, () => {}); } else setMiss({ id, word: w });
  }
  const chooseWord = (w: string) => { setMiss(undefined); if (target) void tryPair(target, w); else setWord(w === word ? undefined : w); };
  const chooseTarget = (id: string) => { setMiss(undefined); if (word) void tryPair(id, word); else setTarget(id === target ? undefined : id); };
  const box = (on: boolean, ok: boolean, bad: boolean) => `rounded-khoi border-2 ${ok ? "border-dung bg-dung-nhat" : bad ? "border-sai bg-sai-nhat" : on ? "border-bang bg-bang-nhat" : "border-ke bg-mat enabled:hover:border-bang"}`;

  return (
    <>
      <main className="khung max-w-3xl! flex-1 py-6 sm:py-10">
        <h2 className="text-xl">Nối từ với hình{boards.length > 1 && <span className="font-normal text-chu-phu">, bàn {at + 1}/{boards.length}</span>}</h2>
        <div key={at} className="hien mt-4 grid grid-cols-2 gap-3 sm:gap-8">
          <div className="grid auto-rows-fr gap-3" role="group" aria-label="Các từ">
            {boards[at].map((w) => (
              <button key={w} type="button" lang="en" aria-pressed={word === w} disabled={sending || used.has(w)} onClick={() => chooseWord(w)}
                className={`flex min-h-14 items-center justify-between gap-2 px-3 text-left text-lg font-semibold ${box(word === w, used.has(w), miss?.word === w)}`}>
                <span className="min-w-0 [overflow-wrap:anywhere]">{w}</span>{used.has(w) && <span className="text-dung"><Icon name="check" /><span className="sr-only">đã nối</span></span>}
              </button>
            ))}
          </div>
          <div className="grid auto-rows-fr gap-3" role="group" aria-label="Các hình">
            {questions.map((q, i) => (
              <button key={q.id} type="button" aria-pressed={target === q.id} disabled={sending || !!paired[q.id]} onClick={() => chooseTarget(q.id)} aria-label={q.pic ? `Hình ${i + 1}: ${q.meaning}` : undefined}
                className={`flex min-h-20 items-center justify-center gap-2 px-2 py-1 ${box(target === q.id, !!paired[q.id], miss?.id === q.id)}`}>
                {q.pic ? <Pic id={q.pic} className="size-18 sm:size-20" /> : <span className="text-lg font-semibold leading-snug">{q.meaning}</span>}
                {paired[q.id] && <span lang="en" className="hidden text-lg sm:inline">{paired[q.id].word}</span>}
              </button>
            ))}
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] shadow-day">
        <div className="khung flex min-h-18 max-w-3xl! flex-wrap items-center gap-4 py-3">
          <p className={`flex-1 ${error || miss ? "font-semibold text-sai" : "text-chu-phu"}`} role="status">
            {error ?? (miss ? "Chưa khớp, thử cặp khác nhé." : complete ? "Xong bàn này." : word || target ? `Giờ chọn ${word ? "hình" : "từ"} đi cùng.` : "Chọn một từ, rồi chọn hình của nó.")}
          </p>
          {complete && <button type="button" autoFocus className="nut nut-chinh" onClick={() => { if (at + 1 < boards.length) { setAt(at + 1); setMiss(undefined); } else onLeave(); }}>{at + 1 < boards.length ? "Bàn tiếp theo" : "Xem kết quả"}</button>}
        </div>
      </div>
    </>
  );
}

function Finish({ total, first, missed, back, children }: { total: number; first: number; missed: WordCard[]; back: string; children: React.ReactNode }) {
  return (
    <main className="khung max-w-3xl! py-12 sm:py-16">
      <h1 className="text-3xl">{first === total ? `Đúng cả ${total} từ ngay lần đầu` : `Xong lượt này, đúng ngay ${first} trên ${total} từ`}</h1>
      <p className="mt-3 text-lg">Các từ này đã vào lịch ôn. Từ nào chưa đúng thì ngày mai gặp lại.</p>
      <div className="mt-6 flex flex-wrap gap-3">{children}<Link href={back} className="nut nut-vien">Về chủ đề</Link></div>
      {missed.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl">Xem lại {missed.length} từ</h2>
          <ul className="danh-sach mt-2">{missed.map((c) => <li key={c.word} className="py-3"><Answer card={c} translated /></li>)}</ul>
        </section>
      )}
    </main>
  );
}
