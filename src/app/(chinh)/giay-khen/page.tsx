import Link from "@/components/di.tsx";
import { Certificate } from "@/components/giay-khen.tsx";
import { Empty, PageHead } from "@/components/tranh.tsx";
import { getMerits } from "@/lib/giay-khen.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Giấy khen" };

export default async function Page() {
  const { user } = await requireLearner();
  const merits = await getMerits(user.id);
  return (
    <div className="khung">
      <PageHead title="Giấy khen" art="c-dung" wall="vang" back={{ href: "/tien-bo", name: "Tiến bộ" }}>Chọn điều bạn muốn ghi, tải ảnh về hoặc gửi cho bạn bè. Số nào cũng lấy từ bài bạn đã làm.</PageHead>
      {merits.length ? <Certificate name={user.name} merits={merits} today={new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format()} />
        : <div className="mt-10"><Empty art="c-nghi" title="Chưa có gì để ghi" action={<Link href="/hom-nay" className="nut nut-chinh">Học bài đầu tiên</Link>}>Xong một bài hoặc lưu vài từ là có tờ giấy khen đầu tiên.</Empty></div>}
    </div>
  );
}
