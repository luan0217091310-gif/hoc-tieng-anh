import Link from "@/components/di.tsx";

export type FilterChoice = [name: string, href: string, on: boolean];

export function Filter({ label, options, compact = false }: { label: string; options: FilterChoice[]; compact?: boolean }) {
  return (
    <div className="grid gap-x-4 gap-y-1 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center">
      <span className="font-semibold">{label}</span>
      <div className={compact ? "grid grid-cols-3 gap-2 py-1 sm:flex sm:flex-wrap" : "flex flex-wrap gap-2 py-1"}>
        {options.map(([name, href, on]) => (
          <Link key={name} href={href} scroll={false} aria-current={on ? "true" : undefined}
            className="chip flex">
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
