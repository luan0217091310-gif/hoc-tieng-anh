import { TRANH, type Tranh } from "@/lib/tranh.ts";
import { Flying } from "./canh.tsx";
import Link from "./di.tsx";
import { Icon } from "./ui.tsx";

/** Tranh đất sét. Tên mục luôn nằm cạnh nên tranh chỉ để nhìn, trừ khi truyền `alt`. */
export function Art({ name, className = "", alt = "", eager }: { name: Tranh; className?: string; alt?: string; eager?: boolean }) {
  const [w, h] = TRANH[name];
  return <img src={`/tranh/${name}.webp`} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} className={`tranh ${className}`} />;
}

const WALL = { xanh: "bg-xanh/45", vang: "bg-vang/35", hong: "bg-hong/35", troi: "bg-troi/45", cam: "bg-cam/25" } as const;
export type Wall = keyof typeof WALL;

type HeadProps = {
  title: React.ReactNode; art?: Tranh; wall?: Wall; back?: { href: string; name: string }; children?: React.ReactNode; actions?: React.ReactNode;
  /** Thay tranh capybara bằng ảnh riêng của trang, ví dụ hình chủ đề. */
  picture?: React.ReactNode;
};

/** Đầu trang: một mảng tường lớp học, bên phải là capybara đứng trên kệ gỗ, cầm đúng món đồ của mục đó. */
export function PageHead({ title, art, wall = "vang", back, children, actions, picture }: HeadProps) {
  return (
    <div className="pt-4 sm:pt-6">
      {back && <Link href={back.href} className="noi mb-1 inline-flex min-h-11 items-center gap-1.5"><Icon name="back" />{back.name}</Link>}
      <header className={`relative mt-6 rounded-[30px] ${WALL[wall]} ${art || picture ? "sm:mt-10" : ""}`}>
        <div className={`pl-[min(1.25rem,5.5vw)] pr-5 pb-5 pt-5 sm:px-9 sm:pb-9 sm:pt-8 ${art || picture ? "min-h-32 content-center pr-[min(9rem,40vw)]! sm:min-h-52 sm:pr-72! lg:min-h-60 lg:pr-96!" : ""}`}>
          <h1 className="text-[min(2rem,11vw)] leading-[1.15] sm:text-[2.75rem]">{title}</h1>
          {children && <div className="mt-2 max-w-2xl text-pretty sm:text-lg">{children}</div>}
          {actions && <div className={`mt-5 flex flex-wrap items-center gap-3 ${art || picture ? "max-sm:-mr-4" : ""}`}>{actions}</div>}
        </div>
        {(art || picture) && (
          <div className="pointer-events-none absolute bottom-0 right-3 flex w-[min(8rem,35.5vw)] flex-col items-center sm:right-8 sm:w-60 lg:right-12 lg:w-72">
            {picture ?? <Art name={art!} eager className="nhay-len h-[min(9rem,40vw)] w-auto max-w-none sm:h-56 lg:h-64" />}
          </div>
        )}
        <div className="ke-go absolute inset-x-3 -bottom-2 -z-0 h-3! sm:inset-x-5" aria-hidden />
      </header>
      <div className="h-5" aria-hidden />
    </div>
  );
}

/** Khối trống: chú capybara nằm chờ, một câu vì sao và một việc làm tiếp. */
export function Empty({ art = "c-ngu", title, children, action }: { art?: Tranh; title: string; children?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="giay hien flex flex-col items-center gap-2 px-6 py-8 text-center sm:flex-row sm:gap-8 sm:px-10 sm:text-left">
      <Art name={art} className="h-40 w-auto sm:h-48" />
      <div><h2 className="text-2xl">{title}</h2>{children && <div className="mt-1 max-w-lg text-chu-phu">{children}</div>}{action && <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">{action}</div>}</div>
    </div>
  );
}

/** Một tờ giấy trên bàn: khối nội dung chính của mọi trang trong. Món đồ ở góc nhô ra khỏi mép giấy cho biết khối nói về gì. */
export function Paper({ id, title, art, note, action, className = "", children }: { id?: string; title: React.ReactNode; art?: Tranh; note?: React.ReactNode; action?: React.ReactNode; className?: string; children?: React.ReactNode }) {
  return (
    <section id={id} tabIndex={id ? -1 : undefined} className={`giay to-giay relative scroll-mt-28 outline-none! ${className}`}>
      {art && <Art name={art} className="pointer-events-none absolute -top-8 right-4 h-20 w-auto sm:-top-10 sm:right-7 sm:h-24" />}
      <div className={`flex flex-wrap items-baseline justify-between gap-x-4 ${art ? "pr-24 sm:pr-32" : ""}`}><h2 className="text-2xl">{title}</h2>{action}</div>
      {note && <p className={`mt-0.5 max-w-2xl text-chu-phu ${art ? "pr-20 sm:pr-28" : ""}`}>{note}</p>}
      {children}
    </section>
  );
}
