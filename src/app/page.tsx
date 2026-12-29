import Link from "next/link";
import { redirect } from "next/navigation";
import { TryIt } from "@/components/try-it.tsx";
import { currentUser } from "@/lib/auth.ts";

export default async function Welcome() {
  if (await currentUser()) redirect("/hom-nay");
  return (
    <main>
      <section className="tren-bang bg-bang text-white">
        <div className="khung py-6 sm:py-10">
          <div className="mb-10 flex items-center justify-between gap-4 sm:mb-16">
            <span className="font-bold">Học tiếng Anh</span>
            <Link href="/dang-nhap" className="inline-flex min-h-11 items-center underline underline-offset-4">Đăng nhập</Link>
          </div>
          <h1 className="max-w-2xl text-3xl sm:text-4xl">Yếu phần nào, học phần đó nhiều hơn</h1>
          <p className="mt-3 max-w-xl text-white/85">Đo riêng nghe, nói, đọc, viết, rồi xếp bài theo đúng chỗ bạn còn thiếu. Từ A2 đến B2, có mục tiêu TOEIC.</p>
          <TryIt />
        </div>
      </section>
      <section className="khung grid gap-8 py-12 sm:grid-cols-3">
        {[
          ["Mỗi kỹ năng một mức", "Đọc đã B1 mà nói mới A2 thì hai phần nhận bài khác nhau."],
          ["Câu sai sẽ quay lại", "Làm sai hôm nay, vài ngày sau gặp lại đúng câu đó, tới khi nhớ hẳn."],
          ["Dừng lúc nào cũng được", "Năm phút hay hai tiếng tùy bạn. Vào lại là tiếp đúng câu đang dở, nghỉ lâu không mất gì."],
        ].map(([title, text]) => (
          <div key={title} className="border-t-2 border-bang pt-4">
            <h2 className="text-lg">{title}</h2>
            <p className="mt-1 text-chu-phu">{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
