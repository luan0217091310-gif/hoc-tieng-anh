"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./landing/theme.tsx";
import { Icon } from "./ui.tsx";

const LINKS = [
  { href: "/hom-nay", name: "Hôm nay", icon: "today" },
  {
    href: "/luyen-tap",
    name: "Luyện tập",
    icon: "pick",
    also: ["/tu-chon", "/tu-vung", "/tu-dien", "/nghe-noi", "/phat-am", "/giao-tiep", "/truyen", "/podcast", "/video", "/ngu-phap", "/chu-de", "/ghi-chu"],
  },
  { href: "/on-lai", name: "Ôn lại", icon: "review" },
  { href: "/toeic", name: "TOEIC", icon: "exam", also: ["/vstep", "/ielts"] },
  { href: "/tien-bo", name: "Tiến bộ", icon: "progress" },
] as const satisfies readonly { href: string; name: string; icon: string; also?: readonly string[] }[];

export function Nav({ name, admin }: { name: string; admin: boolean }) {
  const path = usePathname();
  const at = (...hrefs: string[]) => (hrefs.some((h) => path === h || path.startsWith(`${h}/`)) ? "page" as const : undefined);
  return (
    <>
      <header className="tren-bang bg-bang text-white">
        <div className="khung flex min-h-14 items-center gap-2 whitespace-nowrap sm:gap-4 lg:gap-6">
          <Link href="/hom-nay" className="mr-auto py-2 font-bold">CapyUp</Link>
          <nav aria-label="Các mục chính" className="hidden md:flex lg:gap-1">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={at(l.href, ...("also" in l ? l.also : []))}
                className="flex min-h-14 items-center border-b-3 border-transparent px-2.5 hover:border-white/50 aria-[current=page]:border-phan aria-[current=page]:font-semibold">
                {l.name}
              </Link>
            ))}
          </nav>
          {admin && <Link href="/quan-ly" aria-current={at("/quan-ly")} className="hidden min-h-11 items-center underline decoration-white/40 underline-offset-4 hover:decoration-white aria-[current=page]:font-semibold lg:flex">Quản lý</Link>}
          <ThemeToggle className="grid size-11 shrink-0 place-items-center rounded-o text-phan hover:bg-white/10" />
          <Link href="/tai-khoan" className="flex min-h-11 max-w-36 items-center underline decoration-white/40 underline-offset-4 hover:decoration-white">
            <span className="truncate">{name}</span>
          </Link>
        </div>
      </header>
      <nav aria-label="Các mục chính" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] md:hidden">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={at(l.href, ...("also" in l ? l.also : []))}
            className="flex min-h-15 flex-col items-center justify-center gap-0.5 border-t-3 border-transparent text-sm text-chu-phu aria-[current=page]:border-bang aria-[current=page]:font-semibold aria-[current=page]:text-bang">
            <Icon name={l.icon} />
            {l.name}
          </Link>
        ))}
      </nav>
    </>
  );
}
