import Link from "../di.tsx";
import { Art } from "../tranh.tsx";

const THINGS = [
  { href: "/nghe-noi", art: "o-nghe", name: "Nghe" },
  { href: "/phat-am", art: "o-noi", name: "Nói" },
  { href: "/truyen", art: "o-doc", name: "Đọc" },
  { href: "/tu-chon?kynang=viet", art: "o-viet", name: "Viết" },
  { href: "/tu-vung", art: "o-tu", name: "Từ vựng" },
] as const;

/** Bàn học: món đồ nào mở phần đó. Chữ khắc trên cạnh bàn ngay dưới món đồ. */
export function Desk() {
  return (
    <nav aria-label="Đồ trên bàn học" className="ban-hoc">
      <ul className="khung lan-luot grid grid-cols-5 gap-1 sm:gap-4 lg:pr-[24rem]">
        {THINGS.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="mon-do group flex flex-col items-center font-to text-[0.95rem] font-bold leading-tight sm:text-xl">
              <span className="flex h-16 items-end sm:h-28"><Art name={t.art} eager className="nhac max-h-14 w-auto max-w-[min(4rem,17vw)] sm:max-h-28 sm:max-w-36" /></span>
              <span className="mt-2 flex min-h-11 items-center px-1 text-center sm:mt-3">{t.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
