import type { Tranh } from "@/lib/tranh.ts";
import { Art } from "./tranh.tsx";

/** Đầu trang kết quả: bảng đen treo trong lớp, capybara đứng cạnh, kệ gỗ ở dưới. `dots` là số câu đúng trên tổng, vẽ bằng vạch phấn.
 *  Đúng chưa tới một nửa thì capybara ngồi xếp gạch cùng bạn, không đánh trống mừng. */
export function Board({ title, dots, children, actions, art = dots && dots[0] * 2 < dots[1] ? "c-ngu-phap" : "c-mung" }: { title: React.ReactNode; dots?: [right: number, total: number]; children?: React.ReactNode; actions?: React.ReactNode; art?: Tranh }) {
  return (
    <div className="lop-hoc pb-2" data-buoi="trua">
      <div className="khung max-w-5xl! pt-6 sm:pt-10">
        <div className="tren-bang bang-go bang-hien px-6 pb-7 pt-7 sm:px-10 sm:pb-10 sm:pt-10 lg:pr-80">
          <h1 className="text-3xl sm:text-[2.75rem]">{title}</h1>
          {dots && dots[1] > 0 && dots[1] <= 24 && <p className="mt-4 flex flex-wrap gap-2" aria-hidden>{Array.from({ length: dots[1] }, (_, i) => <span key={i} className={`h-4 w-9 rounded-full ${i < dots[0] ? "bg-phan" : "bg-white/20"}`} />)}</p>}
          {children && <div className="mt-3 max-w-xl text-white/90 sm:text-lg">{children}</div>}
          {actions && <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">{actions}</div>}
        </div>
        <Art name={art} eager className="nhay-len pointer-events-none relative z-10 mx-auto -mb-1 -mt-3 h-44 w-auto lg:absolute lg:bottom-7 lg:right-[max(1rem,calc(50vw-33rem))] lg:mt-0 lg:h-72" />
      </div>
      <div className="ke-go absolute inset-x-0 bottom-0 rounded-none!" aria-hidden />
    </div>
  );
}
