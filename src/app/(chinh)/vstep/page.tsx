import Link from "next/link";
import type { Part } from "@content/types.ts";
import { PartGuideTabs } from "@/components/exam/part-guide.tsx";
import { StartExam } from "@/components/start.tsx";
import { EXAMS, scoreText } from "@/lib/exam.ts";
import { getExams } from "@/lib/exam-store.ts";
import { SET_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Thi thử VSTEP (B1–C1)" };

const date = (ms: number) =>
  new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

const VSTEP_PARTS: { part: Part; count: number }[] = [
  { part: "vl1", count: 8 },
  { part: "vl2", count: 12 },
  { part: "vl3", count: 15 },
  { part: "vr1", count: 10 },
  { part: "vr2", count: 10 },
  { part: "vr3", count: 10 },
  { part: "vr4", count: 10 },
  { part: "vw1", count: 1 },
  { part: "vw2", count: 1 },
  { part: "vs1", count: 1 },
  { part: "vs2", count: 1 },
  { part: "vs3", count: 1 },
];

const VSTEP_SKILLS = [
  { name: "Nghe hiểu", detail: "35 câu (3 phần: 8 thông báo, 3 hội thoại, 3 bài nói)", time: "40 phút" },
  { name: "Đọc hiểu", detail: "40 câu (4 bài đọc tăng dần từ B1 đến C1)", time: "60 phút" },
  { name: "Viết", detail: "2 bài: viết thư ≥ 120 từ (1/3 điểm) và bài luận ≥ 250 từ (2/3 điểm)", time: "60 phút" },
  { name: "Nói", detail: "3 phần: tương tác xã hội, thảo luận giải pháp, phát triển chủ đề", time: "12 phút" },
];

export default async function VstepPage() {
  const { user } = await requireLearner();
  const { cards, past } = await getExams(user.id, "vstep");

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-3xl">Thi thử VSTEP (Bậc 3–5 · B1–C1)</h1>
        <a className="noi inline-flex min-h-11 items-center" href="#huong-dan-vstep">Hướng dẫn từng phần</a>
      </div>
      <p className="mt-2 max-w-2xl">
        Đề tự viết mới theo cấu trúc định dạng VSTEP bậc 3 đến bậc 5 (Quyết định 729/QĐ-BGDĐT). Kết quả sau khi nộp là khoảng ước tính trên thang 10 để tự luyện, không phải điểm hay chứng chỉ chính thức.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <section>
          <h2 className="text-xl">Phòng thi thử VSTEP</h2>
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

          <div className="mt-8 rounded-khoi border border-ke bg-mat p-5">
            <h3 className="text-lg">Cấu trúc 4 kỹ năng (tổng ~172 phút)</h3>
            <ul className="danh-sach mt-2">
              {VSTEP_SKILLS.map((s) => (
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
              <strong className="font-semibold text-chu">Quy đổi bậc tham khảo (thang 0–10, làm tròn 0,5):</strong>{" "}
              4,0–5,5 điểm: Bậc 3 (B1) · 6,0–8,0 điểm: Bậc 4 (B2) · 8,5–10,0 điểm: Bậc 5 (C1).
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl">Các lần đã làm VSTEP</h2>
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
            <p className="mt-2 text-chu-phu">Chưa có lần làm đề VSTEP nào. Bạn có thể bắt đầu bằng chế độ Luyện có gợi ý để làm quen 4 kỹ năng.</p>
          )}
        </section>
      </div>

      <div id="huong-dan-vstep" className="scroll-mt-6">
        <PartGuideTabs parts={VSTEP_PARTS} />
      </div>
    </div>
  );
}
