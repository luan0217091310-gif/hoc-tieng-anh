# Thiết kế

## Ý tưởng

**Một câu tiếng Anh viết dở trên bảng, còn chừa một chỗ trống chờ bạn điền nốt.**

Người học nghỉ vài ngày rồi quay lại thì câu vẫn nằm đó, không ai trách. Trình độ cũng là một dòng viết dở: phần đã có là nét liền, phần còn thiếu tới mục tiêu là chỗ trống.

## Nét nhận diện, không được đụng

- **Chỗ trống** (gạch vàng phấn dưới khoảng trắng). Xuất hiện ở: câu trên bảng của trang chính, câu điền ở màn chào, câu khai mục tiêu, thước trình độ, câu hỏi điền từ, thẻ từ vựng, lượt nói đang chờ bạn khi đóng vai. Không dùng chỗ trống để trang trí ở nơi không có gì để điền.
- **Phông nói lên ngôn ngữ.** Tiếng Anh luôn là Literata, tiếng Việt luôn là Be Vietnam Pro. Nhìn là biết câu nào cần đọc bằng tiếng nào.

## Màu theo vai

Hai bộ màu chọn riêng cho nền sáng và nền tối (không đảo màu), giữ tương phản chữ ≥ 4,5:1, viền ô nhập và biểu tượng ≥ 3:1.

| Vai | Tên | Nền sáng | Nền tối |
|---|---|---|---|
| Nền trang | `nen` | `#f4f7f5` | `#0f1715` |
| Mặt nổi | `mat` | `#ffffff` | `#172320` |
| Chữ | `chu` | `#16241f` | `#edf4f1` |
| Chữ phụ | `chu-phu` | `#52635c` | `#a8bbb3` |
| Đường kẻ | `ke` | `#d5ded9` | `#2c4039` |
| Viền ô nhập | `vien` | `#7c8d85` | `#738e84` |
| Màu nhấn | `bang` | `#17483a` | `#62d4a6` (trên mặt `.tren-bang` giữ xanh bảng trầm `#153f33`) |
| Nền nhấn nhẹ | `bang-nhat` | `#e3eee9` | `#1d362e` |
| Phấn vàng, dùng trên bảng và chỗ trống | `phan` | `#f5cf4d` | `#f5cf4d` |
| Đúng | `dung` | `#1c6b45` cùng dấu tích và chữ "Đúng" | `#5cd49b` (trên `dung-nhat` `#153326`) |
| Sai, bút đỏ | `sai` | `#b3261e` cùng dấu gạch và chữ "Chưa đúng" | `#f48278` (trên `sai-nhat` `#3b1c1c`) |

Lấy từ lớp học Việt Nam: bảng xanh, phấn vàng, bút đỏ của thầy cô. Nền tối là lớp học buổi tối, dịu mắt. Mặt bảng là mảng phẳng; không vân gỗ, không bụi phấn, không phông viết tay.

## Chữ, bo góc, bóng

- Thân 16 px, cao dòng 1,6. Câu tiếng Anh trên bảng 28–44 px.
- Bo góc hai bậc: 6 px cho ô, nút; 12 px cho khối nổi. Không bóng, trừ thanh dính đáy và tấm nghĩa của từ.
- Danh sách chia bằng đường kẻ, không đóng thẻ từng dòng. Riêng thứ có hình minh họa thì xếp ô (`o-hinh`).

## Bố cục từng màn

- **Hôm nay:** bảng chiếm phần đầu, một câu dở, một nút "Học tiếp", một dòng lý do. Dưới là các bài kế tiếp và năm dòng trình độ.
- **Làm bài:** một câu mỗi lúc; nút chính luôn ở thanh đáy; giải thích hiện ngay trên thanh đó. Nộp bài viết, bài nói thì cuộn thẳng tới góp ý.
- **Đọc:** máy tính chia hai cột, bài đọc bên trái, câu hỏi bên phải. Chạm vào từ thì nghĩa hiện ở tấm dính đáy (điện thoại) hoặc góc phải dưới, trên thanh nút (máy tính).
- **Viết:** ô viết, rồi "Tự sửa trước đã" chỉ có gợi ý. Cách sửa và bài mẫu chỉ mở sau khi nộp.
- **Đóng vai:** lời thoại xếp dọc theo tên vai, không dùng bong bóng chat. Lượt của bạn là một chỗ trống kèm ý cần nói.
- **Thẻ từ:** câu ví dụ có chỗ trống và nghĩa tiếng Việt; tự nhớ rồi mới lật. Hai nút "Chưa nhớ", "Nhớ rồi".
- **TOEIC:** các đề thi thử ở trên, luyện từng phần ở dưới.
- **Phòng thi:** thanh trên có Tạm dừng, tên đề, giờ còn lại; thanh đáy có số câu đã làm và nút đi tiếp. Phần nghe tự chạy, phần đọc đi lại tự do. Kết quả nằm trên bảng, dưới là từng phần rồi lời giải.
- **Luyện tập:** cửa vào mọi thứ để tự luyện: từ vựng, năm kỹ năng, TOEIC. Mỗi ô có một hình, một tên, một dòng nói bên trong có gì.
- **Tự chọn:** vào từ Luyện tập; lọc theo kỹ năng, trình độ, chủ đề; mỗi dòng có tên, tình trạng, trình độ.
- **Từ vựng:** một thanh ba đoạn (đang học, đang ôn, đã thuộc) khi đã có từ, rồi các chủ đề xếp theo nhóm, mỗi chủ đề một ô hình. Trong chủ đề: một nút học tiếp, sáu trò chơi, rồi từng phần khoảng mười từ. Hình là thứ to nhất trong ô.
- **Chơi với từ:** cùng khung với Làm bài: một câu mỗi lúc, nút và lời giải ở thanh đáy. Câu sai hỏi lại ở cuối lượt.
- **Ôn lại, Tiến bộ, Tài khoản:** một cột. Danh sách từ hiện 10 dòng, phần còn lại mở bằng một cú bấm.
- **Quản lý:** danh sách bài lọc theo tình trạng và kỹ năng; sửa bài là một form một cột, nút Lưu dính đáy.
- Điện thoại: năm mục điều hướng ở đáy, vào Quản lý từ Tài khoản. Máy tính: cùng năm mục trên đầu trang. Khi đang làm bài, ôn thẻ hoặc thi thì ẩn điều hướng.

## Trang đầu CapyUp

Trang giới thiệu dành cho người chưa có tài khoản, có bộ mặt riêng: **một buổi tới trường cùng chú capybara đọc sách**. Từ màn đăng nhập trở đi vẫn là bảng xanh ở trên.

- **Nét nhận diện:** capybara lông nâu đeo tai nghe cam; mọi khối đều có bề dày, bấm thì lún đúng bề dày đó.
- **Màu:** nền kem `#fdf0d5`, cam `#f0914a`, nâu đất `#3a2618`, xanh lá nhạt `#9bcbab`. Nền tối là trường học ban đêm: `#23274a`, cửa sổ sáng đèn. Hai nền chọn màu riêng ở đầu `landing.module.css`.
- **Phông:** tiêu đề và tên sách dùng Baloo 2; chữ thường vẫn Be Vietnam Pro, tiếng Anh vẫn Literata.
- **Một mạch cuộn:** sân trường, qua cửa, ba chặng trong lớp (mỗi chặng một thẻ, máy quay đứng yên cho kịp đọc), tới tủ sách. Chữ trong lớp nằm trên thẻ đặc, không nằm trên hình đang động.
- **Tủ sách:** ba cuốn là ba khóa thật; số bài, tên bài lấy từ `content/`. "750+" là mục tiêu người học đặt, không phải lời hứa.
- **Cảnh 3D** (`src/components/landing/scene.ts`) tải sau khi chữ đã hiện. Máy không chạy được 3D hoặc đặt giảm chuyển động thì hiện ảnh tĩnh và ba thẻ xếp hàng. Mỗi khung hình phải vẽ xong trong 16 ms ở 1440 px; máy chậm thì tự giảm độ nét. Đổi dáng capybara, cây, mây ở `scripts/tao-hinh-3d.ts` rồi chạy lại tệp đó.
- Điều cấm bên dưới vẫn áp dụng. Riêng trang này được dùng bóng và chuyển sắc, chỉ để tả độ dày của khối.

## Khi có AI

- Góp ý nào cũng ghi ai xem: "AI" hoặc "Máy dò theo quy tắc, không phải AI". Hai loại dùng cùng một khung.
- AI góp ý bằng tiếng Việt, người học quyết sửa hay giữ. Không nghe được giọng thì không nhận xét phát âm.
- Bài do AI soạn luôn vào mục Chờ duyệt. Người quản lý duyệt thì người học mới thấy.
- AI hỏng, hết lượt hoặc chưa nối thì máy dò theo quy tắc làm thay và nói rõ như vậy.

## Điều cấm

- Chuỗi ngày học, trái tim, điểm phạt, "bạn sắp mất…", đếm ngày đã nghỉ. Người dùng yêu cầu không ép.
- Hàng ô số liệu ở đầu trang. Chuyển sắc, kính mờ, biểu tượng cảm xúc thay biểu tượng.
- Nói trình độ chắc nịch khi chưa đo: ghi "chưa đo". Điểm TOEIC luôn là khoảng và ghi "ước tính".

## Hướng đã chốt

| Mã | Quyết định | Người chốt | Ngày |
|---|---|---|---|
| H-01 | Không ép giờ học, không phạt khi nghỉ | Người dùng | 29/12/2026 |
| H-02 | Trang chính thấy ngay "Học tiếp" | Người dùng | 29/12/2026 |
| H-03 | Làm từng phần, xem thử rồi mới sang phần kế. **Đã thay bằng H-04** | Người dùng | 29/12/2026 |
| H-04 | Làm hết các phần, câu hỏi nào chưa có trả lời thì vẫn làm phần khác | Người dùng | 29/12/2026 |
| H-05 | Từ vựng chia chủ đề có hình, thẻ, trò chơi và thống kê. Thống kê nằm trong mục của nó, không dồn lên đầu trang Hôm nay | Người dùng | 30/12/2026 |
| H-06 | Học tới C1, không dừng ở B2 | Người dùng | 30/12/2026 |
| H-07 | Học tính năng của trang khác, không chép giao diện hay nội dung | Người dùng | 30/12/2026 |
| H-08 | Trang đầu là CapyUp: 3D dễ thương, cuộn từ sân trường vào lớp, tủ sách ba cuốn, la bàn, có nền tối | Người dùng gợi ý, Claude chọn chi tiết | 30/12/2026 |
| H-09 | Tên trang là CapyUp | Người dùng | 30/12/2026 |
| H-10 | Nền tối cho các trang học, dùng chung bộ lưu và nút chuyển với trang đầu CapyUp | Người dùng giao AI tự quyết | 30/12/2026 |

## Chưa chốt

- Ý tưởng "câu viết dở trên bảng", màu và phông (người làm chọn, chờ người dùng xem).
- Ai là người quản lý; tạm lấy tài khoản đăng ký đầu tiên trên máy.
