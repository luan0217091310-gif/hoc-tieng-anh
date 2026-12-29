# Thiết kế

## Ý tưởng

**Một câu tiếng Anh viết dở trên bảng, còn chừa một chỗ trống chờ bạn điền nốt.**

Người học nghỉ vài ngày rồi quay lại thì câu vẫn nằm đó, không ai trách. Trình độ cũng là một dòng viết dở: phần đã có là nét liền, phần còn thiếu tới mục tiêu là chỗ trống.

## Nét nhận diện, không được đụng

- **Chỗ trống** (gạch vàng phấn dưới khoảng trắng). Xuất hiện ở: câu trên bảng của trang chính, câu điền ở màn chào, câu khai mục tiêu, thước trình độ, câu hỏi điền từ. Không dùng chỗ trống để trang trí ở nơi không có gì để điền.
- **Phông nói lên ngôn ngữ.** Tiếng Anh luôn là Literata, tiếng Việt luôn là Be Vietnam Pro. Nhìn là biết câu nào cần đọc bằng tiếng nào.

## Màu theo vai

| Vai | Tên | Giá trị |
|---|---|---|
| Nền trang | `nen` | `#f4f7f5` |
| Mặt nổi | `mat` | `#ffffff` |
| Chữ | `chu` | `#16241f` |
| Chữ phụ | `chu-phu` | `#52635c` |
| Đường kẻ | `ke` | `#d5ded9` |
| Viền ô nhập | `vien` | `#7c8d85` |
| Màu nhấn, cũng là màu bảng | `bang` | `#17483a` |
| Phấn vàng, chỉ dùng trên bảng và chỗ trống | `phan` | `#f5cf4d` |
| Đúng | `dung` | `#1c6b45` cùng dấu tích và chữ "Đúng" |
| Sai, bút đỏ | `sai` | `#b3261e` cùng dấu gạch và chữ "Chưa đúng" |

Lấy từ lớp học Việt Nam: bảng xanh, phấn vàng, bút đỏ của thầy cô. Mặt bảng là mảng phẳng; không vân gỗ, không bụi phấn, không phông viết tay.

## Chữ, bo góc, bóng

- Thân 16 px, cao dòng 1,6. Câu tiếng Anh trên bảng 28–44 px.
- Bo góc hai bậc: 6 px cho ô, nút; 12 px cho khối nổi. Không bóng, trừ thanh trả lời dính đáy.
- Danh sách chia bằng đường kẻ, không đóng thẻ từng dòng.

## Bố cục từng màn

- **Hôm nay:** bảng chiếm phần đầu, một câu dở, một nút "Học tiếp", một dòng lý do. Dưới là các bài kế tiếp và năm dòng trình độ.
- **Làm bài:** một câu mỗi lúc; nút chính luôn ở thanh đáy; giải thích hiện ngay trên thanh đó.
- **Tự chọn:** lọc theo kỹ năng, trình độ, chủ đề; mỗi dòng có tên, tình trạng, trình độ.
- **Ôn lại, Tiến bộ, Tài khoản:** một cột.
- Điện thoại: bốn mục điều hướng ở đáy. Máy tính: cùng bốn mục trên đầu trang. Khi đang làm bài thì ẩn điều hướng.

## Điều cấm

- Chuỗi ngày học, trái tim, điểm phạt, "bạn sắp mất…", đếm ngày đã nghỉ. Người dùng yêu cầu không ép.
- Hàng ô số liệu ở đầu trang. Chuyển sắc, kính mờ, biểu tượng cảm xúc thay biểu tượng.
- Nói trình độ chắc nịch khi chưa đo: ghi "chưa đo". Điểm TOEIC luôn là khoảng và ghi "ước tính".

## Hướng đã chốt

| Mã | Quyết định | Người chốt | Ngày |
|---|---|---|---|
| H-01 | Không ép giờ học, không phạt khi nghỉ | Người dùng | 29/12/2026 |
| H-02 | Trang chính thấy ngay "Học tiếp" | Người dùng | 29/12/2026 |
| H-03 | Làm từng phần, xem thử rồi mới sang phần kế | Người dùng | 29/12/2026 |

## Chưa chốt

- Ý tưởng "câu viết dở trên bảng", màu và phông (người làm chọn, chờ người dùng xem).
- Nền tối cho người học đêm.
- Tên gọi của trang; tạm dùng "Học tiếng Anh".
