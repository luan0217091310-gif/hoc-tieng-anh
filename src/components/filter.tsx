import Link from "next/link";

export type FilterChoice = [name: string, href: string, on: boolean];

export function Filter({ label, options }: { label: string; options: FilterChoice[] }) {
  return (
    <div className="grid gap-x-4 gap-y-1 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center">
      <span className="font-semibold">{label}</span>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {options.map(([name, href, on]) => (
          <Link key={name} href={href} scroll={false} aria-current={on ? "true" : undefined}
            className="flex min-h-11 shrink-0 items-center rounded-o border border-vien bg-mat px-4 hover:bg-bang-nhat aria-[current=true]:border-bang aria-[current=true]:bg-bang aria-[current=true]:font-semibold aria-[current=true]:text-white">
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
