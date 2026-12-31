import Link from "@/components/di.tsx";
import type { Part } from "@content/types.ts";
import { PartGuideTabs } from "@/components/exam/part-guide.tsx";
import { StartExam } from "@/components/start.tsx";
import { EXAMS, FAMILIES, scoreText, type Family } from "@/lib/exam.ts";
import { getExams } from "@/lib/exam-store.ts";
import { SET_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { Art, PageHead } from "@/components/tranh.tsx";

const date = (ms: number) =>
  new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

type Props = {
  family: Exclude<Family, "toeic">;
  title: string;
  intro: string;
  /** Tổng thời gian ghi cạnh tên bảng cấu trúc. */
  length: string;
  skills: { name: string; detail: string; time: string }[];
  scale: { title: string; text: string };
  parts: { part: Part; count: number }[];
};

/** Trang của một kỳ thi liền bốn kỹ năng: vào phòng thi, cấu trúc đề, các lần đã làm, hướng dẫn từng phần. */
export async function FourSkillsPage({ family, title, intro, length, skills, scale, parts }: Props) {
  const { user } = await requireLearner();
  const { cards, past } = await getExams(user.id, family);
  const { name } = FAMILIES[family];
  const guide = `huong-dan-${family}`;

  return (
    <div className="khung">
      <PageHead title={title} art="c-thi" wall={family === "vstep" ? "xanh" : "hong"} actions={<a className="nut nut-vien" href={`#${guide}`}>Hướng dẫn từng phần</a>}>{intro}</PageHead>

      <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="giay to-giay relative">
          <Art name="o-dong-ho" className="pointer-events-none absolute -top-10 right-7 h-24 w-auto" /><h2 className="text-2xl">Phòng thi thử {name}</h2>
          <ul className="danh-sach mt-1">
            {cards.map(({ set, questions, open, openPractice }) => (
              <li key={set} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
                <div className="min-w-0 flex-1 basis-60">
                  <p className="font-semibold">
                    {SET_NAME[set]} <span className="font-normal text-chu-phu">{EXAMS[set].minutes}</span>
                  </p>
                  <p className="text-chu-phu">
                    {open
                      ? `Đang thi dở (${open.answered}/${questions} câu, đồng hồ đang dừng).`
                      : openPractice
                        ? `Đang luyện dở (${openPractice.answered}/${questions} câu, có gợi ý).`
                        : EXAMS[set].about}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {open ? (
                    <Link href={`/thi/${open.id}`} className="nut nut-chinh" aria-label={`Làm tiếp ${SET_NAME[set]}`}>Làm tiếp</Link>
                  ) : (
                    <StartExam set={set} mode="that" className="nut nut-chinh" label={`Thi như thật ${SET_NAME[set]}`}>Thi như thật</StartExam>
                  )}
                  {openPractice ? (
                    <Link href={`/thi/${openPractice.id}`} className="nut nut-vien" aria-label={`Luyện tiếp ${SET_NAME[set]}`}>Luyện tiếp</Link>
                  ) : (
                    <StartExam set={set} mode="luyen" className="nut nut-vien" label={`Luyện có gợi ý ${SET_NAME[set]}`}>Luyện có gợi ý</StartExam>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="hop mt-6 p-5">
            <h3 className="text-xl">Cấu trúc 4 kỹ năng (tổng {length})</h3>
            <ul className="danh-sach mt-2">
              {skills.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-4 py-2.5">
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold">{s.name}: </span>
                    <span className="text-chu-phu">{s.detail}</span>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums text-bang">{s.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-ke pt-3 text-sm text-chu-phu">
              <strong className="font-semibold text-chu">{scale.title}:</strong> {scale.text}
            </p>
          </div>
        </section>

        <section className="giay to-giay relative">
          <Art name="o-cup" className="pointer-events-none absolute -top-10 right-6 h-20 w-auto" /><h2 className="text-2xl">Các lần đã làm {name}</h2>
          {past.length ? (
            <ul className="danh-sach mt-1">
              {past.slice(0, 10).map((p) => (
                <li key={p.id}>
                  <Link href={`/thi/${p.id}`} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 hover:bg-bang-nhat">
                    <span className="font-semibold tabular-nums">{scoreText(p.result)}</span>
                    <span className="text-chu-phu">
                      {SET_NAME[p.set]}{p.mode === "luyen" ? " (luyện)" : ""}, {date(p.at)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-chu-phu">Chưa có lần làm đề {name} nào. Bạn có thể bắt đầu bằng chế độ Luyện có gợi ý để làm quen 4 kỹ năng.</p>
          )}
        </section>
      </div>

      <div id={guide} className="scroll-mt-28">
        <PartGuideTabs parts={parts} />
      </div>
    </div>
  );
}
