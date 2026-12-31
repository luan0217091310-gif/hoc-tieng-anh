import type { Passage } from "@content/types.ts";
import { slices, type Mark } from "@/lib/chua-de.ts";
import { FORM_NAME } from "@/lib/labels.ts";
import { ReadBox, ReadSettings } from "../cach-doc.tsx";
import { LookupButton, Tap } from "../reader.tsx";
import { Sentence } from "../ui.tsx";

/** Đoạn chữ tiếng Anh, tô những chỗ là chứng cứ của câu hỏi. Số nhỏ đứng đầu chỗ tô là số câu. */
export function Marked({ text, marks, plain }: { text: string; marks?: Mark[]; /** Câu hỏi thì không cần tra từ, và có thể có chỗ trống ___. */ plain?: boolean }) {
  const show = (t: string, from: number) => (plain ? t.includes("___") ? <Sentence text={t} /> : t : <Tap text={t} whole={text} from={from} />);
  if (!marks?.length) return show(text, 0);
  return slices(text, marks).map((s) => s.on.length
    ? <mark key={s.from} className="to-chung-cu">{!plain && s.starts.map((n) => <span key={n} id={`cc-${n}`} tabIndex={-1} className="so-cau"><span className="sr-only">câu </span>{n}</span>)}{show(s.text, s.from)}</mark>
    : <span key={s.from}>{show(s.text, s.from)}</span>);
}

/** Một hoặc nhiều bài đọc đi cùng nhau. */
export function Passages({ list, jump, marks, className = "" }: { list: Passage[]; jump?: boolean; marks?: Mark[]; className?: string }) {
  return (
    <div className={`min-w-0 space-y-5 self-start ${className}`}>
      {list.map((p, i) => <PassageView key={i} passage={p} marks={marks} jump={jump && i === 0} number={list.length > 1 ? i + 1 : undefined} />)}
    </div>
  );
}

/** Dòng thông tin và hàng của bảng được trích cả dòng, nên tô cả dòng. */
function RowNumbers({ row, marks }: { row: string; marks?: Mark[] }) {
  return marks?.filter((m) => row.includes(m.quote)).map(({ n }) => <span key={n} id={`cc-${n}`} tabIndex={-1} className="so-cau"><span className="sr-only">câu </span>{n}</span>);
}
const rowClass = (row: string, marks?: Mark[]) => (marks?.some((m) => row.includes(m.quote)) ? "to-chung-cu" : "");

function PassageView({ passage, jump, marks, number }: { passage: Passage; jump?: boolean; marks?: Mark[]; number?: number }) {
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
            {passage.meta.map(([k, v]) => <div key={k} className={`flex gap-2 ${rowClass(`${k}: ${v}`, marks)}`}><dt className="shrink-0 text-chu-phu"><RowNumbers row={`${k}: ${v}`} marks={marks} />{k}:</dt><dd className="min-w-0 break-words"><Tap text={v} /></dd></div>)}
          </dl>
        )}
        {passage.title && <h2 className="mt-3 text-xl"><Marked text={passage.title} marks={marks} /></h2>}
        <div className="mt-3 space-y-3 whitespace-pre-line chu-doc">{passage.body.map((p, i) => <p key={i}><Marked text={p} marks={marks} /></p>)}</div>
        {passage.table && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead><tr className="border-b-2 border-bang">{passage.table[0].map((c, i) => <th key={i} className="py-2 pr-4 align-bottom">{c}</th>)}</tr></thead>
              <tbody>{passage.table.slice(1).map((row, r) => <tr key={r} className={`border-b border-ke ${rowClass(row.join(" / "), marks)}`}>{row.map((c, i) => <td key={i} className="py-2 pr-4 align-top">{i === 0 && <RowNumbers row={row.join(" / ")} marks={marks} />}<Tap text={c} /></td>)}</tr>)}</tbody>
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
