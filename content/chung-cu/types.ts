/**
 * Câu chứng cứ và loại bẫy của từng câu thi Nghe, Đọc.
 * Khóa là mã nhóm câu, mỗi dòng một câu theo đúng thứ tự trong content/.
 * Mỗi dòng: "<bẫy> <câu trích>", có nhiều chỗ trích thì cách nhau bằng " | ".
 * Bẫy là một chữ cho mỗi lựa chọn sai, bắt đầu từ lựa chọn thứ hai (xem TRAP_CODE); "-" là không có bẫy cần gọi tên.
 * Câu trích phải chép nguyên văn từ bài đọc, lời thoại hoặc câu hỏi: tests/chung-cu.test.ts kiểm điều này.
 */
export type Proofs = Record<string, string[]>;

export const TRAP_CODE = { a: "gan-am", l: "lap-tu", n: "dung-nua", g: "sai-nguoi", t: "sai-gio", q: "lac-cau-hoi", x: "nguoc-bai", k: "khong-noi", w: "nghia-khac" } as const;
export type TrapId = (typeof TRAP_CODE)[keyof typeof TRAP_CODE];
