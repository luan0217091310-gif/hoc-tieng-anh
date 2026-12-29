"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./ui.tsx";

const LINKS = [
  { href: "/hom-nay", name: "Hôm nay", icon: "today" },
  { href: "/tu-chon", name: "Tự chọn", icon: "pick" },
  { href: "/on-lai", name: "Ôn lại", icon: "review" },
  { href: "/tien-bo", name: "Tiến bộ", icon: "progress" },
] as const;

export function Nav({ name }: { name: string }) {
  const path = usePathname();
  return (
    <>
      <header className="tren-bang bg-bang text-white">
        <div className="khung flex min-h-14 items-center gap-6">
          <Link href="/hom-nay" className="mr-auto py-2 font-bold">Học tiếng Anh</Link>
          <nav aria-label="Các mục chính" className="hidden gap-1 sm:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}
                className="flex min-h-14 items-center border-b-3 border-transparent px-3 hover:border-white/50 aria-[current=page]:border-phan aria-[current=page]:font-semibold">
                {l.name}
              </Link>
            ))}
          </nav>
          <Link href="/tai-khoan" className="flex min-h-11 max-w-36 items-center underline decoration-white/40 underline-offset-4 hover:decoration-white">
            <span className="truncate">{name}</span>
          </Link>
        </div>
      </header>
      <nav aria-label="Các mục chính" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] sm:hidden">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}
            className="flex min-h-15 flex-col items-center justify-center gap-0.5 border-t-3 border-transparent text-sm text-chu-phu aria-[current=page]:border-bang aria-[current=page]:font-semibold aria-[current=page]:text-bang">
            <Icon name={l.icon} />
            {l.name}
          </Link>
        ))}
      </nav>
    </>
  );
}
