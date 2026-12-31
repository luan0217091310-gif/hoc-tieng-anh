import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";
import { lessons } from "../../content/index.ts";

test("phòng thi chế độ Thi như thật: kiểm tra loa, hướng dẫn từng phần, chặn gợi ý và có phiếu trả lời", async ({ page }) => {
  await signUp(page);
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Thi Đề rút gọn" }).click();
  await page.waitForURL("**/thi/**");
  const examId = page.url().split("/").at(-1)!;

  // Phòng chờ có kiểm tra loa, chỗ ngồi và hướng dẫn từng phần.
  await expect(page.getByRole("heading", { name: "Kiểm tra trước khi vào phòng thi" })).toBeVisible();
  await page.getByRole("button", { name: "Thử loa" }).click();
  await expect(page.getByText(/Đã phát hai tiếng bíp ngắn/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Hướng dẫn từng phần trong đề" })).toBeVisible();
  await page.getByRole("tab", { name: /^Part 5/ }).click();
  await expect(page.getByText("Một câu mẫu đã làm")).toBeVisible();

  await page.getByRole("button", { name: "Bắt đầu" }).click();
  // Chế độ Thi như thật không hiện nút gợi ý và API gợi ý trả 403.
  await expect(page.getByRole("button", { name: "Gợi ý câu này" })).toHaveCount(0);
  const api = await page.request.post(`/api/thi/${examId}/goi-y`, { data: { itemKey: "de-ngan-p1-1" } });
  expect(api.status()).toBe(403);

  // Qua hết phần nghe tới phần đọc.
  const reading = page.getByRole("navigation", { name: "Các nhóm câu" });
  while (!(await reading.isVisible())) await page.getByRole("button", { name: "Sang câu sau" }).click();
  await expect(page.getByRole("timer")).toBeVisible();

  // Mở Phiếu trả lời và nhảy tới một câu phần Đọc.
  await page.getByRole("button", { name: /Phiếu trả lời/ }).click();
  const sheet = page.getByRole("region", { name: "Phiếu trả lời" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: /^Tới câu 25:/ }).click();
  await expect(sheet).toBeHidden();
  await page.getByRole("radio").first().check();

  // Nộp bài và thấy khoảng điểm ước tính + phiếu kết quả từng phần.
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await page.getByRole("button", { name: "Nộp và xem kết quả" }).click();
  await expect(page.getByText("điểm ước tính")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Phiếu kết quả từng phần" })).toBeVisible();
});

test("phòng thi chế độ Luyện có gợi ý: hướng dẫn từng phần, bấm mới tải gợi ý, không quy ra điểm", async ({ page }) => {
  await signUp(page);
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Luyện có gợi ý Đề rút gọn" }).click();
  await page.waitForURL("**/thi/**");

  await expect(page.getByText("Luyện có gợi ý · Đề rút gọn")).toBeVisible();
  await page.getByRole("button", { name: "Bắt đầu" }).click();

  // Vào Part 1 hiện màn hướng dẫn phần này trước.
  await expect(page.getByText("Hướng dẫn trước khi làm phần này")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Part 1: tả ảnh" })).toBeVisible();
  await page.getByRole("button", { name: "Vào Part 1" }).click();

  // Không đếm ngược, cho nghe lại và chỉ tải gợi ý khi bấm.
  await expect(page.getByText("Không giới hạn giờ")).toBeVisible();
  await expect(page.getByText("Gợi ý ·")).toHaveCount(0);
  const hintCall = page.waitForResponse((r) => r.url().includes("/goi-y") && r.ok());
  await page.getByRole("button", { name: "Gợi ý câu này" }).click();
  await hintCall;
  await expect(page.getByText(/^Gợi ý ·/)).toBeVisible();

  // Chọn đáp án câu 1 rồi nhảy sang câu 50 (Part 7) qua Phiếu trả lời.
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: /Phiếu trả lời/ }).click();
  await page.getByRole("region", { name: "Phiếu trả lời" }).getByRole("button", { name: /^Tới câu 50:/ }).click();

  // Sang Part 7 hiện màn hướng dẫn phần mới, vào Part 7, chọn đáp án, tạm dừng, tải lại vẫn giữ đúng Part 7.
  await expect(page.getByRole("heading", { name: "Part 7: đọc hiểu" })).toBeVisible();
  await page.getByRole("button", { name: "Vào Part 7" }).click();
  await page.getByRole("radio").first().check();

  const savedPause = page.waitForResponse((r) => r.url().includes("/api/thi/") && r.ok());
  await page.getByRole("button", { name: "Tạm dừng" }).click();
  await savedPause;
  await expect(page.getByText(/Đang ở Part 7: đọc hiểu/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/Đang ở Part 7: đọc hiểu/)).toBeVisible();
  await page.getByRole("button", { name: "Làm tiếp" }).click();
  await expect(page.getByText(/^Part 7: đọc hiểu\./)).toBeVisible();

  // Nộp bài luyện: không quy ra điểm TOEIC, vẫn có phiếu từng phần và nút chuyển sang Thi như thật.
  await page.getByRole("button", { name: "Nộp bài" }).click();
  // Đang ở cuối trang mà nộp thì trang kết quả vẫn phải mở từ đầu, thấy ngay kết quả.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.getByRole("button", { name: "Nộp và xem kết quả" }).click();
  await expect(page.getByText(/không quy ra điểm TOEIC/i)).toBeVisible();
  await expect(page.getByText("điểm ước tính")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Phiếu kết quả từng phần" })).toBeVisible();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole("button", { name: "Thi như thật đề này" })).toBeVisible();
});

test("thi như thật: nghe trọn câu 1 rồi tạm dừng và làm tiếp thì không phát lại băng", async ({ page }) => {
  await signUp(page);
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Thi Đề rút gọn" }).click();
  await page.waitForURL("**/thi/**");
  await page.getByRole("button", { name: "Bắt đầu" }).click();

  // Chờ nghe trọn câu 1 sang giai đoạn chọn đáp án.
  await expect(page.getByText("Đang phát, chỉ một lần")).toBeVisible();
  await page.getByRole("radio").first().check();
  await expect(page.getByText(/Chọn đáp án, sang câu sau/)).toBeVisible({ timeout: 30_000 });

  // Tạm dừng sau khi băng đã phát xong, rồi làm tiếp -> phải ở lại giai đoạn chọn đáp án, không phát lại băng.
  const saved = page.waitForResponse((r) => r.url().includes("/api/thi/") && r.ok());
  await page.getByRole("button", { name: "Tạm dừng" }).click();
  await saved;
  await expect(page.getByText(/Đoạn nghe này đã phát xong/)).toBeVisible();

  await page.reload();
  await expect(page.getByText(/Đoạn nghe này đã phát xong/)).toBeVisible();
  await page.getByRole("button", { name: "Làm tiếp" }).click();
  await expect(page.getByText(/Chọn đáp án, sang câu sau/)).toBeVisible();
  await expect(page.getByText("Đang phát, chỉ một lần")).toHaveCount(0);
});

test("kệ đề đầy đủ: bấm số để đổi đề, thoát ra vào lại thì đề đang dở được mở sẵn và là nút chính", async ({ page }) => {
  await signUp(page);
  await page.goto("/toeic");
  const shelf = page.getByRole("group", { name: "Chọn đề đầy đủ" });
  await expect(shelf.getByRole("radio")).toHaveCount(new Set(lessons.map((l) => l.set).filter((s) => /^de-\d+$/.test(s ?? ""))).size);
  await expect(shelf.getByRole("radio", { name: "Đề số 1, chưa làm" })).toBeChecked();

  await shelf.getByRole("radio", { name: "Đề số 5, chưa làm" }).check();
  await expect(page.getByText("Đề đầy đủ số 5", { exact: false }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Thi Đề đầy đủ số 1", exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Luyện có gợi ý Đề đầy đủ số 5" }).click();
  await page.waitForURL("**/thi/**");

  await page.goto("/toeic");
  await expect(shelf.getByRole("radio", { name: "Đề số 5, đang làm dở" })).toBeChecked();
  await expect(page.getByRole("link", { name: "Luyện tiếp Đề đầy đủ số 5" })).toHaveClass(/nut-chinh/);
  await expect(page.locator("main .nut-chinh")).toHaveCount(1);
});
