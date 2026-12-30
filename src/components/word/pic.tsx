/** Hình minh họa của một từ. Tên từ nằm ngay cạnh nên hình không cần chữ thay thế, trừ khi truyền vào. */
export function Pic({ id, alt = "", className = "size-24" }: { id: number; alt?: string; className?: string }) {
  return <img src={`/tu/${id}.webp`} alt={alt} width={298} height={298} loading="lazy" decoding="async" className={`${className} hinh-tu shrink-0 object-contain`} />;
}
