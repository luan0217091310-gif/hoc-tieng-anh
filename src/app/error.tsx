"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="khung py-20">
      <h1 className="text-3xl">Trang này chưa mở được</h1>
      <p className="mt-3">Bài đang học của bạn vẫn được giữ. Bấm thử lại; nếu vẫn vậy thì chờ một phút rồi mở lại trang.</p>
      <button type="button" className="nut nut-chinh mt-6" onClick={reset}>Thử lại</button>
    </main>
  );
}
