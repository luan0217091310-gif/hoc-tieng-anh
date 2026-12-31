import Link from "@/components/di.tsx";
import { notFound } from "next/navigation";
import type { Part } from "@content/types.ts";
import { GradeButton } from "@/components/exam/grade-button.tsx";
import { ExamRunner } from "@/components/exam/runner.tsx";
import { SPEAKER } from "@/components/player/feedback.tsx";
import { SoundButton } from "@/components/player/audio.tsx";
import { Passages, Photo } from "@/components/player/passage.tsx";
import { ReviewView } from "@/components/player/review.tsx";
import { Dictionary, Tap } from "@/components/reader.tsx";
import { StartExam } from "@/components/start.tsx";
import { Board } from "@/components/bang.tsx";
import { Art } from "@/components/tranh.tsx";
import { Icon, Sentence } from "@/components/ui.tsx";
import { FAMILIES, familyOf, formatHalf, ieltsLevel, isListening, vstepBandLabel, type Family, type Range } from "@/lib/exam.ts";
import { getExam, getExamResult, type ExamResult, type ResultGroup, type ResultItem } from "@/lib/exam-store.ts";
import { PART_NAME, SET_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Thi thử" };

export default async function ExamPage({ params }: PageProps<"/thi/[id]">) {
  const { user, profile } = await requireLearner();
  const { id } = await params;
  const exam = await getExam(user.id, id);
  if (!exam) notFound();
  if (exam !== "done") return <ExamRunner key={exam.id} exam={exam} />;
  const result = (await getExamResult(user.id, id)) ?? notFound();
  return <Result data={result} target={profile.toeic} />;
}

/** Lời giải thích điểm của đề bốn kỹ năng. */
const FOUR_NOTES = {
  vstep: {
    level: vstepBandLabel, scale: "thang VSTEP bậc 3–5",
    how: "Theo Quyết định 729/QĐ-BGDĐT, mỗi kỹ năng VSTEP bậc 3–5 chấm thang 0–10 làm tròn 0,5 điểm; trung bình 4 kỹ năng từ 4,0–5,5 là Bậc 3 (B1), 6,0–8,0 là Bậc 4 (B2), 8,5–10,0 là Bậc 5 (C1). Trang đổi tỉ lệ câu đúng phần Nghe (35 câu) và Đọc (40 câu) ra khoảng ±0,5 điểm để tham khảo; đây không phải kết quả thi chính thức.",
  },
  ielts: {
    level: ieltsLevel, scale: "thang IELTS",
    how: "IELTS đổi số câu đúng trên 40 ra thang 0–9. ielts.org công bố vài mốc: Nghe 16 câu là 5, 23 câu là 6, 30 câu là 7, 35 câu là 8; Đọc 15 câu là 5, 23 câu là 6, 30 câu là 7, 35 câu là 8. Các mức ở giữa do trang ước tính, và mốc thật thay đổi theo từng đề, nên kết quả luôn là khoảng ±0,5. Đây không phải điểm thi chính thức.",
  },
};
const middle = (r: Range) => (r.low + r.high) / 2;

const span = (r: Range) => `${r.low}–${r.high}`;

function Result({ data, target }: { data: ExamResult; target: number | null }) {
  const { result, groups } = data;
  const family = familyOf(data.set), { name: exam, href: backHref, top } = FAMILIES[family];
  const notes = family === "toeic" ? null : FOUR_NOTES[family];
  const practice = data.mode === "luyen" || !!result.practice;
  const lr = !notes && !practice && result.listening && result.reading ? { low: result.listening.low + result.reading.low, high: result.listening.high + result.reading.high } : null;
  const four = notes && !practice ? result.vstep ?? result.ielts : undefined;
  const hasOpen = groups.some((g) => g.items.some((i) => i.said !== undefined));
  const weakest = [...result.parts].filter((p) => p.total >= 2).sort((a, b) => a.right / a.total - b.right / b.total)[0];
  const byPart = [...Map.groupBy(groups, (g) => g.part)];
  const right = result.parts.reduce((n, p) => n + p.right, 0), total = result.parts.reduce((n, p) => n + p.total, 0);
  const backName = `Về trang ${exam}`;

  return (
    <Dictionary>
      <main className="pb-20">
        <Board art={total > 0 && right * 2 < total ? "c-ngu-phap" : "c-mung"} title={<span className="text-xl font-semibold sm:text-2xl">{SET_NAME[data.set]}{practice ? " · Luyện có gợi ý" : result.over ? ", làm quá giờ" : ""}</span>}>
            {practice ? (
              <>
                <p className="mt-2 text-3xl font-bold tabular-nums sm:text-4xl">{total > 0 ? `Đúng ${right} trên ${total} câu` : "Đã xong bài luyện"}</p>
                <p className="mt-3">Chế độ Luyện có gợi ý không quy ra điểm {exam}. Xem phiếu từng phần và lời giải bên dưới, rồi thử Thi như thật khi sẵn sàng.</p>
              </>
            ) : four && notes ? (
              <>
                <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">
                  {four.overall
                    ? <>{formatHalf(four.overall)} <span className="text-lg font-normal">/ {top} ({notes.level(middle(four.overall))}, ước tính)</span></>
                    : <>Đúng {right}/{total} <span className="text-lg font-normal">câu Nghe &amp; Đọc</span></>}
                </p>
                <p className="mt-3">
                  {four.listening && <span className="mr-3 whitespace-nowrap">Nghe: {formatHalf(four.listening)}/{top} ({notes.level(middle(four.listening))}).</span>}
                  {four.reading && <span className="mr-3 whitespace-nowrap">Đọc: {formatHalf(four.reading)}/{top} ({notes.level(middle(four.reading))}).</span>}
                  {four.writing ? <span className="mr-3 whitespace-nowrap">Viết: {formatHalf(four.writing)}/{top}.</span> : <span className="mr-3">Viết: chưa chấm AI.</span>}
                  {four.speaking ? <span className="whitespace-nowrap">Nói: {formatHalf(four.speaking)}/{top}.</span> : <span>Nói: chưa chấm AI.</span>}
                </p>
                <p className="mt-2 text-base">Đây là khoảng điểm ước tính để tự luyện theo {notes.scale}, không phải điểm hay chứng chỉ chính thức.</p>
              </>
            ) : lr ? (
              <>
                <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">{span(lr)} <span className="text-lg font-normal">điểm ước tính</span></p>
                <p className="mt-3">Đúng {right} trên {total} câu. <span className="whitespace-nowrap">Nghe {span(result.listening!)},</span> <span className="whitespace-nowrap">Đọc {span(result.reading!)}.</span>{target && ` Mục tiêu của bạn: ${target}.`}</p>
              </>
            ) : result.open ? (
              <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">{span(result.open)} <span className="text-lg font-normal">trên 200, AI ước tính</span></p>
            ) : <p className="mt-2 text-3xl font-bold">Đã nộp bài</p>}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              {practice ? (
                <StartExam set={data.set} mode="that" className="nut nut-phan nut-to">Thi như thật đề này</StartExam>
              ) : notes ? (
                <Link href={backHref} className="nut nut-phan nut-to">{backName}</Link>
              ) : (
                <Link href={weakest ? `/toeic#${weakest.part}` : "/toeic"} className="nut nut-phan nut-to">{weakest ? `Luyện ${PART_NAME[weakest.part].split(":")[0]}, phần yếu nhất` : "Về trang TOEIC"}</Link>
              )}
              <Link href={backHref} className="inline-flex min-h-11 items-center underline underline-offset-4">{backName}</Link>
              <Link href="/hom-nay" className="inline-flex min-h-11 items-center underline underline-offset-4">Về Hôm nay</Link>
            </div>
        </Board>

        <div className="khung max-w-4xl! space-y-12 pt-16">
          {result.parts.length > 0 && (
            <section className="giay to-giay relative">
              <Art name="o-de-thi" className="pointer-events-none absolute -top-9 right-6 h-24 w-auto" />
              <h2 className="pr-24 text-2xl">Phiếu kết quả từng phần</h2>
              <PartList parts={result.parts} family={family} />
              {lr && (
                <details className="mt-3">
                  <summary className="noi inline-flex min-h-11 items-center">Điểm này tính thế nào?</summary>
                  <p>ETS, đơn vị ra đề TOEIC, không công bố bảng đổi số câu đúng ra điểm. Trang này chia đều theo tỉ lệ đúng rồi để một khoảng dư. Đề rút gọn ít câu nên khoảng rộng hơn. Dùng để so các lần thi với nhau, đừng coi là điểm thi thật.</p>
                </details>
              )}
              {four && notes && (
                <details className="mt-3">
                  <summary className="noi inline-flex min-h-11 items-center">Điểm {exam} ước tính này tính thế nào?</summary>
                  <p>{notes.how}</p>
                </details>
              )}
            </section>
          )}
          {hasOpen && (
            <section className="giay to-giay space-y-4">
              {notes && <h2 className="text-2xl">Phần Viết và Nói</h2>}
              {!practice && data.ungraded > 0 && data.ai && <><p>Bài đã được máy dò các ý và lỗi hay gặp. Muốn có điểm ước tính thì nhờ AI đọc.</p><GradeButton id={data.id} count={data.ungraded} /></>}
              {!practice && !data.ai && <p>Trang chưa nối với AI nên chưa cho điểm phần {notes ? "Viết và Nói" : "này"}. Bạn tự so từng câu với bài mẫu và danh sách ý bên dưới.</p>}
              {practice && <p>Chế độ Luyện có gợi ý không chấm điểm. Bạn đối chiếu từng câu với góp ý và bài mẫu bên dưới.</p>}
              {!practice && result.open && <p>AI chấm từng câu theo thang điểm ETS công bố, rồi cộng lại và để một khoảng dư. AI chỉ đọc được phần chữ nên không chấm phát âm, ngữ điệu.</p>}
              {four && (four.writing || four.speaking) && <p>Điểm Viết (Bài 1 chiếm 1/3, Bài 2 chiếm 2/3) và Nói do AI ước tính từ phần chữ nên không chấm phát âm, ngữ điệu và không phải điểm chính thức.</p>}
            </section>
          )}

          {byPart.map(([part, list]) => <PartDetail key={part} part={part} groups={list} />)}
        </div>
      </main>
    </Dictionary>
  );
}

function PartList({ parts, family }: { parts: { part: Part; right: number; total: number }[]; family: Family }) {
  return (
    <ul className="danh-sach mt-1">
      {parts.map((p) => {
        const pct = Math.round((p.right / p.total) * 100);
        const status = pct >= 80 ? { text: "Vững", cls: "text-dung", icon: "check" as const } : pct >= 60 ? { text: "Khá", cls: "text-chu-phu", icon: "blank" as const } : { text: "Cần luyện", cls: "text-sai", icon: "cross" as const };
        return (
          <li key={p.part} className="flex flex-col gap-1.5 py-3 sm:grid sm:grid-cols-[12rem_minmax(0,1fr)_13.5rem_auto] sm:items-center sm:gap-x-4">
            <div className="flex items-baseline justify-between gap-2 sm:contents">
              <span className="font-semibold">{PART_NAME[p.part]}</span>
              <Link href={family === "toeic" ? `/toeic#${p.part}` : `/${family}#huong-dan-${family}`} className="noi inline-flex min-h-11 items-center text-sm sm:order-4">{family === "toeic" ? "Luyện" : "Hướng dẫn"}</Link>
            </div>
            <span className="h-3 overflow-hidden rounded-full bg-ke sm:order-2" aria-hidden><span className="block h-full rounded-full bg-cam" style={{ width: `${pct}%` }} /></span>
            <span className="flex flex-wrap items-center justify-between gap-2 whitespace-nowrap text-sm tabular-nums sm:order-3 sm:flex-nowrap sm:justify-end sm:text-base">
              <span>{p.right}/{p.total} ({pct}%)</span>
              <span className={`inline-flex items-center gap-1 font-semibold ${status.cls}`}><Icon name={status.icon} className="size-4" />{status.text}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function PartDetail({ part, groups }: { part: Part; groups: ResultGroup[] }) {
  const open = groups[0].items[0].correct === null;
  const wrong = groups.map((g) => ({ ...g, items: open ? g.items : g.items.filter((i) => !i.correct) })).filter((g) => g.items.length);
  const count = wrong.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className="giay to-giay">
      <h2 className="text-2xl">{PART_NAME[part]}</h2>
      {count === 0 ? <p className="mt-1 flex items-center gap-2 text-dung"><Icon name="check" />Đúng hết</p> : (
        <details open={open}>
          <summary className="noi inline-flex min-h-11 items-center">{open ? "Bài làm và góp ý" : `Xem ${count} câu chưa đúng`}</summary>
          <div className="space-y-10 pt-3">
            {wrong.map((g) => (
              <div key={g.key} className="space-y-6">
                {g.sound && <p className="flex items-center gap-3"><SoundButton sound={g.sound} label="Nghe lại đoạn này" />Nghe lại đoạn này</p>}
                {(g.passages.length > 0 || g.transcript) && (
                  <details>
                    <summary className="noi inline-flex min-h-11 items-center">{isListening(part) ? "Lời trong băng" : "Bài đọc"}</summary>
                    {g.transcript ? <div className="space-y-1">{g.transcript.map(([v, t], i) => <p key={i}><span className="text-chu-phu">{SPEAKER[v]}: </span><span lang="en" className="text-lg"><Tap text={t} /></span></p>)}</div> : <Passages list={g.passages} />}
                  </details>
                )}
                {g.items.map((i) => <ItemResult key={i.key} item={i} />)}
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

function ItemResult({ item }: { item: ResultItem }) {
  return (
    <article className="border-t border-ke pt-4">
      <h3 className="font-normal!"><strong className="mr-2 tabular-nums">{item.number}.</strong><span lang={/[À-ỹ]/.test(item.prompt) ? undefined : "en"} className="text-lg">{item.prompt.includes("___") ? <Sentence text={item.prompt} /> : item.prompt}</span></h3>
      {item.image && <div className="mt-3 max-w-sm"><Photo image={item.image} /></div>}
      {item.options && (
        <ul className="mt-2 space-y-1">
          {item.options.filter((o) => o.right || o.mine).sort((a, b) => Number(b.right) - Number(a.right)).map((o) => (
            <li key={o.text} className={`flex items-start gap-2 ${o.right ? "text-dung" : "text-sai"}`}>
              <Icon name={o.right ? "check" : "cross"} className="mt-1 size-5" /><span><span className="font-semibold">{o.right ? "Đáp án" : "Bạn chọn"}: </span><span lang="en" className="text-lg"><Tap text={o.text} /></span>{o.why && <span className="block text-chu">{o.why}</span>}</span>
            </li>
          ))}
          {item.blank && <li className="text-chu-phu">Bạn chưa chọn câu này.</li>}
        </ul>
      )}
      {item.typed && (
        <ul className="mt-2 space-y-1">
          <li className="flex items-start gap-2 text-dung"><Icon name="check" className="mt-1 size-5" /><span><span className="font-semibold">Đáp án: </span><span lang="en" className="text-lg"><Tap text={item.typed.answers[0]} /></span>{item.typed.answers.length > 1 && <span className="text-chu-phu"> (cũng nhận: <span lang="en">{item.typed.answers.slice(1).join(", ")}</span>)</span>}</span></li>
          {item.typed.mine
            ? !item.correct && <li className="flex items-start gap-2 text-sai"><Icon name="cross" className="mt-1 size-5" /><span><span className="font-semibold">Bạn viết: </span><span lang="en" className="text-lg">{item.typed.mine}</span></span></li>
            : <li className="text-chu-phu">Bạn chưa điền câu này.</li>}
        </ul>
      )}
      {item.said !== undefined && <div className="mt-3 space-y-4">
        <p lang={item.said ? "en" : undefined} className="whitespace-pre-line text-lg leading-relaxed">{item.said || "Chưa có câu trả lời."}</p>
        {item.review && <ReviewView review={item.review} />}
        {item.model && <details><summary className="noi inline-flex min-h-11 items-center">Xem bài mẫu</summary><p lang="en" className="whitespace-pre-line text-lg leading-relaxed"><Tap text={item.model} /></p></details>}
      </div>}
      <p className="mt-2">{item.explain}</p>
    </article>
  );
}
