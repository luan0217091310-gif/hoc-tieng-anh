# Học tiếng Anh cá nhân

Trang web học tiếng Anh cá nhân hóa, từ A2 đến B2, luyện thi TOEIC. Giao diện tiếng Việt, chạy tốt trên điện thoại và máy tính.

## Chạy thử

Không cần cài đặt. Mở `index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
python -m http.server 8000
# rồi mở http://localhost:8000
```

**Tài khoản demo:** ở màn hình đăng nhập bấm "Dùng tài khoản demo". Tài khoản này đã có mục tiêu 650 điểm và kết quả kiểm tra, vào là thấy trang chính, câu sai để ôn và tiến bộ. Muốn test lại từ đầu thì vào "Tiến bộ" → "Xóa tiến độ".

Kiểm thử:

```bash
npm test                                  # logic + ngân hàng câu hỏi (Node)
python -m http.server 8000 &              # máy chủ tĩnh
python tests/smoke_browser.py             # luồng trình duyệt (cần playwright)
```

## Đã làm (phần 1)

- Tài khoản riêng cho từng người (đăng ký, đăng nhập, đăng xuất).
- Thiết lập mục tiêu: mục đích học và điểm TOEIC mong muốn (450–850).
- Bài kiểm tra xếp trình độ cho Đọc, Nghe, Từ vựng & ngữ pháp (mỗi phần 9 câu, từ A2 đến B2). Có thể dừng giữa chừng và làm tiếp đúng chỗ.
- Lộ trình gợi ý: kỹ năng yếu được ưu tiên, mỗi gợi ý kèm lý do ngắn gọn.
- Ước tính điểm TOEIC (Listening + Reading) kèm khoảng sai số.
- Trang chính có nút **Học tiếp**; có thể tự chọn "Luyện riêng" từng kỹ năng.
- Câu làm sai được lưu vào "Ôn câu sai".
- Trang "Tiến bộ": trình độ từng kỹ năng, lịch sử làm bài.
- Nghe: đọc bằng giọng máy, chỉnh tốc độ, lời thoại chỉ hiện sau khi trả lời.

## Chưa làm (các phần sau)

- Nói (đọc theo mẫu, tả tranh, hội thoại với AI, chấm và sửa lỗi).
- Viết (chấm bài, giải thích lỗi bằng tiếng Việt).
- Đọc: email, thông báo, bài báo ngắn, bấm từ để xem nghĩa và lưu từ.
- Từ vựng: flashcard, nhắc ôn lại theo lịch.
- Luyện TOEIC đầy đủ, thi thử tính giờ.
- Trang quản lý bài học và câu hỏi.

## Cấu trúc

```
index.html        khung trang
css/style.css     giao diện (mobile-first)
js/logic.js       xếp trình độ, lộ trình, ước tính TOEIC (không đụng DOM)
js/content.js     ngân hàng câu hỏi tự soạn, có đáp án và giải thích
js/store.js       tài khoản và dữ liệu học (localStorage)
js/app.js         giao diện và định tuyến
tests/            kiểm thử logic và ngân hàng câu hỏi
```

## Lưu ý

- Dữ liệu lưu trong trình duyệt của thiết bị. Chưa đồng bộ giữa điện thoại và máy tính; việc này cần máy chủ ở phần sau.
- Mật khẩu được băm trên trình duyệt, nhưng đây chưa phải hệ thống xác thực an toàn cho nhiều người dùng thật.
- Ước tính TOEIC chỉ mang tính tham khảo, không thay thế kỳ thi thật.
