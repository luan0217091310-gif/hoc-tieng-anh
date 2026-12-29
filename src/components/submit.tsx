"use client";
import { useFormStatus } from "react-dom";

/** Nút gửi biểu mẫu, tự khóa trong lúc chờ để không gửi hai lần. */
export function Submit({ children, className = "nut nut-chinh", waiting = "Đang mở…", ...rest }: React.ComponentProps<"button"> & { waiting?: string }) {
  const { pending } = useFormStatus();
  return (
    <button {...rest} type="submit" className={className} disabled={pending || rest.disabled}>
      {pending ? waiting : children}
    </button>
  );
}
