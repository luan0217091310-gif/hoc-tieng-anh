"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { wakeSound } from "@/lib/tieng.ts";
import Link, { LEAVING } from "./di.tsx";
import { Capy } from "./landing/capy.tsx";
import { ThemeToggle } from "./landing/theme.tsx";
import { SearchButton } from "./tim.tsx";
import { Icon } from "./ui.tsx";

const LINKS = [
  { href: "/hom-nay", name: "Hôm nay", icon: "today" },
  {
    href: "/luyen-tap",
    name: "Luyện tập",
    icon: "pick",
    also: ["/tu-chon", "/tu-vung", "/cum-tu", "/tu-dien", "/nghe-noi", "/ngoai-doi", "/noi-troi-chay", "/phat-am", "/giao-tiep", "/truyen", "/podcast", "/video", "/ngu-phap", "/chu-de", "/ghi-chu", "/lop"],
  },
  { href: "/on-lai", name: "Ôn lại", icon: "review", also: ["/so-loi"] },
  { href: "/toeic", name: "TOEIC", icon: "exam", also: ["/vstep", "/ielts"] },
  { href: "/tien-bo", name: "Tiến bộ", icon: "progress", also: ["/ke-sach", "/giay-khen", "/tuan"] },
] as const satisfies readonly { href: string; name: string; icon: string; also?: readonly string[] }[];

/** Vệt phấn chạy trên thanh trên cùng khi trang mới tới chậm hơn 0,2 giây. */
function Leaving() {
  const path = usePathname();
  const [from, setFrom] = useState<string>();
  useEffect(() => {
    const go = () => setFrom(window.location.pathname);
    window.addEventListener(LEAVING, go);
    window.addEventListener("pointerdown", wakeSound, { once: true, passive: true });
    return () => { window.removeEventListener(LEAVING, go); window.removeEventListener("pointerdown", wakeSound); };
  }, []);
  return from === path ? <div role="status" className="vet-phan absolute inset-x-6 bottom-0 h-1 overflow-hidden rounded-full"><span className="sr-only">Đang mở trang…</span></div> : null;
}

export function Nav({ name, admin }: { name: string; admin: boolean }) {
  const path = usePathname();
  const at = (...hrefs: string[]) => (hrefs.some((h) => path === h || path.startsWith(`${h}/`)) ? "page" as const : undefined);
  return (
    <>
      <header className="sticky top-0 z-30 px-[min(0.75rem,3.4vw)] pt-3 sm:px-6" style={{ viewTransitionName: "thanh-tren" }}>
        <div className="giay relative mx-auto flex max-w-[71rem] items-center gap-[min(0.375rem,1.7vw)] rounded-[24px]! py-1.5 pl-[min(0.75rem,3.4vw)] pr-[min(0.5rem,2.3vw)] whitespace-nowrap sm:gap-2 sm:pl-4">
          <Link href="/hom-nay" className="mr-auto flex min-h-11 items-center gap-[min(0.5rem,2.3vw)] rounded-o font-to text-[min(1.5rem,7.2vw)] font-extrabold md:text-2xl"><Capy className="size-[min(2.25rem,11vw)] md:size-9" />CapyUp</Link>
          <nav aria-label="Các mục chính" className="hidden gap-0.5 md:flex xl:gap-1">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={at(l.href, ...("also" in l ? l.also : []))}
                className="flex min-h-11 items-center gap-2 rounded-o px-2 font-semibold hover:bg-ke/70 aria-[current=page]:bg-bang aria-[current=page]:text-white xl:px-3.5">
                <Icon name={l.icon} className="hidden size-5 xl:block" />{l.name}
              </Link>
            ))}
          </nav>
          {admin && <Link href="/quan-ly" aria-current={at("/quan-ly")} className="hidden min-h-11 items-center gap-2 rounded-o px-3 font-semibold hover:bg-ke/70 aria-[current=page]:bg-bang aria-[current=page]:text-white lg:flex"><Icon name="gear" />Quản lý</Link>}
          <SearchButton />
          <ThemeToggle className="grid size-11 max-md:size-[min(2.75rem,14vw)] shrink-0 place-items-center rounded-o text-cam-chu hover:bg-ke/70" />
          <Link href="/tai-khoan" aria-label={`Tài khoản của ${name}`} data-nhan={name} aria-current={at("/tai-khoan")}
            className="grid size-11 max-md:size-[min(2.75rem,14vw)] shrink-0 place-items-center rounded-full bg-cam font-to text-lg font-extrabold text-[#331d0d] shadow-[0_3px_0_var(--color-cam-mep)] active:translate-y-0.5 active:shadow-none">
            {name.trim().split(/\s+/).at(-1)?.[0]?.toUpperCase() ?? "?"}
          </Link>
          <Leaving />
        </div>
      </header>
      <nav aria-label="Các mục chính" style={{ viewTransitionName: "thanh-duoi" }}
        className="fixed inset-x-2 bottom-[calc(0.5rem+env(safe-area-inset-bottom))] z-30 grid grid-cols-5 gap-1 rounded-[24px] bg-mat p-1.5 shadow-[0_5px_0_var(--color-mep),0_14px_30px_var(--color-bong)] md:hidden">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={at(l.href, ...("also" in l ? l.also : []))}
            className="flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-[18px] text-center text-[min(0.75rem,4.4vw)] font-semibold min-[380px]:text-[min(0.8125rem,4.4vw)] leading-tight text-chu-phu aria-[current=page]:bg-bang aria-[current=page]:text-white">
            <Icon name={l.icon} className="size-[min(1.25rem,8vw)]" />
            {l.name}
          </Link>
        ))}
      </nav>
    </>
  );
}
