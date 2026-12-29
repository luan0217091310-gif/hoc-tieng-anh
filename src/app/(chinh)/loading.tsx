/** Mở nhanh thì không thấy khung này: nó chỉ hiện sau 0,2 giây. */
export default function Loading() {
  return (
    <div className="khung cho-tai pt-8" role="status">
      <span className="sr-only">Đang mở trang…</span>
      <div className="h-9 w-56 rounded-o bg-ke" />
      <div className="mt-8 space-y-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-16 rounded-o bg-ke/60" />)}</div>
    </div>
  );
}
