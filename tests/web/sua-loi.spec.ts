import { expect, test } from "@playwright/test";
import { overflow, signUp } from "./chung.ts";

test("Phòng sửa lỗi người Việt: bấm chỗ sai, sửa câu, viết câu tương tự và đưa câu sai vào lịch ôn", async ({ page }) => {
  await signUp(page);

  // Vào từ Luyện tập
  await page.goto("/luyen-tap");
  await page.getByRole("link", { name: /Phòng sửa lỗi người Việt hay mắc/ }).click();
  await page.waitForURL("**/sua-loi");

  await expect(page.getByRole("heading", { name: "Phòng sửa lỗi người Việt hay mắc" })).toBeVisible();

  // Kiểm tra tràn ngang ở 360, 390, 768, 1440 px
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang /sua-loi ở ${width}px`).toBe(false);
  }

  // Câu 1 (sl-thieu-be-1): "My brother very tall." -> bấm "brother", sửa thành "My brother is very tall."
  await page.getByRole("group", { name: "Chọn chỗ sai trong câu" }).getByRole("button", { name: "brother" }).click();
  await page.getByLabel(/Sửa lại câu này cho đúng/).fill("My brother is very tall.");
  await page.getByRole("button", { name: "Kiểm tra câu sửa" }).click();
  await expect(page.getByText("Chính xác. Bạn tìm đúng chỗ sai và sửa rất gọn.")).toBeVisible();
  await expect(page.getByText("Tự viết một câu tương tự")).toBeVisible();

  // Tự viết câu tương tự
  await page.getByLabel("Câu tiếng Anh tương tự của bạn").fill("My sister is very friendly.");
  await page.getByRole("button", { name: "Chấm câu tự viết" }).click();
  await expect(page.getByText("Viết chuẩn rồi!")).toBeVisible();

  // Sang câu 2 và cố tình làm sai để kiểm tra đưa vào mục Ôn lại
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await page.getByRole("button", { name: "Xem đáp án" }).click();
  await expect(page.getByText(/Đã thêm câu này vào/)).toBeVisible();

  // Kiểm tra mục Ôn lại có câu vừa sai
  await page.goto("/on-lai");
  await expect(page.getByText(/Phòng sửa lỗi/)).toBeVisible();
});
