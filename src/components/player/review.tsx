import { REVIEWER } from "@/lib/labels.ts";
import type { Review } from "@/lib/rules.ts";
import { Icon } from "../ui.tsx";

/** Góp ý cho bài nói, bài viết. Luôn ghi rõ ai xem: AI hay máy dò theo quy tắc. */
export function ReviewView({ review, title = "Góp ý" }: { review: Review & { notice?: string }; title?: string }) {
  const { notes, points, by, praise, notice } = review;
  return (
    <section id="gop-y" className="scroll-mt-28 space-y-5" aria-label={title}>
      <div>
        <h3 className="text-lg">{title}</h3>
        <p className="text-sm text-chu-phu">{REVIEWER[by]}{by === "ai" ? ". AI có thể nhầm, bạn thấy lạ thì cứ giữ câu của mình." : ": chỉ bắt được các lỗi hay gặp, nên không báo lỗi chưa chắc là bài đã đúng hết."}</p>
        {notice && <p className="mt-1 font-semibold">{notice}</p>}
      </div>
      {praise && <p className="flex gap-2"><Icon name="check" className="mt-0.5 size-5 text-dung" />{praise}</p>}
      {points.length > 0 && (
        <ul className="space-y-1.5">
          {points.map((p) => (
            <li key={p.text} className="flex gap-2">
              <Icon name={p.ok ? "check" : "blank"} className={`mt-0.5 size-5 ${p.ok ? "text-dung" : p.maybe ? "text-chu-phu" : "text-sai"}`} />
              <span>{p.text}<span className={p.ok || p.maybe ? "text-chu-phu" : "font-semibold text-sai"}>{p.ok ? ": đã có" : p.maybe ? ": máy chưa nhận ra, bạn tự xem lại" : ": chưa thấy"}</span></span>
            </li>
          ))}
        </ul>
      )}
      {notes.length > 0 && (
        <ol className="danh-sach">
          {notes.map((n, i) => (
            <li key={i} className="py-3">
              <p lang="en" className="text-lg"><mark className="bg-sai-nhat text-sai underline decoration-2 underline-offset-4">{n.quote}</mark>{n.fix && <><span aria-hidden> → </span><span className="sr-only" lang="vi">, sửa thành </span><strong className="text-dung">{n.fix}</strong></>}</p>
              <p>{n.hint}</p>
            </li>
          ))}
        </ol>
      )}
      {notes.length === 0 && <p>{by === "ai" ? "Không thấy lỗi nào đáng sửa." : "Không thấy lỗi nào trong danh sách lỗi hay gặp."}</p>}
    </section>
  );
}
