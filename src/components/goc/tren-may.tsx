"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearTakes, countTakes } from "@/lib/ban-thu.ts";
import { dropCards, useCarried } from "@/lib/mang-theo.ts";
import { AMBIENT, ambientChoice, playAmbient, type Ambient } from "@/lib/tieng-nen.ts";
import { chime, soundSwitch } from "@/lib/tieng.ts";
import { tourSeen } from "./lam-quen.tsx";

/** Hai lựa chọn về tiếng: tiếng hiệu đúng sai và tiếng nền khi làm bài. Bấm vào là nghe thử. */
export function SoundChoices() {
  const chimes = soundSwitch.use(), under = ambientChoice.use();
  useEffect(() => () => playAmbient("tat"), []);
  return (
    <>
      <div><h3 className="text-lg">Tiếng hiệu khi đúng, sai, xong bài</h3>
        <div role="group" aria-label="Tiếng hiệu" className="mt-2 flex flex-wrap gap-2">{([["bat", "Bật"], ["tat", "Tắt"]] as const).map(([v, name]) => <button key={v} type="button" className="chip" aria-pressed={chimes === v} onClick={() => { soundSwitch.set(v); if (v === "bat") chime("dung"); }}>{name}</button>)}</div></div>
      <div><h3 className="text-lg">Tiếng nền khi làm bài</h3>
        <div role="group" aria-label="Tiếng nền" className="mt-2 flex flex-wrap gap-2">{(Object.keys(AMBIENT) as Ambient[]).map((a) => <button key={a} type="button" className="chip" aria-pressed={under === a} onClick={() => { ambientChoice.set(a); playAmbient(a); }}>{AMBIENT[a]}</button>)}</div>
        <p className="mt-2 text-sm text-chu-phu">Bấm để nghe thử ngay. Khi làm bài nghe, bài nói thì tiếng nền tự tắt.</p></div>
    </>
  );
}

/** Những thứ chỉ nằm trong trình duyệt này: bản thu giọng, thẻ mang theo, lần làm quen. */
export function OnThisDevice() {
  const router = useRouter(), carried = useCarried();
  const [takes, setTakes] = useState(0);
  const [asking, setAsking] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => { void countTakes().then(setTakes); }, []);
  const wipe = () => clearTakes().then(() => { setTakes(0); setAsking(false); setNote("Đã xóa bản thu trên máy này."); }, () => setNote("Chưa xóa được. Bạn đóng các thẻ khác của trang rồi thử lại."));
  return (
    <>
      <ul className="danh-sach mt-2">
        <li className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div><h3 className="text-lg">Bản thu giọng của bạn</h3><p className="text-chu-phu">{takes ? `Đang giữ ${takes} bản để nghe lại và so với bây giờ.` : "Chưa có bản nào trên máy này."}</p></div>
          {takes > 0 && (asking
            ? <span className="flex flex-wrap gap-2"><button type="button" autoFocus className="nut nut-vien" onClick={() => setAsking(false)}>Giữ lại</button><button type="button" className="nut nut-vien text-sai!" onClick={() => void wipe()}>Xóa hẳn {takes} bản</button></span>
            : <button type="button" className="nut nut-vien" onClick={() => setAsking(true)}>Xóa bản thu</button>)}
        </li>
        <li className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div><h3 className="text-lg">Thẻ từ mang theo</h3><p className="text-chu-phu">{carried.cards.length ? `Đang giữ ${carried.cards.length} thẻ để ôn khi mất mạng.` : "Chưa mang thẻ nào. Trang Ôn lại có nút để tải thẻ về máy."}</p></div>
          {carried.cards.length > 0 && <button type="button" className="nut nut-vien" onClick={() => void dropCards().then(() => setNote("Đã bỏ thẻ mang theo khỏi máy này. Từ của bạn vẫn còn nguyên."))}>Bỏ khỏi máy</button>}
        </li>
        <li className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div><h3 className="text-lg">Làm quen với trang</h3><p className="text-chu-phu">Capybara chỉ lại bốn chỗ hay dùng.</p></div>
          <button type="button" className="nut nut-vien" onClick={() => { tourSeen.set("chua"); router.push("/hom-nay"); }}>Xem lại</button>
        </li>
      </ul>
      <p role="status" className="mt-2 font-semibold text-dung empty:hidden">{note}</p>
    </>
  );
}
