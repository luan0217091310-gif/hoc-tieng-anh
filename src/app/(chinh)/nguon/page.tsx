import { PHOTOS } from "@content/anh.ts";

export const metadata = { title: "Nguồn ảnh, giọng đọc và từ điển" };

export default function Sources() {
  return (
    <div className="khung max-w-3xl! pt-8">
      <h1 className="text-3xl">Nguồn ảnh, giọng đọc và từ điển</h1>
      <p className="mt-4">Câu hỏi, bài đọc, hội thoại và lời giải được viết mới cho trang này, không lấy từ đề thi thật. TOEIC là nhãn hiệu của ETS; trang này không do ETS làm hay xác nhận.</p>
      <h2 className="mt-8 text-xl">Giọng đọc</h2>
      <p>Tạo bằng mô hình mã nguồn mở Kokoro 82M (giấy phép Apache 2.0), không phải giọng người thật.</p>
      <h2 className="mt-8 text-xl">Chấm phát âm</h2>
      <p>Dùng mô hình mở wav2vec2-base-en-phoneme-ctc-41h (giấy phép Apache 2.0) và ONNX Runtime Web (giấy phép MIT), chạy ngay trong trình duyệt của bạn. Giọng thu không gửi đi đâu.</p>
      <h2 className="mt-8 text-xl">Phiên âm</h2>
      <p>Theo từ điển CMU Pronouncing Dictionary của Đại học Carnegie Mellon, giọng Mỹ.</p>
      <h2 className="mt-8 text-xl">Ảnh</h2>
      <p>Lấy từ StockSnap và Wikimedia Commons, giấy phép CC0, dùng tự do.</p>
      <ul className="danh-sach mt-2">
        {Object.entries(PHOTOS).map(([name, [by, url, alt]]) => (
          <li key={name} className="py-2"><a href={url} className="noi inline-flex min-h-11 items-center" rel="noreferrer" target="_blank">{alt}</a><p className="text-chu-phu">Ảnh của {by}</p></li>
        ))}
      </ul>
    </div>
  );
}
