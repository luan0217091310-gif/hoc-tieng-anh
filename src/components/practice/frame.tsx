import { Door, StudyTop } from "../khung-hoc.tsx";

/** Khung một lượt luyện: thanh trên có chỗ đang làm, giữa là câu, đáy là nút chính. Giống màn làm bài. */
export function Frame({ title, at, total, bar, children }: { title: string; at: number; total: number; bar: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Door />
      <StudyTop back="/nghe-noi" stopLong=", để sau làm tiếp" stopHint="Kết quả được lưu sau mỗi câu" title={title} place={`Câu ${at + 1}/${total}`} done={at} total={total} ambient={false} />
      {children}
      {bar}
    </div>
  );
}

export { StudyBar as Bar } from "../khung-hoc.tsx";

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
