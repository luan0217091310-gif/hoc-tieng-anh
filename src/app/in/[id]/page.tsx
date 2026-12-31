import { notFound } from "next/navigation";
import type { Line, Passage } from "@content/types.ts";
import Link from "@/components/di.tsx";
import { PrintButton } from "@/components/lop/nut-in.tsx";
import { langOf } from "@/components/ui.tsx";
import { requireAdmin } from "@/lib/admin.ts";
import { SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { getSheetLesson } from "@/lib/lop.ts";
import { letter, sheetOf, type SheetItem } from "@/lib/phieu.ts";

export const metadata = { title: "Phiếu bài tập" };

/** Phiếu giấy A4: đề ở trang đầu, đáp án và lời đọc ở trang riêng. Có đáp án nên chỉ người quản lý mở được. */
export default async function PrintSheet({ params }: PageProps<"/in/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const lesson = (await getSheetLesson(decodeURIComponent(id))) ?? notFound();
  const sheet = sheetOf(lesson);
  const kind = `${SKILL_NAME[lesson.skill]} ${lesson.level}`;

  return (
    <main className="phieu">
      <div className="khong-in khung flex flex-wrap items-center gap-3 py-5">
        <Link href="/quan-ly" className="nut nut-vien">Về quản lý</Link><PrintButton>In phiếu này</PrintButton>
        <p className="basis-full text-chu-phu sm:basis-auto">Khổ A4. Đề và đáp án nằm ở trang riêng, phát cho người học thì chỉ in phần đề.</p>
      </div>

      <section className="to-a4" aria-label="Đề">
        <header><h1>{lesson.title}</h1><p>{kind}. {TOPIC_NAME[lesson.topic]}</p><p className="ten">Họ tên: <span /> Ngày: <span className="ngan" /></p></header>
        {sheet.read && <p className="dan">Nghe giáo viên đọc hoặc bật tiếng, rồi trả lời các câu dưới đây.</p>}
        {lesson.passage && <Reading passage={lesson.passage} />}
        <ol>{sheet.items.map((i) => <Question key={i.n} item={i} />)}</ol>
      </section>

      <section className="to-a4" aria-label="Đáp án">
        <header><h1>Đáp án: {lesson.title}</h1><p>{kind}. Dành cho người dạy</p></header>
        {sheet.read && <Script lines={sheet.read} title="Lời đọc chung" />}
        <ol>
          {sheet.answers.map((a) => (
            <li key={a.n}><span className="so">{a.n}</span><div>
              {a.read && <Script lines={a.read} title="Đọc to" />}
              {(a.read?.length !== 1 || a.read[0][1] !== a.answer) && <p><strong lang={langOf(a.answer)}>{a.answer}</strong></p>}<p className="nho">{a.explain}</p>
            </div></li>
          ))}
        </ol>
      </section>
    </main>
  );
}

const Script = ({ lines, title }: { lines: Line[]; title: string }) => (
  <div className="loi-doc"><p className="nho">{title}</p>{lines.map(([voice, text], i) => <p key={i} lang="en">{lines.length > 1 && <span className="vai">{voice.endsWith("W") ? "Nữ" : "Nam"}</span>}{text}</p>)}</div>
);

const Reading = ({ passage: p }: { passage: Passage }) => (
  <div className="bai-doc" lang="en">
    {p.title && <p><strong>{p.title}</strong></p>}
    {p.meta?.map(([k, v]) => <p key={k} className="nho">{k}: {v}</p>)}
    {p.body.map((b, i) => <p key={i}>{b}</p>)}
    {p.table && <table><tbody>{p.table.map((r, i) => <tr key={i}>{r.map((c, j) => (i ? <td key={j}>{c}</td> : <th key={j}>{c}</th>))}</tr>)}</tbody></table>}
  </div>
);

function Question({ item: i }: { item: SheetItem }) {
  const long = i.options?.some((o) => o.length > 34);
  return (
    <>
      {(i.lead || i.passages.length > 0) && <li className="chung">{i.lead && <p className="dan">{i.lead}</p>}{i.passages.map((p, n) => <Reading key={n} passage={p} />)}</li>}
      <li><span className="so">{i.n}</span><div>
        {i.image && <img src={`/anh/${i.image}.webp`} alt="Ảnh của câu này" />}
        {i.ask && <p lang={langOf(i.ask)}>{i.ask}</p>}
        {i.sentence && <p lang="en" className="cau">{i.sentence.replaceAll("___", "________")}</p>}
        {i.options && <ul className={long ? "" : "cot-doi"}>{i.options.map((o, n) => <li key={n} lang="en"><span className="chu">{letter(n)}</span>{o}</li>)}</ul>}
        {i.lines && Array.from({ length: i.lines }, (_, n) => <div key={n} className="dong-viet" />)}
      </div></li>
    </>
  );
}
