import type { ClientItem, Reveal } from "@/lib/study.ts";
import { Tap } from "../reader.tsx";
import { Icon } from "../ui.tsx";
import { StudyBar } from "../khung-hoc.tsx";
import { hasSound, SoundButton } from "./audio.tsx";
import { Picked } from "@/components/ban-chon.tsx";
import { BarBuddy, type Mood } from "./buddy.tsx";

export const isOpenKind = (item: ClientItem) => item.kind === "speak" || item.kind === "compose" || item.kind === "talk";

export function Marks({ marks }: { marks: NonNullable<Reveal["marks"]> }) {
  return marks.map((m, i) => (
    <span key={i}>{m.ok ? m.text : <mark className="bg-sai-nhat text-sai underline decoration-2 underline-offset-4">{m.text}</mark>} </span>
  ));
}

export const SPEAKER = { W: "Nữ", BW: "Nữ", M: "Nam", BM: "Nam" } as const;

function titleOf(reveal: Reveal, item: ClientItem, gaveUp: boolean) {
  if (isOpenKind(item) && reveal.review)
    return reveal.correct === null ? "Đã nộp. Góp ý ở ngay phía trên" : reveal.correct ? "Đạt yêu cầu của đề" : "Chưa đủ ý, xem góp ý phía trên";
  if (reveal.correct === null) return "Đã bỏ qua, không tính điểm";
  if (gaveUp) return "Đáp án đây, câu này sẽ gặp lại";
  return reveal.correct ? "Đúng" : reveal.near ? "Chưa đúng, chỉ còn lệch một chữ" : "Chưa đúng";
}

/** Vì sao câu người học chọn chưa đúng; các câu còn lại nằm sau một cú bấm. */
function WhyNot({ why, texts, picked }: { why: (string | null)[]; texts: string[]; picked?: number }) {
  const mine = picked === undefined ? null : why[picked];
  const rest = why.flatMap((reason, i) => (reason && i !== picked ? [{ text: texts[i], reason }] : []));
  return (
    <>
      {mine && <Picked lead="Bạn chọn" text={texts[picked!]} why={mine} />}
      {rest.length > 0 && (
        <details>
          <summary className="noi inline-flex min-h-11 items-center">{mine ? "Vì sao câu còn lại cũng sai" : "Vì sao các câu kia sai"}</summary>
          <dl className="space-y-2">
            {rest.map((r) => <div key={r.text}><dt lang="en" className="text-lg font-semibold">{r.text}</dt><dd>{r.reason}</dd></div>)}
          </dl>
        </details>
      )}
    </>
  );
}

export function Feedback({ reveal, item, picked, gaveUp, wide, mood, children }: { reveal: Reveal; item: ClientItem; picked?: number; gaveUp: boolean; wide: boolean; mood: Mood; children: React.ReactNode }) {
  const open = isOpenKind(item);
  const neutral = reveal.correct === null || gaveUp;
  const others = open ? [] : (reveal.answers ?? []).slice(1, 4);
  const picking = item.kind === "choice" || item.kind === "hear";
  const showAnswer = !open && item.kind !== "read" && reveal.answers && !(picking && reveal.correct);
  return (
    <StudyBar wide={wide} tone={neutral ? "thuong" : reveal.correct ? "dung" : "sai"} className="hien relative flex-col items-stretch! gap-4 py-4! sm:flex-row sm:items-end! sm:gap-8">
      <BarBuddy {...mood} always={wide} />
        <div className="max-h-[42dvh] min-w-0 flex-1 space-y-2 overflow-y-auto" aria-live="polite">
          <p className={`flex items-center gap-2 font-to text-2xl font-extrabold ${neutral ? "text-bang" : reveal.correct ? "text-dung" : "text-sai"}`}>
            {!neutral && <Icon name={reveal.correct ? "check" : "cross"} className="size-7" />}{titleOf(reveal, item, gaveUp)}
          </p>
          {showAnswer && (
            <p lang="en" className="text-xl leading-snug">
              {item.kind === "hear" && `${item.options![reveal.correctIndex!]}. `}{reveal.marks && !reveal.correct && !gaveUp && item.kind === "dictation" ? <Marks marks={reveal.marks} /> : <Tap text={reveal.answers![0]} />}
            </p>
          )}
          {others.length > 0 && <p>Cũng đúng: {others.map((a, i) => <span key={a}>{i > 0 && " "}<span lang="en">{a}</span></span>)}</p>}
          {item.kind === "dictation" && !reveal.correct && !gaveUp && <p>Chữ gạch đỏ là chữ bạn viết thiếu hoặc khác.</p>}
          {item.kind === "read" && !reveal.correct && !neutral && <p>Chữ gạch đỏ là chữ máy chưa nghe ra. Nghe lại câu mẫu rồi để ý các chữ đó.</p>}
          {!open && <p>{reveal.explain}</p>}
          {reveal.why && <WhyNot why={reveal.why} texts={reveal.heardOptions ?? item.options!} picked={gaveUp ? undefined : picked} />}
          {reveal.model && item.kind === "say" && hasSound(reveal.model) && <p className="flex items-center gap-3"><SoundButton sound={reveal.model} label="Nghe câu mẫu" />Nghe câu mẫu</p>}
          {reveal.transcript && (
            <details open={item.kind === "hear"}>
              <summary className="noi inline-flex min-h-11 items-center">Xem lời thoại</summary>
              <div className="space-y-1">
                {reveal.transcript.map(([voice, text], i) => <p key={i}><span className="text-chu-phu">{SPEAKER[voice]}: </span><span lang="en" className="text-lg"><Tap text={text} /></span></p>)}
              </div>
            </details>
          )}
        </div>
        {children}
    </StudyBar>
  );
}
