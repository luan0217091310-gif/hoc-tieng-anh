import { expect, test } from "@playwright/test";
import { lessons } from "../../content/index.ts";
import { answer, answered, signUp } from "./chung.ts";

test("tài khoản mới: lịch 90 ngày trống không nhắc nhở, phân tích TOEIC báo rõ chưa đủ dữ liệu", async ({ page }) => {
  await signUp(page);

  await page.goto("/tien-bo");
  await expect(page.getByRole("heading", { name: "Lịch học 90 ngày" })).toBeVisible();
  await expect(page.getByText("Chưa đủ dữ liệu trong 90 ngày qua")).toBeVisible();
  await expect(page.getByText("Không có lượt học.")).toBeVisible();

  // Giữ luật H-01: không có chuỗi ngày, điểm danh, thưởng phạt hay câu nhắc gây áp lực.
  const body = await page.locator("main").innerText();
  expect(body).not.toMatch(/chuỗi ngày|streak|điểm danh|bạn sắp mất|bỏ lỡ/i);

  await page.goto("/toeic");
  await expect(page.getByRole("heading", { name: "Lịch sử làm bài" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Phân tích kết quả TOEIC" })).toBeVisible();
  await expect(page.getByText("Chưa đủ dữ liệu để phân tích phần yếu")).toBeVisible();
});

test("làm xong một bài TOEIC: lịch 90 ngày, số theo kỹ năng và phân tích kết quả khớp đúng, bấm luyện ngay mở bài mới", async ({ page }) => {
  test.setTimeout(120_000);
  await signUp(page);
  const p6 = lessons.find((l) => l.id === "toeic-p6-1")!;

  // Mở bài Part 6 trực tiếp từ trang TOEIC.
  await page.goto("/toeic");
  await page.getByRole("button", { name: `Học: ${p6.title}` }).click();
  await page.getByRole("button", { name: "Làm câu đầu tiên" }).click();

  // Làm 4 câu đầu: 1 câu đúng, 3 câu sai (để Part 6 đạt 25% < 60% và đủ ngưỡng 4 câu).
  for (let i = 0; i < p6.items.length; i++) {
    const item = p6.items[i];
    if (item.kind !== "choice") throw new Error("Cần câu trắc nghiệm");
    if (i === 0) {
      await answer(page, item);
    } else {
      await page.getByRole("radio", { name: item.options[1], exact: true }).check();
    }
    const submit = page.getByRole("button", { name: /^(Trả lời|Kiểm tra)$/ });
    await expect(submit).toBeEnabled();
    await Promise.all([answered(page), submit.click()]);
    await page.getByRole("button", { name: /^(Câu tiếp theo|Xem kết quả)$/ }).click();
  }

  // Làm nốt 3 câu hỏi lại ở cuối bài (chọn đáp án đúng để hoàn tất bài).
  for (let retry = 0; retry < 3; retry++) {
    const item = p6.items[1 + retry];
    await answer(page, item);
    await Promise.all([answered(page), page.getByRole("button", { name: /^(Trả lời|Kiểm tra)$/ }).click()]);
    await page.getByRole("button", { name: /^(Câu tiếp theo|Xem kết quả)$/ }).click();
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Đúng 1 trên 4 câu ngay lần đầu");

  // 1) Kiểm tra trang Tiến bộ: lịch 90 ngày + chi tiết ngày + thống kê từng kỹ năng.
  await page.goto("/tien-bo");
  await expect(page.getByText(/90 ngày qua: 1 bài xong, 4 câu đã làm, đúng 25%/)).toBeVisible();

  const detail = page.getByRole("region", { name: "Chi tiết ngày đã chọn" });
  await expect(detail).toContainText(p6.title);
  await expect(detail).toContainText("4 câu, đúng 1/4");

  // Bấm sang một ô trống trong lịch: chỉ báo "Không có lượt học.", không có lời trách.
  await page.getByRole("button", { name: /: trống$/ }).first().click();
  await expect(detail).toContainText("Không có lượt học.");

  // Bấm lại ô có học: thấy lại đúng bài đã làm.
  await page.getByRole("button", { name: /: 4 câu$/ }).click();
  await expect(detail).toContainText(p6.title);

  // Bảng từng kỹ năng: Đọc có 1 bài, 4 câu, đúng 25%.
  await expect(page.getByText("1 bài · 4 câu")).toBeVisible();
  await expect(page.getByText(/^đúng 25% · /)).toBeVisible();

  // 2) Kiểm tra trang TOEIC: lịch sử làm bài + phân tích phần hay sai + sai kiểu gì + bấm luyện ngay.
  await page.goto("/toeic");
  await expect(page.getByRole("heading", { name: "Lịch sử làm bài" })).toBeVisible();
  await expect(page.locator("#phan-tich")).toContainText("Part 6: điền đoạn");
  await expect(page.locator("#phan-tich")).toContainText("đúng 1/4 câu (25%)");
  await expect(page.locator("#phan-tich")).toContainText("Cần luyện thêm");
  await expect(page.locator("#phan-tich")).toContainText("Sai kiểu gì");

  // Bấm nút "Luyện ngay" trong mục Nên luyện gì tiếp -> vào thẳng bài luyện tiếp theo.
  const nextBtn = page.locator("#phan-tich").getByRole("button", { name: /^Luyện ngay:/ }).first();
  await expect(nextBtn).toBeVisible();
  await nextBtn.click();
  await page.waitForURL("**/hoc/**");
  await expect(page.getByRole("button", { name: "Làm câu đầu tiên" })).toBeVisible();
});
