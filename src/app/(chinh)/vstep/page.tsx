import { FourSkillsPage } from "@/components/exam/four-skills.tsx";

export const metadata = { title: "Thi thử VSTEP (B1–C1)" };

export default function VstepPage() {
  return (
    <FourSkillsPage
      family="vstep"
      title="Thi thử VSTEP (Bậc 3–5 · B1–C1)"
      intro="Đề tự viết mới theo cấu trúc định dạng VSTEP bậc 3 đến bậc 5 (Quyết định 729/QĐ-BGDĐT). Kết quả sau khi nộp là khoảng ước tính trên thang 10 để tự luyện, không phải điểm hay chứng chỉ chính thức."
      length="~172 phút"
      skills={[
        { name: "Nghe hiểu", detail: "35 câu (3 phần: 8 thông báo, 3 hội thoại, 3 bài nói)", time: "40 phút" },
        { name: "Đọc hiểu", detail: "40 câu (4 bài đọc tăng dần từ B1 đến C1)", time: "60 phút" },
        { name: "Viết", detail: "2 bài: viết thư ≥ 120 từ (1/3 điểm) và bài luận ≥ 250 từ (2/3 điểm)", time: "60 phút" },
        { name: "Nói", detail: "3 phần: tương tác xã hội, thảo luận giải pháp, phát triển chủ đề", time: "12 phút" },
      ]}
      scale={{ title: "Quy đổi bậc tham khảo (thang 0–10, làm tròn 0,5)", text: "4,0–5,5 điểm: Bậc 3 (B1) · 6,0–8,0 điểm: Bậc 4 (B2) · 8,5–10,0 điểm: Bậc 5 (C1)." }}
      parts={[
        { part: "vl1", count: 8 }, { part: "vl2", count: 12 }, { part: "vl3", count: 15 },
        { part: "vr1", count: 10 }, { part: "vr2", count: 10 }, { part: "vr3", count: 10 }, { part: "vr4", count: 10 },
        { part: "vw1", count: 1 }, { part: "vw2", count: 1 }, { part: "vs1", count: 1 }, { part: "vs2", count: 1 }, { part: "vs3", count: 1 },
      ]}
    />
  );
}
