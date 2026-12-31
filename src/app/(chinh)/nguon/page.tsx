import { PHOTOS } from "@content/anh.ts";
import { PageHead } from "@/components/tranh.tsx";

export const metadata = { title: "Nguồn hình, giọng đọc và từ điển" };

export default function Sources() {
  return (
    <div className="khung max-w-5xl!">
      <PageHead title="Nguồn hình, giọng đọc và từ điển" art="c-truyen" wall="vang" />
      <div className="giay to-giay mt-6">
      <p className="max-w-3xl">Câu hỏi, bài đọc, hội thoại và lời giải được viết mới cho trang này, không lấy từ đề thi thật. TOEIC là nhãn hiệu của ETS; trang này không do ETS làm hay xác nhận.</p>
      <h2 className="mt-7 text-xl">Giọng đọc</h2>
      <p className="max-w-3xl">Tạo bằng mô hình mã nguồn mở Kokoro 82M (giấy phép Apache 2.0), không phải giọng người thật.</p>
      <h2 className="mt-7 text-xl">Chấm phát âm</h2>
      <p className="max-w-3xl">Dùng mô hình mở wav2vec2-base-en-phoneme-ctc-41h (giấy phép Apache 2.0) và ONNX Runtime Web (giấy phép MIT), chạy ngay trong trình duyệt của bạn. Giọng thu không gửi đi đâu.</p>
      <h2 className="mt-7 text-xl">Phiên âm và từ điển</h2>
      <p className="max-w-3xl">Phiên âm theo từ điển CMU Pronouncing Dictionary của Đại học Carnegie Mellon, giọng Mỹ. Nghĩa mở rộng, dạng từ và câu ví dụ lấy từ dữ liệu xuất <a href="https://kaikki.org" className="noi" rel="noreferrer" target="_blank">Kaikki / Wiktionary</a> (giấy phép CC BY-SA 4.0) khi có kho trên máy.</p>
      <h2 className="mt-7 text-xl">Video học tiếng Anh</h2>
      <p className="max-w-3xl">Các video ngắn ở mục Học qua video lấy từ <a href="https://learningenglish.voanews.com" className="noi" rel="noreferrer" target="_blank">VOA Learning English (Voice of America)</a>, tác phẩm của Chính phủ Hoa Kỳ thuộc phạm vi công cộng (Public Domain, 17 U.S.C. § 105).</p>
      <h2 className="mt-7 text-xl">Trình độ của từ</h2>
      <p className="max-w-3xl">Xếp theo danh sách <a href="http://www.cefr-j.org/download.html" className="noi" rel="noreferrer" target="_blank">CEFR-J Wordlist</a> của nhóm Yukio Tono, Đại học Ngoại ngữ Tokyo, và danh sách C1, C2 của Octanove Labs (giấy phép CC BY-SA 4.0). Từ nào hai danh sách không có thì người làm trang tự xếp.</p>
      <h2 className="mt-7 text-xl">Danh sách từ TOEIC và từ học thuật</h2>
      <p className="max-w-3xl">Chọn từ dựa trên TOEIC Service List của Charles Browne và Brent Culligan, và New Academic Word List của Browne, Culligan và Joseph Phillips, thuộc <a href="https://www.newgeneralservicelist.com" className="noi" rel="noreferrer" target="_blank">New General Service List Project</a> (giấy phép CC BY-SA 4.0). Nghĩa tiếng Việt và câu ví dụ viết mới cho trang này. Đây không phải danh sách từ của ETS.</p>
      <h2 className="mt-7 text-xl">Hình của từ vựng</h2>
      <p className="max-w-3xl">Hình do Sergio Palao vẽ cho <a href="https://arasaac.org" className="noi" rel="noreferrer" target="_blank">ARASAAC</a>, thuộc Chính quyền vùng Aragón, Tây Ban Nha, giấy phép CC BY-NC-SA 4.0: dùng tự do khi không kinh doanh. Trang đổi cỡ và định dạng tệp, không sửa nét vẽ.</p>
      <h2 className="mt-7 text-xl">Ảnh trong bài học</h2>
      <p className="max-w-3xl">Lấy từ StockSnap và Wikimedia Commons, giấy phép CC0, dùng tự do.</p>
      <ul className="danh-sach mt-2">
        {Object.entries(PHOTOS).map(([name, [by, url, alt]]) => (
          <li key={name} className="py-2"><a href={url} className="noi inline-flex min-h-11 items-center" rel="noreferrer" target="_blank">{alt}</a><p className="text-chu-phu">Ảnh của {by}</p></li>
        ))}
      </ul>
      </div>
    </div>
  );
}
