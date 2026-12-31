import { redirect } from "next/navigation";
import Link from "@/components/di.tsx";
import { StartDrill, StartPlacement, StartStep, stepTitle } from "@/components/start.tsx";
import { CELL_STYLE, levelOf } from "@/components/stats/muc-ngay.ts";
import { Empty, PageHead, Paper } from "@/components/tranh.tsx";
import { Icon, SkillLines } from "@/components/ui.tsx";
import { drillSize } from "@/lib/chon-cau.ts";
import { reached, targetAbility } from "@/lib/engine.ts";
import { levelText, shortDay as short, SKILL_NAME, WRITING } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { formatStudyTime, type DaySession } from "@/lib/stats.ts";
import { dayInVietnam, getAbilities } from "@/lib/study.ts";
import { getWeek, getWeeks, isMonday, mondayOf, type Moved, type Next, type Week } from "@/lib/tuan.ts";

export const metadata = { title: "Tổng kết tuần" };

const WEEKDAYS = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"];
const SHORT = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const SHOWN = 6;
const range = (w: { monday: string }) => `${short(w.monday)} tới ${short(new Date(Date.parse(`${w.monday}T00:00:00Z`) + 6 * 86_400_000).toISOString().slice(0, 10))}`;
const count = (n: number, unit: string) => (n ? `${n} ${unit}` : null);
const list = (parts: (string | null)[]) => parts.filter(Boolean).join(", ");

export default async function WeekPage({ searchParams }: { searchParams: Promise<{ tuan?: string }> }) {
  const { user, profile } = await requireLearner();
  const { tuan } = await searchParams;
  if (tuan !== undefined && !isMonday(tuan)) redirect("/tuan");
  const [week, weeks, abilities] = await Promise.all([getWeek(user.id, profile, tuan ?? mondayOf()), getWeeks(user.id), getAbilities(user.id)]);
  const others = weeks.filter((w) => w.monday !== week.monday);
  const when = week.current ? "Tuần này" : `Tuần ${range(week)}`;

  return (
    <div className="khung">
      <PageHead title="Tổng kết tuần" art="c-ghi-chu" wall="vang" back={{ href: "/tien-bo", name: "Tiến bộ" }}
        actions={!week.current && <Link href="/tuan" className="nut nut-vien">Xem tuần này</Link>}>
        {when}{week.current && `, từ ${range(week)}`}. Bạn đã học gì, chỗ nào vững hơn và nên học gì tiếp.
      </PageHead>

      {week.empty ? (
        <div className="mt-10">
          <Empty art="c-nghi" title={week.current ? "Tuần này chưa có bài nào" : "Tuần đó chưa có bài nào"}
            action={week.current && <Link href="/hom-nay" className="nut nut-chinh">Mở bài hôm nay</Link>}>
            {week.current ? "Học bài nào thì bài đó hiện ở đây. Những gì đã học vẫn còn nguyên." : "Chọn một tuần khác ở bên dưới để xem lại."}
          </Empty>
        </div>
      ) : (
        <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Learned week={week} />
          <div className="grid gap-y-12">
            {week.next && <NextUp next={week.next} current={week.current} />}
            <Paper title="Đã vững" art="o-cup">
              {week.solid.length > 0 ? (
                <ul className="danh-sach mt-3">
                  {week.solid.map(({ type, right }) => (
                    <li key={type.id} className="flex gap-3 py-3"><span className="mt-0.5 text-dung"><Icon name="check" /></span><span><strong className="block">{type.name}</strong><span className="text-chu-phu tabular-nums">đúng {right} câu trong tuần, năm câu gần nhất đúng hết</span></span></li>
                  ))}
                </ul>
              ) : <p className="mt-2">Chưa đủ dữ liệu để nói. Một loại câu đúng liền năm câu thì mới gọi là vững.</p>}
            </Paper>
          </div>
          <Skills week={week} target={targetAbility(profile.toeic, abilities)} />
        </div>
      )}

      {others.length > 0 && (
        <Paper title={week.current ? "Các tuần trước" : "Tuần khác"} note="Chỉ ghi những tuần có học." className="mt-12">
          <Weeks weeks={others.slice(0, 8)} />
          {others.length > 8 && <details className="mt-1"><summary className="noi inline-flex min-h-11 items-center">Xem thêm {others.length - 8} tuần</summary><Weeks weeks={others.slice(8)} /></details>}
        </Paper>
      )}
    </div>
  );
}

function Learned({ week: { stats, sessions, extra, monday } }: { week: Week }) {
  const acc = stats.totalGraded > 0 ? Math.round((stats.totalRight / stats.totalGraded) * 100) : null;
  const today = dayInVietnam();
  const more = [count(extra.words, "lượt ôn từ"), count(extra.diary, `trang ${WRITING.diary.toLowerCase()}`), count(extra.writing, "đoạn viết từng bước")];
  return (
    <Paper title="Đã học gì" art="o-nhat-ky">
      {stats.totalQuestions > 0 && (
        <p className="mt-2 text-lg tabular-nums">
          {list([count(stats.totalLessons, "bài xong"), count(stats.totalQuestions, "câu đã làm"), acc === null ? null : `đúng ${acc}%`])}. Chừng {formatStudyTime(stats.totalSeconds)}.
        </p>
      )}
      {more.some(Boolean) && <p className="mt-1 text-chu-phu tabular-nums">{stats.totalQuestions > 0 ? "Ngoài ra còn " : "Đã có "}{list(more)}.</p>}
      <ol className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2" aria-label="Số câu mỗi ngày trong tuần">
        {stats.days.map((d, i) => {
          const level = levelOf(d.questions);
          return (
            <li key={d.day} className="text-center">
              <span className="sr-only">{WEEKDAYS[i]} {short(d.day)}: {d.questions ? `${d.questions} câu` : d.day > today ? "chưa tới" : "không có lượt học"}</span>
              <span aria-hidden className="block text-sm text-chu-phu">{SHORT[i]}</span>
              <span aria-hidden className={`mt-1 grid h-14 place-items-center rounded-[14px] font-to text-lg font-bold tabular-nums ${CELL_STYLE[level]} ${level >= 3 ? "text-mat" : ""} ${d.day > today ? "opacity-45" : ""}`}>{d.questions || ""}</span>
              <span aria-hidden className="mt-1 block text-xs text-chu-phu tabular-nums">{short(d.day)}</span>
            </li>
          );
        })}
      </ol>
      {sessions.length > 0 && (
        <>
          <Sessions list={sessions.slice(0, SHOWN)} />
          {sessions.length > SHOWN && <details><summary className="noi inline-flex min-h-11 items-center">Xem thêm {sessions.length - SHOWN} lượt học</summary><Sessions list={sessions.slice(SHOWN)} /></details>}
        </>
      )}
      <p className="sr-only">Tuần bắt đầu từ {short(monday)}.</p>
    </Paper>
  );
}

const Sessions = ({ list }: { list: DaySession[] }) => (
  <ul className="danh-sach mt-4">
    {list.map((s) => (
      <li key={s.id}>
        <Link href={s.href} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 hover:bg-bang-nhat">
          <span className="font-semibold">{s.title}</span>
          <span className="text-chu-phu tabular-nums">{s.questions} câu{s.graded > 0 && `, đúng ${s.right} trên ${s.graded}`}</span>
        </Link>
      </li>
    ))}
  </ul>
);

function movedText({ from, to, up }: Moved) {
  const now = levelText(reached(to));
  if (from === undefined) return `mới có số đo đầu tiên: ${now}`;
  if (!up) return `chưa đổi rõ, vẫn quanh mức ${now}`;
  const old = levelText(reached(from));
  return old === now ? `nhích lên, đang ở mức ${now}` : `nhích từ ${old} lên ${now}`;
}

function Skills({ week: { moved, unknown, current }, target }: { week: Week; target: number }) {
  if (!moved.length && !unknown.length) return null;
  const order = [...moved].sort((a, b) => Number(b.up) - Number(a.up));
  return (
    <Paper title="Kỹ năng nào nhích lên" art="o-bac-thang" note="Chỉ tính những kỹ năng có học trong tuần." className="lg:col-span-2">
      <div className="mt-4 grid gap-x-10 gap-y-6 lg:grid-cols-2">
        <ul className="danh-sach">
          {order.map((m) => (
            <li key={m.skill} className="flex gap-3 py-3">
              <span className={`mt-0.5 ${m.up ? "text-dung" : "text-chu-phu"}`}><Icon name={m.up ? "check" : "next"} /></span>
              <span><strong>{SKILL_NAME[m.skill]}</strong> <span className={m.up ? "" : "text-chu-phu"}>{movedText(m)}</span></span>
            </li>
          ))}
          {unknown.map((s) => (
            <li key={s} className="flex gap-3 py-3 text-chu-phu"><span className="mt-0.5"><Icon name="next" /></span><span><strong className="text-chu">{SKILL_NAME[s]}</strong> chưa đo{current ? ", mới làm ít câu nên chưa biết mức" : ""}</span></li>
          ))}
        </ul>
        {moved.length > 0 && <SkillLines skills={order.map((m) => ({ skill: m.skill, value: m.to, past: m.up ? m.from : undefined }))} target={target} pastText="đầu tuần" />}
      </div>
    </Paper>
  );
}

function NextUp({ next, current }: { next: Next; current: boolean }) {
  const title = current ? "Một thứ nên học tiếp" : "Hay vướng nhất tuần đó";
  if (next.kind === "loi") return (
    <Paper title={title} art="o-kinh-lup">
      <p className="mt-2 text-lg font-bold">{next.type.name}</p>
      <p className="mt-1">Vì trong tuần {current ? "này " : ""}sai {next.wrong} trên {next.total} câu loại này, nhiều hơn các loại khác. {next.type.why}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <StartDrill focus={next.type.id} className={current ? "nut nut-chinh" : "nut nut-vien"}>Luyện {drillSize(next.type)} câu loại này</StartDrill>
        {next.type.grammar && <Link href={`/ngu-phap/${next.type.grammar}`} className="noi inline-flex min-h-11 items-center">Đọc lại ngữ pháp</Link>}
      </div>
    </Paper>
  );
  if (next.kind === "do") return (
    <Paper title={title} art="o-kinh-lup">
      <p className="mt-2 text-lg font-bold">Đo phần {SKILL_NAME[next.skill]}</p>
      <p className="mt-1">Vì bạn đã học {SKILL_NAME[next.skill]} trong tuần mà chưa đo, nên bài gợi ý có thể dễ hoặc khó quá.</p>
      <div className="mt-4"><StartPlacement skill={next.skill} className="nut nut-chinh">Đo phần {SKILL_NAME[next.skill]}</StartPlacement></div>
    </Paper>
  );
  return (
    <Paper title={title} art="o-kinh-lup">
      <p className="mt-2 text-lg font-bold">{stepTitle(next.step)}</p>
      <p className="mt-1">{next.step.reason}</p>
      <div className="mt-4"><StartStep step={next.step} className="nut nut-chinh">Học bài này</StartStep></div>
    </Paper>
  );
}

const Weeks = ({ weeks }: { weeks: { monday: string; questions: number; words: number }[] }) => (
  <ul className="danh-sach mt-2">
    {weeks.map((w) => (
      <li key={w.monday}>
        <Link href={w.monday === mondayOf() ? "/tuan" : `/tuan?tuan=${w.monday}`} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 hover:bg-bang-nhat">
          <span className="font-semibold tabular-nums">{w.monday === mondayOf() ? "Tuần này" : `Tuần ${range(w)}`}</span>
          <span className="text-chu-phu tabular-nums">{list([count(w.questions, "câu"), count(w.words, "lượt ôn từ")])}</span>
        </Link>
      </li>
    ))}
  </ul>
);
