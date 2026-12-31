import Link from "@/components/di.tsx";
import { PARTS, type Part } from "@content/types.ts";
import { ExamShelf } from "@/components/exam/ke-de.tsx";
import { StartExam, StartLesson } from "@/components/start.tsx";
import { EXAMS, scoreText } from "@/lib/exam.ts";
import { getExams, type ExamCard, type ExamPast } from "@/lib/exam-store.ts";
import { PART_GUIDE, PART_NAME, SET_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getToeicAnalysis, MIN_PART_SAMPLE } from "@/lib/stats.ts";
import { getLessons, getLessonStatus, getPartScores } from "@/lib/study.ts";
import { LessonRow } from "@/components/bai.tsx";
import { PageHead, Paper } from "@/components/tranh.tsx";

export const metadata = { title: "TOEIC" };

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

function examAccuracySummary(past: ExamPast): string | null {
  const totals = past.result.parts.reduce((acc, p) => ({ right: acc.right + p.right, total: acc.total + p.total }), { right: 0, total: 0 });
  return totals.total > 0 ? `đúng ${totals.right}/${totals.total} câu` : null;
}

/** Số của đề đầy đủ 200 câu, null nếu là đề rút gọn, Nói hoặc Viết. */
const fullNumber = (set: string) => Number(/^de-(\d+)$/.exec(set)?.[1]) || null;

/** Một đề: tên, tình trạng, nút thi thật và nút luyện có gợi ý. */
function ExamLine({ card: { set, questions, open, openPractice }, main, note = EXAMS[set].about }: { card: ExamCard; main: boolean; note?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <div className="min-w-0 flex-1 basis-60">
        <p className="font-semibold">{SET_NAME[set]} <span className="font-normal text-chu-phu">{EXAMS[set].minutes}</span></p>
        <p className="text-chu-phu">
          {open
            ? `Đang thi dở (${open.answered}/${questions} câu, đồng hồ đang dừng).`
            : openPractice
              ? `Đang luyện dở (${openPractice.answered}/${questions} câu, có gợi ý).`
              : note}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {open ? (
          <Link href={`/thi/${open.id}`} className={`nut ${main ? "nut-chinh" : "nut-vien"}`} aria-label={`Làm tiếp ${SET_NAME[set]}`}>Làm tiếp</Link>
        ) : (
          <StartExam set={set} mode="that" className={`nut ${main && !openPractice ? "nut-chinh" : "nut-vien"}`} label={`Thi ${SET_NAME[set]}`}>Thi</StartExam>
        )}
        {openPractice ? (
          <Link href={`/thi/${openPractice.id}`} className={`nut ${main && !open ? "nut-chinh" : "nut-vien"}`} aria-label={`Luyện tiếp ${SET_NAME[set]}`}>Luyện tiếp</Link>
        ) : (
          <StartExam set={set} mode="luyen" className="nut nut-vien" label={`Luyện có gợi ý ${SET_NAME[set]}`}>Luyện có gợi ý</StartExam>
        )}
      </div>
    </div>
  );
}

export default async function Toeic() {
  const { user, profile } = await requireLearner();
  const [{ cards, past }, lessons, status, scores, analysis] = await Promise.all([
    getExams(user.id), getLessons(), getLessonStatus(user.id), getPartScores(user.id), getToeicAnalysis(user.id),
  ]);
  const parts = PARTS.filter((p) => lessons.some((l) => l.part === p));
  const score = (p: Part) => scores.find((s) => s.part === p);
  const short = cards.find((c) => c.set === "de-ngan");
  const full = cards.filter((c) => fullNumber(c.set));
  const speakWrite = cards.filter((c) => c !== short && !fullNumber(c.set));
  const isDone = (c: ExamCard) => past.some((p) => p.set === c.set);
  const doneFull = full.filter(isDone).length;
  // Kệ mở sẵn đề đang dở, rồi tới đề đầu tiên chưa làm.
  const pick = full.find((c) => c.open) ?? full.find((c) => c.openPractice) ?? full.find((c) => !isDone(c)) ?? full[0]!;
  // Một nút cam: việc đang dở trước, chưa thi lần nào thì đề rút gọn, rồi tới đề đầy đủ kế tiếp.
  const main = (cards.find((c) => c.open) ?? cards.find((c) => c.openPractice) ?? (short && !isDone(short) && !doneFull ? short : pick)).set;
  const hasHistory = past.length > 0 || analysis.recentPractice.length > 0;

  return (
    <div className="khung">
      <PageHead title="TOEIC" art="c-thi" wall="troi" actions={<>
        <a className="nut nut-vien" href="#luyen-tung-phan">Luyện từng phần</a>
        <a className="noi inline-flex min-h-11 items-center" href="#phan-tich">Phân tích</a>
        <Link className="noi inline-flex min-h-11 items-center" href="/vstep">Thi thử VSTEP</Link>
        <Link className="noi inline-flex min-h-11 items-center" href="/ielts">Thi thử IELTS</Link>
      </>}>
        Chọn <strong>Thi như thật</strong> để đo khoảng điểm đúng giờ, hoặc <strong>Luyện có gợi ý</strong> để xem hướng dẫn trước từng phần và gợi ý từng câu (không tính điểm). {profile.toeic ? `Mục tiêu của bạn: ${profile.toeic} điểm.` : <>Bạn chưa đặt điểm mục tiêu, <Link href="/bat-dau" className="noi">đặt ở đây</Link>.</>}
      </PageHead>

      <div className="mt-10 grid grid-cols-1 items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Paper title="Phòng thi thử" art="o-de-thi">
          <div className="py-4">{short && <ExamLine card={short} main={main === short.set} />}</div>

          <h3 className="mt-2 border-t-2 border-ke pt-5 text-xl">Đề đầy đủ</h3>
          <p className="text-chu-phu">Mỗi đề 200 câu khác nhau, đúng số câu và thời gian như thi thật.{doneFull > 0 && ` Bạn đã làm ${doneFull} trên ${full.length} đề.`}</p>
          <ExamShelf start={fullNumber(pick.set)!} booklets={full.map((card) => {
            const last = past.find((p) => p.set === card.set);
            return {
              no: fullNumber(card.set)!, state: card.open || card.openPractice ? "do" : last ? "xong" : "chua",
              panel: <ExamLine card={card} main={fullNumber(main) !== null} note={<>
                {EXAMS[card.set].about}
                {last ? <span className="mt-1 block">Lần gần nhất ({date(last.at)}): {scoreText(last.result)}{last.mode === "that" && ", ước tính"}.</span>
                  : card === pick && doneFull > 0 && <span className="mt-1 block">Đây là đề kế tiếp bạn chưa làm.</span>}
              </>} />,
            };
          })} />

          <h3 className="mt-8 border-t-2 border-ke pt-5 text-xl">Đề Nói và Viết</h3>
          <ul className="danh-sach">
            {speakWrite.map((card) => <li key={card.set} className="py-4"><ExamLine card={card} main={main === card.set} /></li>)}
          </ul>
        </Paper>

        <Paper title="Lịch sử làm bài" art="o-cup">
          {hasHistory ? (
            <>
              {past.length > 0 && (
                <>
                  <ul className="danh-sach mt-1">
                    {past.slice(0, 5).map((p) => {
                      const summary = examAccuracySummary(p);
                      return (
                        <li key={p.id}>
                          <Link href={`/thi/${p.id}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 hover:bg-bang-nhat">
                            <span className="font-semibold tabular-nums">{scoreText(p.result)}</span>
                            <span className="text-sm text-chu-phu tabular-nums">
                              {SET_NAME[p.set]}{p.mode === "luyen" ? " (luyện)" : ""}, {date(p.at)}{summary ? ` · ${summary}` : ""}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  {past.length > 5 && (
                    <details className="mt-1">
                      <summary className="noi inline-flex min-h-11 items-center">Xem thêm {past.length - 5} lần thi trước</summary>
                      <ul className="danh-sach">
                        {past.slice(5, 20).map((p) => {
                          const summary = examAccuracySummary(p);
                          return (
                            <li key={p.id}>
                              <Link href={`/thi/${p.id}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 hover:bg-bang-nhat">
                                <span className="font-semibold tabular-nums">{scoreText(p.result)}</span>
                                <span className="text-sm text-chu-phu tabular-nums">
                                  {SET_NAME[p.set]}{p.mode === "luyen" ? " (luyện)" : ""}, {date(p.at)}{summary ? ` · ${summary}` : ""}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </details>
                  )}
                </>
              )}

              {analysis.recentPractice.length > 0 && (
                <div className={past.length > 0 ? "mt-6" : "mt-1"}>
                  {past.length > 0 && <h3 className="text-base font-bold">Bài luyện gần đây</h3>}
                  <ul className="danh-sach mt-1">
                    {analysis.recentPractice.slice(0, 5).map((r) => (
                      <li key={r.studyId}>
                        <Link href={`/hoc/${r.studyId}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 hover:bg-bang-nhat">
                          <span className="font-semibold">{r.title}</span>
                          <span className="text-sm text-chu-phu tabular-nums">
                            {r.score !== null ? `đúng ${Math.round(r.score * 100)}%` : "đã làm"} · {date(r.at)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <p className="mt-2 text-chu-phu">Chưa có lần thi hay bài luyện TOEIC nào. Đề rút gọn là chỗ bắt đầu tốt.</p>
          )}
        </Paper>
      </div>

      <section id="phan-tich" tabIndex={-1} className="giay to-giay mt-12 scroll-mt-28">
        <h2 className="text-2xl">Phân tích kết quả TOEIC</h2>
        <p className="mt-1 text-chu-phu">Gộp từ bài luyện từng phần và đề thi thử trong 90 ngày qua.</p>

        {analysis.parts.length === 0 ? (
          <p className="mt-3">
            Chưa đủ dữ liệu để phân tích phần yếu. Bạn có thể <a href="#luyen-tung-phan" className="noi">chọn một phần ở dưới</a> hoặc thi thử Đề rút gọn ở trên.
          </p>
        ) : (
          <div className="mt-6 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-lg">Phần nào hay sai</h3>
              {!analysis.weakestPart && (
                <p className="mt-1 text-sm text-chu-phu">
                  Chưa đủ dữ liệu để xếp hạng phần yếu (mỗi phần cần tối thiểu {MIN_PART_SAMPLE} câu). Dưới đây là số câu bạn đã làm:
                </p>
              )}
              <ul className="danh-sach mt-2">
                {analysis.parts.map((p) => {
                  const weak = p.enough && p.accuracy < 60;
                  const statusLabel = !p.enough ? `Chưa đủ dữ liệu (< ${MIN_PART_SAMPLE} câu)` : weak ? "Cần luyện thêm" : "Khá ổn";
                  const barTone = !p.enough ? "bg-ke" : weak ? "bg-sai" : "bg-bang";
                  const badgeTone = !p.enough ? "text-chu-phu" : weak ? "text-sai font-semibold" : "text-dung font-semibold";
                  const mark = !p.enough ? "—" : weak ? "×" : "✓";
                  return (
                    <li key={p.part} className="py-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="font-semibold">{PART_NAME[p.part]}</span>
                        <span className="text-sm tabular-nums">
                          đúng {p.right}/{p.total} câu{p.enough ? ` (${p.accuracy}%)` : ""}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-ke/60" aria-hidden>
                          <div className={`h-full rounded-full ${barTone}`} style={{ width: `${Math.max(4, p.accuracy)}%` }} />
                        </div>
                        <span className={`shrink-0 text-xs ${badgeTone}`}>
                          <span aria-hidden>{mark} </span>{statusLabel}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <h3 className="mt-8 text-lg">Sai kiểu gì</h3>
              {analysis.patterns.length > 0 ? (
                <ul className="danh-sach mt-2">
                  {analysis.patterns.map((pt) => (
                    <li key={`${pt.part}-${pt.point}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                      <span>
                        <strong>{pt.point}</strong>{" "}
                        <span className="text-sm text-chu-phu">{PART_NAME[pt.part]}</span>
                      </span>
                      <span className="text-sm text-chu-phu tabular-nums">sai {pt.wrong} trên {pt.total} câu</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-chu-phu">Chưa ghi nhận câu sai nào trong 90 ngày qua.</p>
              )}
            </div>

            <div>
              <h3 className="text-lg">Nên luyện gì tiếp</h3>
              {analysis.nextSteps.length > 0 ? (
                <ul className="danh-sach mt-2">
                  {analysis.nextSteps.map((step) => (
                    <li key={step.lesson.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 sm:flex-nowrap">
                      <div className="min-w-0 flex-1 basis-52">
                        <p className="font-semibold leading-snug">
                          {step.lesson.title}{" "}
                          <span className="font-normal text-chu-phu">{step.lesson.level}</span>
                        </p>
                        <p className="mt-1 text-sm text-chu-phu">{step.reason}</p>
                      </div>
                      <StartLesson
                        id={step.lesson.id}
                        className="nut nut-vien shrink-0"
                        label={`${step.kind === "open" ? "Làm tiếp" : "Luyện ngay"}: ${step.lesson.title}`}
                      >
                        {step.kind === "open" ? "Làm tiếp" : "Luyện ngay"}
                      </StartLesson>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-chu-phu">
                  Chưa đủ dữ liệu để chọn bài sát điểm yếu (cần ít nhất {MIN_PART_SAMPLE} câu ở một phần). Bạn có thể làm thử Đề rút gọn hoặc chọn một phần ở bên dưới.
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 id="luyen-tung-phan" tabIndex={-1} className="scroll-mt-28 text-2xl">Luyện từng phần</h2>
        {analysis.weakestPart && (
          <p className="mt-1">
            {PART_NAME[analysis.weakestPart.part]} đang yếu nhất: đúng {analysis.weakestPart.right} trên {analysis.weakestPart.total} câu gần đây.
          </p>
        )}
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-2">
          {parts.map((p) => {
            const s = score(p);
            return (
              <section key={p} id={p} className="giay to-giay scroll-mt-28">
                <h3 className="text-xl">{PART_NAME[p]}</h3>
                <p className="text-chu-phu">{PART_GUIDE[p]}{s && s.total >= MIN_PART_SAMPLE && ` Bạn đúng ${Math.round((s.right / s.total) * 100)}% của ${s.total} câu đã làm.`}</p>
                <ul className="danh-sach mt-1">
                  {lessons.filter((l) => l.part === p).map((l) => <LessonRow key={l.id} id={l.id} title={l.title} about={`${l.level}. `} st={status.get(l.id)} />)}
                </ul>
              </section>
            );
          })}
        </div>
        <p className="mt-8 text-chu-phu">Muốn luyện Nói và Viết theo từng dạng thì làm <Link href="/tu-chon?kynang=noi" className="noi">bài Nói</Link>, <Link href="/tu-chon?kynang=viet" className="noi">bài Viết</Link>, rồi thi thử các đề ở trên.</p>
      </section>
    </div>
  );
}
