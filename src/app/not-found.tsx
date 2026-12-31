import Link from "@/components/di.tsx";
import { Sentence } from "@/components/ui.tsx";

export default function NotFound() {
  return (
    <main className="tren-bang min-h-dvh bg-bang text-white">
      <div className="khung py-20">
        <h1 className="font-normal"><Sentence text="This page does not ___." className="text-4xl" /></h1>
        <p className="mt-4 text-white/85">Địa chỉ này không có trang nào, hoặc bài thuộc về tài khoản khác.</p>
        <Link href="/hom-nay" className="nut nut-phan mt-8">Về trang Hôm nay</Link>
      </div>
    </main>
  );
}
