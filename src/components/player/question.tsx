"use client";
import type { ClientItem, ClientWork, Reveal } from "@/lib/study.ts";
import { Icon, Sentence } from "../ui.tsx";
import { hasSound, SoundButton, SoundPlayer } from "./audio.tsx";
import { ComposeAnswer, ModelAnswer, type SaveRef } from "./compose.tsx";
import { Marks } from "./feedback.tsx";
import { Photo } from "./passage.tsx";
import { ReviewView } from "./review.tsx";
import { SpeechInput } from "./speech.tsx";
import { TalkAnswer } from "./talk.tsx";
import { GrammarHint } from "./grammar-hint.tsx";

export type Draft = { index?: number; text: string; order: number[]; heard: string[]; work?: ClientWork };

type Props = {
  flush: SaveRef;
  studyId: string; position: number; item: ClientItem; draft: Draft; setDraft: (d: Draft) => void; reveal: Reveal | null; busy: boolean;
  review: Reveal["review"] | null;
};

const BIG = "text-2xl leading-snug sm:text-3xl sm:leading-snug";

export function Question({ flush, studyId, position, item, draft, setDraft, reveal, busy, review }: Props) {
  const speech = <SpeechInput heard={draft.heard} onHeard={(heard) => setDraft({ ...draft, heard })} disabled={busy} />;
  switch (item.kind) {
    case "choice": {
      const picked = draft.index === undefined ? undefined : item.options![draft.index];
      return (
        <>
          {hasSound(item) && <SoundPlayer sound={item} label="Nghe đoạn này" />}
          {item.image && <Photo image={item.image} />}
          <h2 id="cau-hoi" className="scroll-mt-6 font-normal!">
            {item.ask && <span lang="en" className={`block ${item.sentence ? "text-xl" : "text-xl font-semibold sm:text-2xl"}`}>{item.ask}</span>}
            {item.sentence && <Sentence text={item.sentence} fill={item.sentence.includes("___") ? (reveal?.answers?.[0] ?? picked) : undefined} className={`block ${item.ask ? "mt-2 text-lg text-chu-phu" : BIG}`} />}
          </h2>
          <Options name={item.key} options={item.options!} index={draft.index} pick={(index) => setDraft({ ...draft, index })} right={reveal?.correctIndex} done={!!reveal} busy={busy} />
          {!reveal && item.key.startsWith("np-") && <GrammarHint key={item.key} studyId={studyId} position={position} />}
        </>
      );
    }
    case "hear":
      return (
        <>
          {item.image && <Photo image={item.image} />}
          <h2 id="cau-hoi" className="scroll-mt-6 text-lg">{item.image ? "Nghe bốn câu, chọn câu tả đúng bức ảnh." : "Nghe câu nói và ba lời đáp, chọn lời đáp hợp nhất."}</h2>
          <SoundPlayer sound={item} label="Nghe câu này" />
          <Options name={item.key} options={item.options!} texts={reveal?.heardOptions} index={draft.index} pick={(index) => setDraft({ ...draft, index })} right={reveal?.correctIndex} done={!!reveal} busy={busy} />
        </>
      );
    case "write":
      return (
        <>
          {hasSound(item) && <SoundPlayer sound={item} label="Nghe đoạn này" />}
          <h2 className="text-lg">{item.ask}</h2>
          <Sentence text={item.given!} className={`block ${BIG}`} />
          <TextAnswer label="Câu của bạn" draft={draft} setDraft={setDraft} busy={busy} />
        </>
      );
    case "dictation":
      return (
        <>
          <h2 className="text-lg">Nghe rồi chép lại nguyên câu. Nghe bao nhiêu lần cũng được.</h2>
          <SoundPlayer sound={item} label="Nghe câu này" />
          <TextAnswer label="Bạn nghe được" draft={draft} setDraft={setDraft} busy={busy} />
        </>
      );
    case "order":
      return <OrderAnswer item={item} draft={draft} setDraft={setDraft} busy={busy} />;
    case "read":
      return (
        <>
          <h2 className="text-lg">Nghe mẫu rồi đọc to câu này.</h2>
          <p lang="en" className={BIG}>{reveal?.marks ? <Marks marks={reveal.marks} /> : item.text}</p>
          <SoundPlayer sound={item} label="Nghe câu mẫu" />
          {speech}
        </>
      );
    case "say":
      return <><h2 className="text-xl sm:text-2xl">{item.ask}</h2>{speech}</>;
    case "speak":
      return (
        <>
          <h2 id="cau-hoi" className="scroll-mt-6 text-xl">{item.ask}</h2>
          {item.image && <Photo image={item.image} />}
          {item.cue && <div className="flex items-start gap-3"><p lang="en" className="flex-1 text-2xl leading-snug">{item.cue}</p>{hasSound(item) && <SoundButton sound={item} label="Nghe câu hỏi" />}</div>}
          {!reveal && <div><p className="font-semibold">Nói khoảng {item.seconds} giây. Nên có:</p><ul className="list-disc pl-6">{item.points!.map((p) => <li key={p}>{p}</li>)}</ul></div>}
          {speech}
          {reveal?.review && <ReviewView review={reveal.review} />}
          {reveal?.answers && <ModelAnswer text={reveal.answers[0]} explain={reveal.explain}>{reveal.model && <SoundButton sound={reveal.model} label="Nghe bài mẫu" />}</ModelAnswer>}
        </>
      );
    case "compose":
      return <ComposeAnswer flush={flush} studyId={studyId} position={position} item={item} text={draft.text} setText={(text) => setDraft({ ...draft, text })} review={review} reveal={reveal} busy={busy} />;
    case "talk":
      return (
        <>
          <TalkAnswer studyId={studyId} position={position} item={item} work={draft.work!} setWork={(work) => setDraft({ ...draft, work })} busy={busy} />
          {reveal?.review && <ReviewView review={reveal.review} />}
          {reveal && <p>{reveal.explain}</p>}
        </>
      );
  }
}

type OptionsProps = { name: string; options: string[]; texts?: string[]; index?: number; pick: (i: number) => void; right?: number; done?: boolean; busy: boolean };

export function Options({ name, options, texts, index, pick, right, done, busy }: OptionsProps) {
  return (
    <div role="radiogroup" aria-labelledby="cau-hoi" className="grid gap-3">
      {options.map((option, i) => {
        const isRight = right === i;
        const isWrong = !!done && index === i && !isRight;
        return (
          <label key={option} className={`flex min-h-13 items-center gap-4 rounded-o border px-4 py-2.5 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-bang ${
            isRight ? "border-dung bg-dung-nhat" : isWrong ? "border-sai bg-sai-nhat" : "border-vien bg-mat has-checked:border-bang has-checked:bg-bang-nhat has-checked:ring-1 has-checked:ring-bang"} ${busy ? "cursor-default!" : "hover:bg-bang-nhat"}`}>
            <input type="radio" name={name} checked={index === i} disabled={busy} onChange={() => pick(i)} className="size-5 shrink-0 accent-bang outline-none" />
            <span lang="en" className="flex-1 text-lg leading-snug">{option}{texts && <span>. {texts[i]}</span>}</span>
            {isRight && <span className="flex items-center gap-1 text-sm font-semibold text-dung"><Icon name="check" />Đáp án</span>}
            {isWrong && <span className="flex items-center gap-1 text-sm font-semibold text-sai"><Icon name="cross" />Bạn chọn</span>}
          </label>
        );
      })}
    </div>
  );
}

function TextAnswer({ label, draft, setDraft, busy }: Pick<Props, "draft" | "setDraft" | "busy"> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-1 block font-semibold">{label}</span>
      <textarea lang="en" rows={2} maxLength={600} value={draft.text} readOnly={busy} onChange={(e) => setDraft({ ...draft, text: e.target.value })}
        autoCapitalize="sentences" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="done" className="resize-none text-lg!" />
    </label>
  );
}

function OrderAnswer({ item, draft, setDraft, busy }: Pick<Props, "item" | "draft" | "setDraft" | "busy">) {
  const chunk = "min-h-12 rounded-o border border-vien bg-mat px-4 text-lg hover:bg-bang-nhat disabled:hover:bg-mat";
  return (
    <>
      <h2 className="text-lg">Bấm từng cụm để xếp thành câu: <span className="font-normal">“{item.ask}”</span></h2>
      <div className="flex min-h-18 flex-wrap items-center gap-2 border-b-2 border-bang bg-phan/20 p-3" aria-label="Câu đang xếp" role="group">
        {draft.order.length === 0 && <span className="text-chu-phu">Câu của bạn sẽ hiện ở đây</span>}
        {draft.order.map((i) => (
          <button key={i} type="button" lang="en" disabled={busy} className={chunk} onClick={() => setDraft({ ...draft, order: draft.order.filter((x) => x !== i) })}>
            {item.chunks![i]}<span className="sr-only" lang="vi">, bấm để bỏ ra</span>
          </button>
        ))}
      </div>
      <div className="flex min-h-12 flex-wrap gap-2" aria-label="Các cụm còn lại" role="group">
        {item.chunks!.map((text, i) => !draft.order.includes(i) && (
          <button key={i} type="button" lang="en" disabled={busy} className={chunk} onClick={() => setDraft({ ...draft, order: [...draft.order, i] })}>{text}</button>
        ))}
      </div>
    </>
  );
}
