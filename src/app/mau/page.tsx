import Link from "next/link";

export const metadata = { title: "So sánh mẫu trang đầu" };

const samples = [
  {
    id: "a", title: "A. Bảng rộng",
    idea: "Thử điền từ trước khi đọc giới thiệu.",
    benefit: "Thấy câu hỏi ngay. Bảng rộng nên câu nằm gọn trên một dòng ở máy tính.",
    cost: "Phải đọc xuống dưới mới thấy cách xếp bài. Nút đăng ký lùi xuống khi mở giải thích.",
  },
  {
    id: "b", title: "B. Hai cột",
    idea: "Đặt lời giới thiệu cạnh bảng học thử.",
    benefit: "Thấy ngay mục đích của trang. Trên máy tính, có thể đăng ký và thử bài trong cùng một màn.",
    cost: "Câu ngắn vẫn xuống hai dòng. Trên điện thoại phải đọc qua phần giới thiệu mới đến bài thử.",
  },
  {
    id: "c", title: "C. Từng bước",
    idea: "Đặt lộ trình ngay cạnh bài thử trên máy tính.",
    benefit: "Dễ thấy bài tiếp theo. Có thể mở từng ví dụ mà vẫn nhìn được câu thử trên máy tính.",
    cost: "Có nhiều mục để đọc cùng lúc. Nút đăng ký nằm cuối trang.",
  },
];

export default function Page() {
  return (
    <main className="khung py-8 sm:py-12">
      <h1 className="text-3xl">Chọn mẫu trang đầu</h1>
      <p className="mt-4 max-w-2xl">Mình đề xuất <strong>mẫu B</strong> vì người mới thấy ngay cách học và có thể thử một câu trước khi đăng ký.</p>
      <p className="mt-2 text-chu-phu">Bấm vào ảnh để thử. Cả ba mẫu dùng cùng một câu và cùng lộ trình. Trang thật vẫn giữ nguyên.</p>
      <div className="mt-8 danh-sach">
        {samples.map(({ id, title, idea, benefit, cost }) => (
          <section key={id} className="grid items-center gap-6 py-8 md:grid-cols-2">
            <Link className="block" href={`/mau/${id}`}>
              <img src={`/mau-17/${id}-1440.png`} alt={`Mở mẫu ${title}`} className="w-full border border-ke" />
            </Link>
            <div>
              <h2 className="text-2xl">{title}</h2>
              <p className="mt-2">{idea}</p>
              <p className="mt-4 text-chu-phu"><strong>Điểm mạnh.</strong> {benefit}</p>
              <p className="mt-2 text-chu-phu"><strong>Đánh đổi.</strong> {cost}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link className="nut nut-vien" href={`/mau/${id}`}>Thử mẫu {id.toUpperCase()}</Link>
                <a className="noi inline-flex min-h-11 items-center" href={`/mau-17/${id}-390.png`}>Ảnh điện thoại</a>
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
