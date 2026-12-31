import Link from "@/components/di.tsx";

/** Khung một lượt luyện: thanh trên có chỗ đang làm, giữa là câu, đáy là nút chính. Giống màn làm bài. */
export function Frame({ title, at, total, bar, children }: { title: string; at: number; total: number; bar: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-ke bg-mat">
        <div className="khung flex min-h-16 items-center gap-4">
          <Link href="/nghe-noi" className="noi inline-flex min-h-11 shrink-0 items-center" title="Kết quả được lưu sau mỗi câu">Dừng<span className="hidden sm:inline">, để sau làm tiếp</span></Link>
          <h1 className="min-w-0 flex-1 truncate text-center text-base">{title}</h1>
          <span className="shrink-0 tabular-nums text-chu-phu">Câu {at + 1}/{total}</span>
        </div>
        <div className="h-1.5 bg-ke" role="progressbar" aria-label="Đã làm" aria-valuemin={0} aria-valuemax={total} aria-valuenow={at}>
          <div className="h-full origin-left bg-bang transition-transform duration-300 ease-ra" style={{ transform: `scaleX(${at / total})` }} />
        </div>
      </header>
      {children}
      {bar}
    </div>
  );
}

export function Bar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] shadow-day">
      <div className="khung flex max-w-3xl! flex-wrap items-center gap-3 py-3">{children}</div>
    </div>
  );
}

export const OFFLINE = "Chưa gửi được vì mất mạng. Bài của bạn vẫn còn đây, bạn bấm lại khi có mạng.";

export async function post<T>(path: string, body: unknown): Promise<{ data: T } | { error: string }> {
  try {
    const response = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await response.json();
    return response.ok ? { data } : { error: data.error };
  } catch {
    return { error: OFFLINE };
  }
}
