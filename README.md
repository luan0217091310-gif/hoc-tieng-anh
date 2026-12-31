# CapyUp

Trang học tiếng Anh từ A1 đến C1, có luyện thi TOEIC, VSTEP và IELTS Academic. Trang đo riêng từng kỹ năng rồi xếp bài theo chỗ còn yếu.

## Chạy trên máy

Cần Node 22.18 trở lên.

```bash
npm install
npm run build
npm start          # mở http://localhost:3000
```

Dữ liệu nằm trong `data/hoc-tieng-anh.db`, tự tạo ở lần chạy đầu. Sao lưu thì chép tệp này khi trang đang tắt.

**Xem bằng điện thoại:** chạy `npm run start:wifi`, rồi mở `http://<địa chỉ IP của máy>:3000` trên điện thoại cùng mạng. Chỉ dùng ở mạng nhà, vì mọi máy trong mạng đều mở được trang. Bài nói không chạy theo cách này: trình duyệt chỉ cho dùng micro khi địa chỉ là https hoặc localhost.

**Người quản lý:** tài khoản đăng ký đầu tiên trên máy là người quản lý, có thêm mục Quản lý. Người này giao quyền cho người khác ở trang Người học.

## Đã có gì

| Phần | Nội dung |
|---|---|
| Lộ trình | Đo riêng năm kỹ năng, xếp bài theo chỗ yếu và nói lý do, học tiếp đúng câu đang dở |
| Nghe | Hội thoại, thông báo, chép chính tả, đổi tốc độ; lời thoại chỉ hiện sau khi trả lời |
| Nói | Đọc to, tả ảnh, đóng vai; nói bằng micro hoặc gõ |
| Đọc | Email, thông báo, bài báo; chạm vào từ để xem nghĩa và lưu (từ điển hơn 3.700 từ) |
| Viết | Câu, email, đoạn văn; tự sửa theo gợi ý rồi mới xem bài mẫu |
| Từ vựng | 51 bộ, hơn 2.200 từ từ A1 tới C1, từ nào cũng có tiếng đọc và câu ví dụ, 1.675 từ có hình; thẻ từ, sáu trò chơi, thống kê đã học và đến hẹn ôn |
| Chép và nói theo | 18 bộ, mỗi bộ sáu câu: chép chính tả tô đúng chỗ nghe sai; nói theo, nghe hai bản cạnh nhau, chấm phát âm ngay trên máy |
| Video | 51 video VOA theo năm chủ đề, từ A1 tới B2: phụ đề Anh–Việt từng câu, tự dừng, lặp câu, cụm nên nhớ, câu hỏi; mở lại đúng chỗ đang xem |
| Podcast | 12 tập tự viết, có lời thoại và câu hỏi |
| Từ và ngữ pháp | Bài theo trình độ và chủ đề, thẻ ôn có nhắc từ sắp quên |
| TOEIC | Luyện từng phần; đề rút gọn 50 câu, mười hai đề đầy đủ 200 câu, hai đề Nói 11 câu, hai đề Viết 8 câu |
| Quanh lớp học | Tìm nhanh (Ctrl K), buổi học 5, 10 hoặc 20 phút, chế độ tập trung, bảng phím tắt (?), tiếng nền, cỡ chữ và màu giấy khi đọc, podcast phát tiếp khi sang trang khác |
| Của bạn | Vườn từ vựng, kệ sách đã đọc, giấy khen tải về được, tủ đồ cho capybara; so bản thu cũ với bản mới, bản thu chỉ nằm trên máy |
| Khi mất mạng | Ở trang Ôn lại bấm mang thẻ theo: ôn được 7 ngày, có mạng lại thì tự cập nhật lịch ôn. Cần mở trang bằng `https` hoặc ngay trên máy đang chạy trang |
| Quản lý | Thêm, sửa, duyệt, ẩn bài; nhờ AI soạn nháp; cấp mật khẩu tạm |

Tất cả có 893 bài, 3.968 câu và 90 câu đo trình độ. TOEIC có mười hai đề đầy đủ; IELTS và VSTEP mới có một đề, thi lại sẽ gặp câu cũ.

## Bật AI

Không có AI thì trang vẫn chạy: bài nói và bài viết được máy dò theo quy tắc, chỉ bắt các lỗi hay gặp và nói rõ đó không phải AI. Có AI thì trang sửa lỗi kỹ hơn bằng tiếng Việt, đóng vai tự nhiên hơn, chấm đề Nói và Viết, soạn bài nháp cho người quản lý. Dùng AI có tốn tiền, tính theo tài khoản Claude Console.

Trên máy của bạn, đăng nhập một lần rồi ghi `AI=bat` vào tệp `.env.local`:

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

Trên máy chủ thì đặt biến `ANTHROPIC_API_KEY` trong phần cài đặt bí mật của nơi chạy trang. Đừng ghi khóa vào mã nguồn. Khởi động lại trang sau khi đổi.

- `AI_DAILY`: mỗi người được nhờ AI bao nhiêu lần một ngày, mặc định 80.
- `AI_DAILY_TOTAL`: tổng số lượt nhờ AI tối đa của cả trang trong một ngày, mặc định 500.
- `AI_MODEL`: mặc định `claude-opus-5-6`. Mô hình này yêu cầu lưu dữ liệu 30 ngày phía Anthropic.

Chữ người học viết hoặc nói (đã đổi thành chữ) được gửi tới Anthropic để góp ý. Tên và tài khoản thì không.

## Kho tệp nặng

Thư mục `kho/` có 51 video, mô hình chấm giọng và từ điển Anh–Việt lớn, khoảng 690 MB. Tải repo về là chạy đủ, không phải cài thêm. GitHub không nhận tệp quá 100 MB nên mô hình được cắt thành `am-vi.onnx.0`, `.1`, `.2`; trang tự đọc nối lại.

- `KHO_DIR` trong `.env.local`: dùng một kho khác trên máy, tìm ở đó trước rồi mới tới `kho/`.
- `KHO_URL`: lấy video và mô hình từ kho tệp trên mạng, xem phần Đưa lên mạng.
- Muốn tạo lại bộ chấm giọng: đặt `KHO_DIR` rồi chạy `npm run cai-giong`, cần có [uv](https://docs.astral.sh/uv/).

## Chấm giọng

Trình duyệt của người học tải bộ này một lần rồi tự chấm. Giọng thu không gửi đi đâu, kể cả về máy chủ của trang; trang chỉ lưu điểm và tên các âm chưa rõ. Máy chấm đúng tới đâu: `docs/do-giong.md`.

## Trang xếp bài thế nào

- **Trình độ:** mỗi kỹ năng có một số từ 0 đến 400; 100 là A2, 200 là B1, 300 là B2. Trả lời đúng câu khó thì tăng nhiều, đúng câu dễ thì tăng ít.
- **Bài kế tiếp:** kỹ năng càng xa mục tiêu càng được xếp nhiều. Hai bài liền quá khó thì lùi một mức, hai bài liền gần đúng hết thì tiến một mức.
- **Ôn lại:** câu sai quay lại sau 1, 3, 7, 16, 35 ngày. Quên thì đếm lại từ đầu.
- **Điểm TOEIC:** đổi từ trình độ theo [bảng của ETS](https://www.ets.org/pdfs/toeic/toeic-mapping-cefr-reference.pdf), luôn ghi là ước tính. ETS không công bố bảng đổi số câu đúng ra điểm, nên kết quả thi thử là một khoảng.

Luật nằm ở `src/lib/engine.ts`, cách chấm ở `src/lib/grade.ts`.

## Thêm bài

**Trên trang:** vào Quản lý, thêm bài, làm thử rồi duyệt. Bài sửa ở đây được giữ nguyên khi cập nhật mã.

**Trong mã:** bài học ở thư mục `content/`. Với câu trắc nghiệm, luôn viết đáp án đúng ở vị trí đầu; trang tự xáo khi hiện.

Mỗi câu hỏi cần giữ nguyên mã cố định để lịch sử trả lời và lịch ôn của người học không bị lệch sang câu khác:
- Thêm câu mới ở cuối bài cũ thì không cần ghi `id`.
- Chèn câu mới vào giữa bài cũ: đặt `id` riêng cho câu mới (ví dụ `{ ...choice(...), id: "nghe-b1-1-them-1" }`), hàm `seed` trong `src/lib/db.ts` sẽ bỏ qua câu có `id` khi đánh số nên các câu cũ không bị đổi mã.
- Đổi thứ tự hoặc bỏ câu trong bài cũ: ghi lại `id` cũ của từng câu bị dịch vị trí (ví dụ `nghe-b1-1-2`) và không dùng lại `id` của câu đã bỏ; câu bỏ khỏi `content/` sẽ tự chuyển sang trạng thái ẩn.

**Bộ từ** nằm ở `content/tu-vung/`, mỗi dòng một từ: `từ|loại|nghĩa|số hình|trình độ|câu ví dụ|bản dịch`, từ cần nhớ trong câu đặt giữa hai dấu sao. Hình ở `public/tu/<số hình>.webp`, lấy từ ARASAAC. Hai từ dễ lẫn trong một câu đố (vì nghĩa hoặc hình gần nhau) thì ghi chung nhóm ở `gan-nhau.ts`.

Câu nghe và từ chưa có tệp tiếng thì dùng giọng của trình duyệt. Muốn có giọng ghi sẵn, kể cả cho bài thêm trên trang:

```bash
npm install --no-save --ignore-scripts kokoro-js   # một lần, cần có ffmpeg
npm run am-thanh                                   # chỉ tạo tệp còn thiếu
npm run build                                      # rồi khởi động lại trang
```

Giọng đọc do [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) tạo (giấy phép Apache 2.0). Hình của từ vựng theo giấy phép CC BY-NC-SA: trang mà chuyển sang kinh doanh thì phải thay hình hoặc xin phép ARASAAC.

## Thêm video

Video lấy từ VOA Learning English, phạm vi công cộng. Tệp video ở `kho/video/`; phụ đề, cụm từ và câu hỏi ở `content/video/`. Máy chưa có tệp thì trang vẫn hiện đủ phụ đề và đọc từng câu bằng giọng trình duyệt.

Chép video đang có trong bài học ra kho (cần gói VOA của Kiwix ở `$KHO_DIR/tho/voa/voa.zim`):

```bash
KHO_DIR=C:/duong-dan/kho node scripts/trich-voa-video.mjs
```

Thêm một video mới, cần thêm `ffmpeg` và [whisper.cpp](https://github.com/ggml-org/whisper.cpp):

1. Lấy tệp: `node scripts/trich-voa-video.mjs ten-bai=MA_VIDEO`.
2. Lấy tiếng: `ffmpeg -i ten-bai.webm -ac 1 -ar 16000 wav/ten-bai.wav`.
3. Cho máy nghe để có giờ của từng từ: `whisper-cli -m ggml-large-v3-turbo-q5_0.bin -l en -mc 0 -ojf -nfa -dtw large.v3.turbo -f wav/ten-bai.wav`. Đừng bỏ `-mc 0`: thiếu nó máy hay chép lặp câu cũ.
4. Soạn `soan/ten-bai.txt` theo mẫu ghi ở đầu `scripts/phu-de-video.mjs`: phụ đề hai thứ tiếng, cụm từ, ba câu hỏi.
5. Chạy `node scripts/phu-de-video.mjs soan wav ten-bai`, dán kết quả vào `content/video/<nhóm>.ts`. Chỗ nào máy nghe khác bản soạn thì lệnh in ra; mở video nghe lại chỗ đó.

## Kiểm tra

```bash
npm run kieu       # kiểu dữ liệu
npm test           # nội dung bài, cách chấm, lộ trình, lượt học
npm run test:web   # đi qua cả trang bằng trình duyệt, khổ điện thoại và máy tính; build riêng, không đụng bản đang chạy
```

## Đưa lên mạng

Trang chạy trên Vercel, dữ liệu nằm ở [Turso](https://turso.tech). Cả hai có gói 0 đồng.

1. Trong dự án Vercel, thêm Turso từ mục Storage. Vercel tự đặt `TURSO_DATABASE_URL` và `TURSO_AUTH_TOKEN`. Tạo Turso ở chỗ khác thì điền `DATABASE_URL` và `DATABASE_TOKEN` theo `.env.example`.
2. Nối dự án với repo GitHub. Đừng đẩy bằng lệnh `vercel` từ máy: gói 0 đồng chỉ nhận 100 MB, mà tiếng đọc đã 256 MB. Nối xong thì mỗi lần gộp vào `main` là trang tự cập nhật.
3. Lên xong thì **tạo tài khoản ngay**: người đăng ký đầu tiên là người quản lý.

Máy chủ chạy hàm và cơ sở dữ liệu cùng đặt ở Tokyo (`regions` trong `vercel.json`); đổi chỗ này thì đổi cả chỗ kia. Video và mô hình chấm giọng không gói vào bản đăng, vì gói 0 đồng chỉ giữ tổng cộng 10 GB cho mọi bản đăng. Chúng nằm ở Vercel Blob, xếp giống hệt `kho/video` và `kho/giong` (mô hình để nguyên một tệp `am-vi.onnx`), địa chỉ gốc ghi ở biến `KHO_URL`. Thêm video mới thì tải tệp lên Blob nữa. Gói 0 đồng cho 1 GB chứa và 10 GB tải mỗi tháng; quá mức thì kho tạm ngưng 30 ngày, không tính tiền.

Thiết kế giao diện: `DESIGN.md`. Ba AI cùng làm dự án theo luật ở `AGENTS.md`; việc nằm ở GitHub Issues, xem bằng `node scripts/viec.mjs claude`.
