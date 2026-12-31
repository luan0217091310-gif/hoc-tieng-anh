"use client";
import { useEffect, useState } from "react";
import { canCarry, carryCards, sendReplies, useCarried } from "@/lib/mang-theo.ts";
import Link from "./di.tsx";
import { Icon } from "./ui.tsx";

const day = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

/** Tải thẻ tới hẹn trong tuần về máy, để ôn được trên xe hay chỗ không có mạng. */
export function CarryCards() {
  const pack = useCarried();
  const [state, setState] = useState<"" | "dang" | "xong" | "loi">("");
  const [problem, setProblem] = useState("");
  async function go() {
    if (!canCarry()) { setProblem("Trình duyệt chỉ cho mang thẻ theo khi trang chạy qua https hoặc trên chính máy này."); return setState("loi"); }
    setState("dang");
    try { await sendReplies(); await carryCards(); setState("xong"); } catch (e) { setProblem((e instanceof Error && e.message.startsWith("Phiên") && e.message) || "Chưa tải được thẻ. Bạn kiểm tra mạng rồi bấm lại."); setState("loi"); }
  }
  return (
    <div className="hop mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4">
      <div className="min-w-0 flex-1 basis-56">
        <h3 className="text-lg">Ôn khi mất mạng</h3>
        <p className="text-sm text-chu-phu">{pack.cards.length ? `Máy này đang giữ ${pack.cards.length} thẻ, tải lúc ${day(pack.at)}. Mất mạng cứ mở CapyUp là ôn được.` : "Tải thẻ tới hẹn trong tuần về máy. Có mạng lại thì lịch ôn tự cập nhật."}</p>
        {state === "xong" && <p role="status" className="mt-1 font-semibold text-dung">Đã tải xong {pack.cards.length} thẻ.</p>}
        {state === "loi" && <p role="alert" className="mt-1 font-semibold text-sai">{problem}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="nut nut-vien" disabled={state === "dang"} onClick={() => void go()}><Icon name="down" />{state === "dang" ? "Đang tải…" : pack.cards.length ? "Tải lại thẻ mới" : "Mang thẻ theo"}</button>
        {pack.cards.length > 0 && <Link href="/ngoai-tuyen" className="noi inline-flex min-h-11 items-center">Mở thử</Link>}
      </div>
    </div>
  );
}

/** Vừa mở trang hoặc vừa có mạng lại thì gửi các câu trả lời đã làm lúc mất mạng. */
export function SendReplies() {
  const [saved, setSaved] = useState(0);
  useEffect(() => {
    const go = () => void sendReplies().then((n) => { if (n) setSaved(n); });
    go(); window.addEventListener("online", go);
    return () => window.removeEventListener("online", go);
  }, []);
  useEffect(() => { if (!saved) return; const t = setTimeout(() => setSaved(0), 6000); return () => clearTimeout(t); }, [saved]);
  return <p role="status" className={saved ? "giay hien fixed inset-x-4 top-24 z-40 mx-auto w-fit px-5 py-3 font-semibold" : "sr-only"}>{saved ? `Đã cập nhật ${saved} từ bạn ôn lúc mất mạng.` : ""}</p>;
}
