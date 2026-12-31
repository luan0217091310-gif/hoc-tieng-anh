"use client";
import { useEffect, useState } from "react";
import { Cards } from "@/components/cards.tsx";
import { Capy } from "@/components/landing/capy.tsx";
import { Art, Empty } from "@/components/tranh.tsx";
import { keepReply, readyCards, sendReplies, useCarried } from "@/lib/mang-theo.ts";
import type { Card } from "@/lib/vocab.ts";

const SESSION = 15;
const day = (iso: string) => new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(iso));

export function Away() {
  const pack = useCarried();
  const [round, setRound] = useState<Card[]>();
  const [online, setOnline] = useState(true);
  const [back, setBack] = useState("/hom-nay");
  useEffect(() => {
    const look = () => setOnline(navigator.onLine);
    look(); window.addEventListener("online", look); window.addEventListener("offline", look);
    const asked = new URLSearchParams(location.search).get("ve");
    if (asked?.startsWith("/") && !asked.startsWith("//") && !asked.includes("\\")) setBack(asked);
    return () => { window.removeEventListener("online", look); window.removeEventListener("offline", look); };
  }, []);
  useEffect(() => { if (online) void sendReplies(); }, [online]);

  if (round) return <Cards key={round[0].word} initial={round} more={0} away={{ keep: (word, remembered) => keepReply({ word, remembered, at: Date.now() }), leave: () => setRound(undefined) }} />;

  const ready = readyCards(pack), next = pack.cards.find((c) => !ready.includes(c) && !pack.replies.some((r) => r.word === c.word));
  return (
    <main className="khung max-w-4xl! content-center py-10">
      <p className="mb-6 flex items-center gap-2 font-to text-2xl font-extrabold"><Capy className="size-9" />CapyUp</p>
      <p className="font-semibold text-chu-phu">{online ? "Đang có mạng" : "Đang mất mạng"}</p>
      <h1 className="mt-1 text-3xl sm:text-[2.75rem]">{ready.length ? `Vẫn ôn được ${ready.length} từ` : "Thẻ mang theo"}</h1>
      <div className="mt-8">
        {ready.length ? (
          <section className="giay to-giay flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-10 sm:text-left">
            <Art name="c-the" eager className="nhay-len h-48 w-auto sm:h-60" />
            <div>
              <p className="sm:text-lg">Thẻ và hình đã nằm sẵn trên máy này. Bạn cứ ôn, khi có mạng thì lịch ôn tự cập nhật.</p>
              <button type="button" className="nut nut-chinh nut-to mt-5" onClick={() => setRound(ready.slice(0, SESSION))}>Ôn {Math.min(SESSION, ready.length)} từ</button>
            </div>
          </section>
        ) : <Empty title={pack.cards.length ? "Hôm nay hết thẻ cần ôn" : "Máy này chưa mang thẻ nào"}>{next ? `Lượt gần nhất là ${day(next.due)}.` : "Khi có mạng, vào Ôn lại rồi bấm “Mang thẻ theo”."}</Empty>}
      </div>
      {pack.replies.length > 0 && <p className="mt-6 font-semibold">{pack.replies.length} từ đã ôn đang chờ có mạng để ghi vào lịch.</p>}
      <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href={back} className={online ? "nut nut-vien" : "noi inline-flex min-h-11 items-center"}>{online ? "Quay lại trang" : "Thử kết nối lại"}</a>
        {!online && <span className="text-chu-phu">Các phần khác cần có mạng mới mở được. Bài đang dở vẫn giữ nguyên chỗ.</span>}
      </p>
    </main>
  );
}
