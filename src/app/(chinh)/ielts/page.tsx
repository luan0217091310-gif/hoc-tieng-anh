import { FourSkillsPage } from "@/components/exam/four-skills.tsx";

export const metadata = { title: "Thi thử IELTS Academic" };

export default function IeltsPage() {
  return (
    <FourSkillsPage
      family="ielts"
      title="Thi thử IELTS Academic"
      intro="Đề tự viết mới theo cấu trúc công bố trên ielts.org. Trang không liên quan tới đơn vị tổ chức thi IELTS. Kết quả sau khi nộp là khoảng ước tính trên thang 9 để tự luyện, không phải điểm hay chứng chỉ chính thức."
      length="~2 giờ 45 phút"
      skills={[
        { name: "Nghe", detail: "40 câu, 4 phần: trao đổi hằng ngày, lời giới thiệu, bàn chuyện học, bài giảng", time: "30 phút" },
        { name: "Đọc", detail: "40 câu, 3 bài đọc dài, khó dần", time: "60 phút" },
        { name: "Viết", detail: "2 bài: tả số liệu ≥ 150 từ (1/3 điểm) và bài luận ≥ 250 từ (2/3 điểm)", time: "60 phút" },
        { name: "Nói", detail: "3 phần: hỏi về bạn, nói theo thẻ đề, bàn sâu hơn", time: "11–14 phút" },
      ]}
      scale={{ title: "Quy đổi trình độ tham khảo (thang 0–9)", text: "4,0–5,0: B1 · 5,5–6,5: B2 · 7,0–8,0: C1 · 8,5 trở lên: C2." }}
      parts={[
        { part: "il1", count: 10 }, { part: "il2", count: 10 }, { part: "il3", count: 10 }, { part: "il4", count: 10 },
        { part: "ir1", count: 13 }, { part: "ir2", count: 13 }, { part: "ir3", count: 14 },
        { part: "iw1", count: 1 }, { part: "iw2", count: 1 }, { part: "is1", count: 4 }, { part: "is2", count: 1 }, { part: "is3", count: 4 },
      ]}
    />
  );
}
