import Link from "next/link";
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
import { Icon } from "@/components/ui.tsx";
import { formatVstep, isListening, isVstep, vstepBandLabel, type Range } from "@/lib/exam.ts";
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

const span = (r: Range) => `${r.low}–${r.high}`;

function Result({ data, target }: { data: ExamResult; target: number | null }) {
  const { result, groups } = data;
  const vstep = isVstep(data.set);
  const practice = data.mode === "luyen" || !!result.practice;
  const lr = !vstep && !practice && result.listening && result.reading ? { low: result.listening.low + result.reading.low, high: result.listening.high + result.reading.high } : null;
  const vstepData = vstep && !practice ? result.vstep : undefined;
  const hasOpen = groups.some((g) => g.items.some((i) => i.said !== undefined));
  const weakest = [...result.parts].filter((p) => p.total >= 2).sort((a, b) => a.right / a.total - b.right / b.total)[0];
  const byPart = [...Map.groupBy(groups, (g) => g.part)];
  const right = result.parts.reduce((n, p) => n + p.right, 0), total = result.parts.reduce((n, p) => n + p.total, 0);
  const backHref = vstep ? "/vstep" : "/toeic";
  const backName = vstep ? "Về trang VSTEP" : "Về trang TOEIC";

  return (
    <Dictionary>
      <main className="pb-16">
        <div className="tren-bang bg-bang text-white">
          <div className="khung max-w-3xl! py-10 sm:py-14">
            <h1 className="text-xl font-normal!">{SET_NAME[data.set]}{practice ? " · Luyện có gợi ý" : result.over ? ", làm quá giờ" : ""}</h1>
            {practice ? (
              <>
                <p className="mt-2 text-3xl font-bold tabular-nums sm:text-4xl">{total > 0 ? `Đúng ${right} trên ${total} câu` : "Đã xong bài luyện"}</p>
                <p className="mt-3 text-white/85">Chế độ Luyện có gợi ý không quy ra điểm {vstep ? "VSTEP" : "TOEIC"}. Xem phiếu từng phần và lời giải bên dưới, rồi thử Thi như thật khi sẵn sàng.</p>
              </>
            ) : vstepData ? (
              <>
                <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">
                  {vstepData.overall
                    ? <>{formatVstep(vstepData.overall)} <span className="text-lg font-normal">/ 10 ({vstepBandLabel((vstepData.overall.low + vstepData.overall.high) / 2)}, ước tính)</span></>
                    : <>Đúng {right}/{total} <span className="text-lg font-normal">câu Nghe &amp; Đọc</span></>}
                </p>
                <p className="mt-3 text-white/85">
                  {vstepData.listening && <span className="mr-3 whitespace-nowrap">Nghe: {formatVstep(vstepData.listening)}/10 ({vstepBandLabel((vstepData.listening.low + vstepData.listening.high) / 2)}).</span>}
                  {vstepData.reading && <span className="mr-3 whitespace-nowrap">Đọc: {formatVstep(vstepData.reading)}/10 ({vstepBandLabel((vstepData.reading.low + vstepData.reading.high) / 2)}).</span>}
                  {vstepData.writing ? <span className="mr-3 whitespace-nowrap">Viết: {formatVstep(vstepData.writing)}/10.</span> : <span className="mr-3">Viết: chưa chấm AI.</span>}
                  {vstepData.speaking ? <span className="whitespace-nowrap">Nói: {formatVstep(vstepData.speaking)}/10.</span> : <span>Nói: chưa chấm AI.</span>}
                </p>
                <p className="mt-2 text-sm text-white/80">Đây là khoảng điểm ước tính để tự luyện theo thang VSTEP bậc 3–5, không phải điểm hay chứng chỉ chính thức.</p>
              </>
            ) : lr ? (
              <>
                <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">{span(lr)} <span className="text-lg font-normal">điểm ước tính</span></p>
                <p className="mt-3 text-white/85">Đúng {right} trên {total} câu. <span className="whitespace-nowrap">Nghe {span(result.listening!)},</span> <span className="whitespace-nowrap">Đọc {span(result.reading!)}.</span>{target && ` Mục tiêu của bạn: ${target}.`}</p>
              </>
            ) : result.open ? (
              <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">{span(result.open)} <span className="text-lg font-normal">trên 200, AI ước tính</span></p>
            ) : <p className="mt-2 text-3xl font-bold">Đã nộp bài</p>}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {practice ? (
                <StartExam set={data.set} mode="that" className="nut nut-phan min-h-14 px-8 text-lg">Thi như thật đề này</StartExam>
              ) : vstep ? (
                <Link href="/vstep" className="nut nut-phan min-h-14 px-8 text-lg">Về trang VSTEP</Link>
              ) : (
                <Link href={weakest ? `/toeic#${weakest.part}` : "/toeic"} className="nut nut-phan min-h-14 px-8 text-lg">{weakest ? `Luyện ${PART_NAME[weakest.part].split(":")[0]}, phần yếu nhất` : "Về trang TOEIC"}</Link>
              )}
              <Link href={backHref} className="inline-flex min-h-11 items-center underline underline-offset-4">{backName}</Link>
              <Link href="/hom-nay" className="inline-flex min-h-11 items-center underline underline-offset-4">Về Hôm nay</Link>
            </div>
          </div>
        </div>

        <div className="khung max-w-3xl! space-y-12 pt-10">
          {result.parts.length > 0 && (
            <section>
              <h2 className="text-xl">Phiếu kết quả từng phần</h2>
              <PartList parts={result.parts} vstep={vstep} />
              {lr && (
                <details className="mt-3">
                  <summary className="noi inline-flex min-h-11 items-center">Điểm này tính thế nào?</summary>
                  <p>ETS, đơn vị ra đề TOEIC, không công bố bảng đổi số câu đúng ra điểm. Trang này chia đều theo tỉ lệ đúng rồi để một khoảng dư. Đề rút gọn ít câu nên khoảng rộng hơn. Dùng để so các lần thi với nhau, đừng coi là điểm thi thật.</p>
                </details>
              )}
              {vstepData && (
                <details className="mt-3">
                  <summary className="noi inline-flex min-h-11 items-center">Điểm VSTEP ước tính này tính thế nào?</summary>
                  <p>Theo Quyết định 729/QĐ-BGDĐT, mỗi kỹ năng VSTEP bậc 3–5 chấm thang 0–10 làm tròn 0,5 điểm; trung bình 4 kỹ năng từ 4,0–5,5 là Bậc 3 (B1), 6,0–8,0 là Bậc 4 (B2), 8,5–10,0 là Bậc 5 (C1). Trang đổi tỉ lệ câu đúng phần Nghe (35 câu) và Đọc (40 câu) ra khoảng ±0,5 điểm để tham khảo; đây không phải kết quả thi chính thức.</p>
                </details>
              )}
            </section>
          )}
          {hasOpen && (
            <section className="space-y-4">
              {vstep && <h2 className="text-xl">Phần Viết và Nói</h2>}
              {!practice && data.ungraded > 0 && data.ai && <><p>Bài đã được máy dò các ý và lỗi hay gặp. Muốn có điểm ước tính thì nhờ AI đọc.</p><GradeButton id={data.id} count={data.ungraded} /></>}
              {!practice && !data.ai && <p>Trang chưa nối với AI nên chưa cho điểm phần {vstep ? "Viết và Nói" : "này"}. Bạn tự so từng câu với bài mẫu và danh sách ý bên dưới.</p>}
              {practice && <p>Chế độ Luyện có gợi ý không chấm điểm. Bạn đối chiếu từng câu với góp ý và bài mẫu bên dưới.</p>}
              {!practice && result.open && <p>AI chấm từng câu theo thang điểm ETS công bố, rồi cộng lại và để một khoảng dư. AI chỉ đọc được phần chữ nên không chấm phát âm, ngữ điệu.</p>}
              {!practice && vstepData && (vstepData.writing || vstepData.speaking) && <p>Điểm Viết (Bài 1 chiếm 1/3, Bài 2 chiếm 2/3) và Nói do AI ước tính từ phần chữ nên không chấm phát âm, ngữ điệu và không phải điểm chính thức.</p>}
            </section>
          )}

          {byPart.map(([part, list]) => <PartDetail key={part} part={part} groups={list} />)}
        </div>
      </main>
    </Dictionary>
  );
}

function PartList({ parts, vstep }: { parts: { part: Part; right: number; total: number }[]; vstep: boolean }) {
  return (
    <ul className="danh-sach mt-1">
      {parts.map((p) => {
        const pct = Math.round((p.right / p.total) * 100);
        const status = pct >= 80 ? { text: "Vững", cls: "text-dung", icon: "check" as const } : pct >= 60 ? { text: "Khá", cls: "text-chu-phu", icon: "blank" as const } : { text: "Cần luyện", cls: "text-sai", icon: "cross" as const };
        return (
          <li key={p.part} className="flex flex-col gap-1.5 py-3 sm:grid sm:grid-cols-[12rem_minmax(0,1fr)_13.5rem_auto] sm:items-center sm:gap-x-4">
            <div className="flex items-baseline justify-between gap-2 sm:contents">
              <span className="font-semibold">{PART_NAME[p.part]}</span>
              <Link href={vstep ? "/vstep#huong-dan-vstep" : `/toeic#${p.part}`} className="noi inline-flex min-h-11 items-center text-sm sm:order-4">{vstep ? "Hướng dẫn" : "Luyện"}</Link>
            </div>
            <span className="h-2 bg-ke sm:order-2" aria-hidden><span className="block h-full bg-bang" style={{ width: `${pct}%` }} /></span>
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
    <section>
      <h2 className="text-xl">{PART_NAME[part]}</h2>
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
      <h3 className="font-normal!"><strong className="mr-2 tabular-nums">{item.number}.</strong><span lang={/[À-ỹ]/.test(item.prompt) ? undefined : "en"} className="text-lg">{item.prompt}</span></h3>
      {item.image && <div className="mt-3 max-w-sm"><Photo image={item.image} /></div>}
      {item.options && (
        <ul className="mt-2 space-y-1">
          {item.options.filter((o) => o.right || o.mine).sort((a, b) => Number(b.right) - Number(a.right)).map((o) => (
            <li key={o.text} className={`flex items-start gap-2 ${o.right ? "text-dung" : "text-sai"}`}>
              <Icon name={o.right ? "check" : "cross"} className="mt-1 size-5" /><span><span className="font-semibold">{o.right ? "Đáp án" : "Bạn chọn"}: </span><span lang="en" className="text-lg"><Tap text={o.text} /></span></span>
            </li>
          ))}
          {item.blank && <li className="text-chu-phu">Bạn chưa chọn câu này.</li>}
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
