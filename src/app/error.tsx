"use client";
import { Board } from "@/components/bang.tsx";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-dvh content-center pb-16">
      <Board art="c-loi" title="Trang này chưa mở được" actions={<button type="button" className="nut nut-phan nut-to" onClick={reset}>Thử lại</button>}>
        Bài đang học của bạn vẫn được giữ. Bấm thử lại; nếu vẫn vậy thì chờ một phút rồi mở lại trang.
      </Board>
    </main>
  );
}
