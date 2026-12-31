"use client";
import { useActionState } from "react";
import { createClassAction, joinClassAction, setShareAction } from "@/lib/actions.ts";
import { SHARE_NAME, type Share } from "@/lib/labels.ts";
import { Submit } from "../submit.tsx";

const Shares = ({ on = [] }: { on?: Share[] }) => (
  <ul className="danh-sach">
    {(Object.keys(SHARE_NAME) as Share[]).map((s) => (
      <li key={s}>
        <label className="flex cursor-pointer gap-3.5 py-3">
          <input type="checkbox" name="share" value={s} defaultChecked={on.includes(s)} className="mt-1 size-6 shrink-0 accent-bang" />
          <span><strong>{SHARE_NAME[s].name}</strong><span className="block text-chu-phu">{SHARE_NAME[s].hint}</span></span>
        </label>
      </li>
    ))}
  </ul>
);

export function JoinForm({ code }: { code: string }) {
  const [state, action] = useActionState(joinClassAction, {});
  return (
    <form action={action}>
      <input type="hidden" name="code" value={code} />
      <h3 className="mt-6 text-lg">Muốn cho xem thêm thì tự bật</h3>
      <p className="text-chu-phu">Để trống cả bốn cũng vào lớp được. Đổi lại lúc nào cũng được.</p>
      <Shares />
      <p role="alert" className="mt-2 font-semibold text-sai empty:hidden">{state.error}</p>
      <Submit className="nut nut-chinh nut-to mt-4" waiting="Đang vào lớp…">Vào lớp này</Submit>
    </form>
  );
}

export function ShareForm({ id, on }: { id: string; on: Share[] }) {
  const [state, action] = useActionState(setShareAction, {});
  return (
    <form action={action}>
      <input type="hidden" name="class" value={id} />
      <Shares key={on.join()} on={on} />
      <p role="status" className="mt-2 font-semibold text-dung empty:hidden">{state.done}</p>
      <Submit className="nut nut-vien mt-3" waiting="Đang lưu…">Lưu lựa chọn</Submit>
    </form>
  );
}

export function NewClass() {
  const [state, action] = useActionState(createClassAction, {});
  return (
    <form action={action} className="mt-3">
      <label className="block"><span className="mb-1 block font-semibold">Tên lớp</span><input name="name" required maxLength={60} defaultValue={state.name} placeholder="Ví dụ: Tiếng Anh tối thứ Ba" autoComplete="off" /></label>
      <p role="alert" className="mt-2 font-semibold text-sai empty:hidden">{state.error}</p>
      <Submit className="nut nut-chinh mt-4" waiting="Đang tạo…">Tạo lớp</Submit>
    </form>
  );
}
