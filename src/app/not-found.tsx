import Link from "@/components/di.tsx";
import { Board } from "@/components/bang.tsx";
import { Sentence } from "@/components/ui.tsx";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh content-center pb-16">
      <Board art="c-nghi" title={<Sentence text="This page does not ___." />} actions={<Link href="/hom-nay" className="nut nut-phan nut-to">Về trang Hôm nay</Link>}>
        Địa chỉ này không có trang nào, hoặc bài thuộc về tài khoản khác.
      </Board>
    </main>
  );
}
