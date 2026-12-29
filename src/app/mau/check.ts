"use server";

// Câu thử không ghi vào kết quả học, chỉ gửi nhận xét cho từ vừa chọn.
export async function checkWord(word: string) {
  switch (word) {
    case "learn":
      return { correct: true, note: "Thói quen hiện tại dùng thì hiện tại đơn. Với “I”, ta giữ nguyên “learn”." };
    case "learned":
      return { correct: false, note: "“Learned” kể chuyện đã qua. Hãy chọn từ diễn tả thói quen hiện tại." };
    case "learning":
      return { correct: false, note: "Muốn dùng “learning”, bạn cần thêm “am” sau “I”. Thử chọn một từ khác nhé." };
    default:
      throw new Error("Từ này không có trong câu thử.");
  }
}
