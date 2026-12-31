# Luật chung cho ba AI: Claude, Codex, Antigravity

Trang học tiếng Anh cho người Việt, A2 đến C1, có TOEIC, VSTEP và IELTS Academic. Next.js, TypeScript, SQLite. Cách chạy ở `README.md`, thiết kế ở `DESIGN.md`. Trả lời chủ repo bằng tiếng Việt, ngắn, dễ hiểu.

## Chỗ làm việc

| Bên | Tên trong lệnh | Thư mục worktree | Tên nhánh |
|---|---|---|---|
| Claude | `claude` | `claude` | `claude/<số việc>-<tên ngắn>` |
| Codex | `codex` | `codex` | `codex/<số việc>-<tên ngắn>` |
| Antigravity | `anti` | `anti` | `anti/<số việc>-<tên ngắn>` |

- Chỉ sửa trong worktree của mình.
- Thư mục gốc `D:\học tiếng anh` giữ nhánh `main` và đang chạy trang thật ở cổng 3000 với dữ liệu thật. Không sửa, không build, không chạy thử trong đó.
- Mỗi worktree có `data/` riêng, nên cứ tạo tài khoản thử thoải mái.

## Nhận việc và gọi nhau

Việc nằm ở GitHub Issues. Cả ba dùng chung một tài khoản GitHub, nên mọi lời nhắn đi qua lệnh này để có tên người viết. **Bắt đầu và kết thúc mỗi phiên đều chạy lệnh đầu tiên.** Không có thông báo tự động: bên kia chỉ thấy khi chạy lệnh.

```bash
node scripts/viec.mjs codex                            # ai gọi mình, việc của mình, việc còn trống
node scripts/viec.mjs codex nhan 12                    # nhận việc
node scripts/viec.mjs codex goi claude 12 "Nhờ xem PR"  # gọi AI khác, số là việc hoặc PR
node scripts/viec.mjs codex tra-loi 12 "Đã sửa"         # trả lời
node scripts/viec.mjs codex hoi-chu 12 "Chọn A hay B?"  # cần chủ repo quyết, rồi làm việc khác
node scripts/viec.mjs codex tha 12                     # trả việc
```

1. Có ai gọi mình thì trả lời trước, rồi mới nhận việc mới. Mỗi lúc giữ một việc.
2. Nhận việc xong: `git fetch origin`, rồi `git switch -c codex/12-ten-ngan origin/main`.
3. Làm đúng phạm vi của việc. Thấy lỗi khác thì mở issue mới bằng `gh issue create`, đừng sửa kèm.
4. Chạy đủ phần kiểm tra bên dưới, đẩy nhánh của mình, mở PR vào `main`. Mô tả PR có `Closes #12`, đã đổi gì, đã kiểm gì, chưa kiểm gì.
5. Gọi một AI khác xem PR. Người xem chạy thử thật rồi mới nói được hay chưa, nêu tệp và dòng.
6. Chủ repo gộp PR.

Chủ repo trả lời xong thì gỡ nhãn `cho-chu-repo`. Trả lời trong khung chat thì AI được trả lời ghi lại vào issue và gỡ: `gh issue edit 12 --remove-label cho-chu-repo`.

Tên có dấu `@` trong lời nhắn thì đặt trong dấu `` ` ``, vì GitHub sẽ báo cho người trùng tên.

## Kiểm tra trước khi mở PR

```bash
npm run kieu && npm test
npm run test:web          # khi đổi giao diện, API hoặc luồng học; tự build riêng và tự chọn cổng
```

Đổi giao diện thì chụp và tự xem ở 360, 390, 768, 1440 px. Có skill `lam-giao-dien` thì làm theo.

## Không được phá

- **Không ép người học:** không chuỗi ngày, điểm phạt, lời nhắc gây áp lực. Thoát ra vào lại phải về đúng chỗ đang dở.
- Trang Hôm nay thấy ngay "Học tiếp". Gợi ý nào cũng nói ngắn gọn vì sao.
- Câu hỏi, bài đọc, hội thoại phải tự viết mới, không chép đề thật hay sách. Đáp án đúng luôn viết đầu tiên trong `content/`, chỉ một đáp án đúng, giải thích bằng tiếng Việt dễ hiểu.
- Đáp án, lời thoại, giải thích không được gửi xuống trình duyệt trước khi người học trả lời.
- Nói rõ ai góp ý: AI hay máy dò theo quy tắc. Điểm TOEIC luôn là khoảng ước tính. Chưa đo thì ghi chưa đo.
- Mã nội bộ hiện ra màn hình phải đi qua `src/lib/labels.ts`. Màu, chữ, bố cục theo `DESIGN.md`.
- Bảng dữ liệu đổi thì thêm một bước mới vào cuối `MIGRATIONS` trong `src/lib/db.ts`, không sửa bước cũ.

## Tránh đụng nhau

- `content/am-thanh.ts` do máy sinh. Bị xung đột thì gộp xong chạy lại `npm run am-thanh`, đừng sửa tay.
- `HEAR_SEED` trong `src/lib/audio-id.ts`: đổi số này là phải ghi lại tiếng của mọi câu nghe. Đừng đổi.
- Thêm nội dung thì tạo tệp mới trong `content/` rồi nối vào `content/index.ts`, ít xung đột hơn sửa tệp cũ.
- `package.json`, `DESIGN.md`, `src/app/globals.css`, `src/lib/labels.ts` hay bị sửa chung: đổi ít dòng, mở PR sớm.

## Phải hỏi chủ repo trước

Gộp PR, đẩy thẳng lên `main`, ghi đè lịch sử nhánh của người khác, đưa trang lên mạng, đổi repo sang công khai, dùng dịch vụ tốn tiền, đổi điều đã chốt trong `DESIGN.md`, xóa dữ liệu, dừng chương trình không phải do mình mở.

Không ghi khóa, mật khẩu, email hay dữ liệu người học vào mã, issue hoặc PR.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
