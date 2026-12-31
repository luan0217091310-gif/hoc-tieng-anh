import type { Passage } from "@content/types.ts";
import { FORM_NAME } from "@/lib/labels.ts";
import { ReadBox, ReadSettings } from "../cach-doc.tsx";
import { LookupButton, Tap } from "../reader.tsx";

/** Một hoặc nhiều bài đọc đi cùng nhau. */
export function Passages({ list, jump, className = "" }: { list: Passage[]; jump?: boolean; className?: string }) {
  return (
    <div className={`min-w-0 space-y-5 self-start ${className}`}>
      {list.map((p, i) => <PassageView key={i} passage={p} jump={jump && i === 0} number={list.length > 1 ? i + 1 : undefined} />)}
    </div>
  );
}

function PassageView({ passage, jump, number }: { passage: Passage; jump?: boolean; number?: number }) {
  return (
    <article>
    <ReadBox small className="p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-5 text-sm text-chu-phu">
        <span className="mr-auto">{number && `Bài ${number}: `}{FORM_NAME[passage.form]}</span>
        <span className="text-base"><LookupButton /></span>
        {jump && <span className="text-base"><ReadSettings /></span>}
        {jump && <a href="#cau-hoi" className="noi inline-flex min-h-11 items-center text-base lg:hidden">Xuống câu hỏi</a>}
      </div>
      <div lang="en">
        {passage.meta && (
          <dl className="mt-2 border-b border-ke pb-3">
            {passage.meta.map(([k, v]) => <div key={k} className="flex gap-2"><dt className="shrink-0 text-chu-phu">{k}:</dt><dd className="min-w-0 break-words"><Tap text={v} /></dd></div>)}
          </dl>
        )}
        {passage.title && <h2 className="mt-3 text-xl"><Tap text={passage.title} /></h2>}
        <div className="mt-3 space-y-3 whitespace-pre-line chu-doc">{passage.body.map((p, i) => <p key={i}><Tap text={p} /></p>)}</div>
        {passage.table && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead><tr className="border-b-2 border-bang">{passage.table[0].map((c, i) => <th key={i} className="py-2 pr-4 align-bottom">{c}</th>)}</tr></thead>
              <tbody>{passage.table.slice(1).map((row, r) => <tr key={r} className="border-b border-ke">{row.map((c, i) => <td key={i} className="py-2 pr-4 align-top"><Tap text={c} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </ReadBox>
    </article>
  );
}

export function Photo({ image }: { image: { src: string; alt: string } }) {
  return <img src={image.src} alt={image.alt} width={960} height={640} className="aspect-3/2 w-full max-w-[min(36rem,75dvh)] rounded-khoi lg:max-w-[min(36rem,56dvh)] bg-ke object-cover" />;
}
