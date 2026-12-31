import Link from "@/components/di.tsx";

export type FilterChoice = [name: string, href: string, on: boolean];

export function Filter({ label, options, compact = false }: { label: string; options: FilterChoice[]; compact?: boolean }) {
  return (
    <div className="grid gap-x-4 gap-y-1 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center">
      <span className="font-semibold">{label}</span>
      <div className={compact ? "grid grid-cols-3 gap-2 py-1 sm:flex sm:flex-wrap" : "flex flex-wrap gap-2 py-1"}>
        {options.map(([name, href, on]) => (
          <Link key={name} href={href} scroll={false} aria-current={on ? "true" : undefined}
            className="flex min-h-11 items-center justify-center rounded-o border border-vien bg-mat px-2.5 text-sm hover:bg-bang-nhat aria-[current=true]:border-bang aria-[current=true]:bg-bang aria-[current=true]:font-semibold aria-[current=true]:text-white sm:px-4 sm:text-base">
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
