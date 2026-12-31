import { placeText } from "@/lib/labels.ts";
import type { LessonStatus } from "@/lib/study.ts";
import { StartLesson } from "./start.tsx";
import { Icon } from "./ui.tsx";

/** Ô đánh dấu trước tên bài: trống là chưa học, tam giác là đang dở, dấu kiểm là đã xong. */
export const Mark = ({ state }: { state: "chua" | "do" | "xong" }) => (
  <span className={`o-dau ${state === "xong" ? "bg-dung text-mat" : state === "do" ? "bg-cam text-[#2b170a]" : "bg-nen"}`} aria-hidden>{state !== "chua" && <Icon name={state === "xong" ? "check" : "play"} />}</span>
);

/** Một bài trong danh sách. Bài được trỏ tới bằng #mã thì sáng lên. */
export function LessonRow({ id, title, about, st, size = "" }: { id: string; title: string; about: string; st?: LessonStatus; size?: string }) {
  const state = st?.open ? `Đang dở ở ${placeText(st.open)}` : st?.best != null ? `Đã học, đúng ${Math.round(st.best * 100)}%` : st?.done ? "Đã làm" : "Chưa học";
  return (
    <li id={id} className="hang-bai">
      <Mark state={st?.open ? "do" : st?.done ? "xong" : "chua"} />
      <div className="min-w-0 flex-1">
        <p className={`font-semibold leading-snug ${size}`}>{title}</p>
        <p className="text-sm text-chu-phu">{about}{state}</p>
      </div>
      <StartLesson id={id} className="nut nut-vien" label={`${st?.open ? "Làm tiếp" : "Học"}: ${title}`}>{st?.open ? "Làm tiếp" : st?.done ? "Học lại" : "Học"}</StartLesson>
    </li>
  );
}
