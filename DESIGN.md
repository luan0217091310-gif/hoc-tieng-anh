# Thiết kế

## Ý tưởng

**Bước qua cửa lớp ở trang đầu là ngồi vào bàn học của chú capybara.** Trên bảng có một câu tiếng Anh viết dở, chừa một chỗ trống chờ bạn điền nốt.

Trang đầu và mọi trang bên trong là cùng một lớp học nặn bằng đất sét: bảng xanh khung gỗ cho câu đang dở, bàn gỗ để đồ học, tờ giấy để làm bài. Người học nghỉ vài ngày rồi quay lại thì câu vẫn nằm đó, không ai trách.

## Nét nhận diện, không được đụng

- **Chú capybara đeo tai nghe cam.** Mỗi mục một dáng, một món đồ: nghe thì ôm tai nghe, nói thì cầm micro. Tranh dựng bằng Blender từ đúng dáng của trang đầu (`node scripts/ve-tranh.mjs`), nằm ở `public/tranh`.
- **Mọi thứ bấm được đều có bề dày,** bấm thì lún đúng bề dày đó. Thứ không bấm được thì nằm phẳng hoặc nằm im.
- **Chỗ trống** (gạch vàng phấn dưới khoảng trắng). Xuất hiện ở: câu trên bảng của trang chính, câu điền ở màn chào, câu khai mục tiêu, thước trình độ, câu hỏi điền từ, thẻ từ vựng, lượt nói đang chờ bạn khi đóng vai. Không dùng chỗ trống để trang trí ở nơi không có gì để điền.
- **Phông nói lên ngôn ngữ.** Tiếng Anh luôn là Literata, tiếng Việt luôn là Be Vietnam Pro, tiêu đề là Baloo 2.
- **Tiếng trống trường** báo xong bài.

## Màu theo vai

Hai bộ màu chọn riêng: ban ngày là giấy kem và gỗ, ban đêm là lớp học tối có đèn. Tương phản chữ ≥ 4,5:1, viền ô nhập và biểu tượng ≥ 3:1. Giá trị nằm ở đầu `src/app/globals.css`.

| Vai | Tên | Nền sáng | Nền tối |
|---|---|---|---|
| Nền trang | `nen` | `#fdf0d5` | `#23274a` |
| Mặt giấy, thẻ | `mat` | `#fffaf0` | `#323763` |
| Mép dày của giấy, thẻ | `mep` | `#e2c595` | `#1a1d3a` |
| Chữ | `chu` | `#3a2618` | `#fdf0d8` |
| Chữ phụ | `chu-phu` | `#6b4d38` | `#cfc7dc` |
| Đường kẻ | `ke` | `#ecd9b8` | `#4a5084` |
| Viền ô nhập | `vien` | `#a27c50` | `#9a9fd0` |
| Việc chính: nút | `cam`, mép `cam-mep` | `#f0914a` | `#f59f5c` |
| Chữ bấm được | `cam-chu` | `#a04a12` | `#ffb87f` |
| Đang chọn, bảng | `bang` | `#17483a` | `#8fd8b0` |
| Phấn vàng: chỗ trống, chữ được dạy | `phan` | `#f5cf4d` | `#f5cf4d` |
| Đúng | `dung` cùng dấu tích và chữ "Đúng" | `#1c6b45` | `#8be0b0` |
| Sai, bút đỏ | `sai` cùng dấu gạch và chữ "Chưa đúng" | `#b3261e` | `#ffa79b` |
| Màu môn học, chỉ để nhận ra mục | `xanh`, `vang`, `hong`, `troi` | | |

Cam là *việc cần bấm*, xanh bảng là *đang ở đây*, đỏ và xanh lá chỉ dành cho đúng sai.

## Chữ, bo góc, độ dày

- Thân 16 px, cao dòng 1,6. Tiêu đề trang 34–44 px, Baloo 2 đậm. Câu tiếng Anh trên bảng 28–44 px.
- Bo góc ba bậc: 14 px cho ô nhập và nút nhỏ, 18 px cho nút lớn, 26 px cho thẻ và bảng.
- Độ dày ba bậc: 4 px cho nút nhỏ, 6 px cho nút lớn và thẻ, 14 px cho bảng gỗ. Bóng và chuyển sắc chỉ để tả độ dày, không để trang trí.
- Danh sách nằm trên một tờ giấy, chia bằng đường kẻ; không đóng thẻ từng dòng, không lồng thẻ trong thẻ. Thứ có hình thì xếp ô.

## Chuyển động

- Bấm 120 ms. Thẻ, menu 200 ms. Đổi trang 260–320 ms. Chỉ `transform` và `opacity`.
- **Đi vào thì trang mới trượt từ phải, lùi ra thì từ trái.** Thanh điều hướng đứng yên. Ảnh của một chủ đề, một truyện, một video bay từ ô ra đầu trang của nó.
- **Mỗi loại trang mở một kiểu,** đúng với thứ nằm trong đó: từ vựng chia thẻ, truyện mở sách, video đập bảng phim, đề thi đẩy tờ giấy lên, bài học mở cửa lớp. Chạy một lần khi mở, không lặp.
- Đúng thì ô đáp án nảy nhẹ, sai thì lắc nhẹ hai cái. Xong bài thì capybara đánh trống và giấy vụn rơi một lượt; đúng chưa tới một nửa thì chỉ có tiếng trống, không tung giấy.
- Máy đặt giảm chuyển động thì bỏ hết phần trên, nội dung hiện ngay.
- Người dùng không thích: tấm trượt đè lên chữ, vật lăn theo đường, mờ cả màn, cảnh đổi nhanh hơn tốc độ đọc.

## Âm thanh

Tạo ngay trong trình duyệt (`src/lib/tieng.ts`), không tải tệp: đúng là hai tiếng mộc cầm đi lên, sai là một tiếng gỗ trầm ngắn, lật thẻ là tiếng giấy, xong bài là ba tiếng trống trường. Tắt bật ở thanh trên khi làm bài và ở Tài khoản. Tiếng hiệu luôn nhỏ hơn giọng đọc và không bao giờ đè lên bài nghe. Phòng thi thật không có tiếng hiệu.

## Bố cục từng màn

- **Đăng nhập, tạo tài khoản:** cổng trường và tờ giấy ghi tên. Vào được thì cửa lớp mở.
- **Hôm nay:** bảng treo tường có câu dở và nút "Học tiếp"; dưới là bàn gỗ bày năm món đồ, bấm món nào vào kỹ năng đó; rồi các bài kế tiếp và năm dòng trình độ.
- **Làm bài:** một câu mỗi lúc trên một tờ giấy; đáp án là phím dày; nút chính luôn ở thanh đáy; giải thích hiện ngay trên thanh đó, có capybara phản ứng.
- **Đọc:** máy tính chia hai cột, bài đọc bên trái, câu hỏi bên phải. Chạm vào từ thì nghĩa hiện ở tấm dính đáy (điện thoại) hoặc góc phải dưới, trên thanh nút (máy tính).
- **Viết:** ô viết, rồi "Tự sửa trước đã" chỉ có gợi ý. Cách sửa và bài mẫu chỉ mở sau khi nộp.
- **Viết từng bước:** mỗi lúc một bước, bên cạnh là tờ "Đoạn văn đang lớn dần" xếp đúng thứ tự đoạn hoàn chỉnh. Mỗi mảnh giữ một màu từ bước đầu tới bước cuối.
- **Nhật ký ba câu:** một gợi ý, ba câu hỏi nhỏ, ba ô viết. Máy dò chỉ ra chỗ nên xem, không đưa cách sửa. Không đếm ngày.
- **Đóng vai:** lời thoại xếp dọc theo tên vai, không dùng bong bóng chat. Lượt của bạn là một chỗ trống kèm ý cần nói.
- **Thẻ từ:** thẻ giấy lật được, mặt trước là hình và từ, mặt sau là nghĩa và câu ví dụ. Vuốt phải là nhớ, vuốt trái là chưa.
- **Luyện tập:** năm kỹ năng là năm món đồ to; dưới là từ vựng, nghe đọc mở rộng, ngữ pháp, kỳ thi. Mục to nhỏ khác nhau theo mức hay dùng.
- **Từ vựng:** một thanh ba đoạn (đang học, đang ôn, đã thuộc) khi đã có từ, rồi các chủ đề xếp theo nhóm; hình là thứ to nhất trong ô. Vườn từ vựng cho thấy mỗi chủ đề là một cây.
- **Chơi với từ:** cùng khung với Làm bài. Câu sai hỏi lại ở cuối lượt.
- **Kỳ thi:** mỗi đề là một tờ giấy thi kẹp bìa gỗ, ghi rõ số câu, số phút, có gì bên trong.
- **Phòng thi:** yên tĩnh nhất trong các màn: không tranh, không tiếng hiệu, chỉ có đề, đồng hồ và nút.
- **Ôn lại, Tiến bộ, Tài khoản:** một cột rộng, danh sách từ hiện 10 dòng, phần còn lại mở bằng một cú bấm.
- **Quản lý:** danh sách bài lọc theo tình trạng và kỹ năng; sửa bài là một form một cột, nút Lưu dính đáy.
- **Đồ của riêng người học:** vườn từ vựng (mỗi chủ đề một chậu, không bao giờ héo), kệ sách (truyện, podcast, video đã mở), giấy khen (chỉ ghi việc đã làm thật), tủ đồ (mọi món mở sẵn, không phải mua hay cày).
- **Đồ nghề khi học** nằm trên thanh trên: tiếng nền, tiếng hiệu, phím tắt, chế độ tập trung. Điện thoại chỉ giữ nút tiếng. Bảng chọn nhỏ trên điện thoại hiện ở đáy, không thả xuống từ nút.
- Điện thoại: năm mục điều hướng ở đáy. Máy tính: cùng năm mục trên thanh nổi. Khi đang làm bài, ôn thẻ hoặc thi thì ẩn điều hướng.

## Trang đầu CapyUp

**Một buổi tới trường cùng chú capybara đọc sách**, dành cho người chưa có tài khoản.

- **Một mạch cuộn:** sân trường, qua cửa, ba chặng trong lớp (mỗi chặng một thẻ, máy quay đứng yên cho kịp đọc), tới tủ sách. Chữ trong lớp nằm trên thẻ đặc, không nằm trên hình đang động.
- **Tủ sách:** ba cuốn là ba khóa thật; số bài, tên bài lấy từ `content/`. "750+" là mục tiêu người học đặt, không phải lời hứa.
- **Cảnh 3D** (`src/components/landing/scene.ts`) tải sau khi chữ đã hiện. Máy không chạy được 3D hoặc đặt giảm chuyển động thì hiện ảnh tĩnh và ba thẻ xếp hàng. Mỗi khung hình phải vẽ xong trong 16 ms ở 1440 px; máy chậm thì tự giảm độ nét. Đổi dáng capybara, cây, mây ở `scripts/tao-hinh-3d.ts` rồi chạy lại tệp đó.
- Chỉ trang đầu chạy 3D thật. Các trang bên trong dùng ảnh dựng sẵn cho nhẹ máy.

## Khi có AI

- Góp ý nào cũng ghi ai xem: "AI" hoặc "Máy dò theo quy tắc, không phải AI". Hai loại dùng cùng một khung.
- AI góp ý bằng tiếng Việt, người học quyết sửa hay giữ. Không nghe được giọng thì không nhận xét phát âm.
- Bài do AI soạn luôn vào mục Chờ duyệt. Người quản lý duyệt thì người học mới thấy.
- AI hỏng, hết lượt hoặc chưa nối thì máy dò theo quy tắc làm thay và nói rõ như vậy.

## Điều cấm

- Chuỗi ngày học, trái tim, điểm phạt, "bạn sắp mất…", đếm ngày đã nghỉ, cây héo. Người dùng yêu cầu không ép.
- Hàng ô số liệu ở đầu trang. Kính mờ, biểu tượng cảm xúc thay biểu tượng.
- Tiếng hiệu hoặc hiệu ứng mà không tắt được.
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
| H-11 | Làm lại mọi trang bên trong cho khớp trang đầu; trang đầu giữ nguyên | Người dùng | 31/12/2026 |
| H-12 | Có tiếng khi trả lời đúng và khi xong bài, có cảnh chuyển trang, hiệu ứng khi mở từng trang | Người dùng | 31/12/2026 |
| H-13 | Các trang bên trong là 2D, tranh dựng bằng Blender, hiệu ứng giống trang đầu, dễ thương | Người dùng | 31/12/2026 |
| H-14 | Làm đủ 20 tính năng giao diện đã liệt kê ở issue #85 | Người dùng | 31/12/2026 |
| H-15 | "Lớp học của capybara" thay cho "bảng xanh, nền trắng" ở các trang bên trong; giữ chỗ trống và phông theo ngôn ngữ | Người dùng giao, Claude chọn chi tiết | 31/12/2026 |

## Chưa chốt

- Ai là người quản lý; tạm lấy tài khoản đăng ký đầu tiên trên máy.
