import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("trang chủ đề gom đủ kỹ năng và bộ từ, lọc theo chủ đề", async ({ page }) => {
  await signUp(page);
  await page.goto("/chu-de");
  await expect(page.getByRole("heading", { name: "Học theo chủ đề" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Công việc" })).toBeVisible();

  await page.getByRole("link", { name: "Du lịch" }).click();
  await expect(page).toHaveURL(/chuDe=du-lich/);
  await expect(page.getByRole("heading", { name: "Du lịch" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Công việc" })).toBeHidden();
});

test("ghi chú của tôi: thêm, lọc, sửa, xóa và ô tra từ ở trang Hôm nay", async ({ page }) => {
  await signUp(page);

  // Ô tra từ ở trang Hôm nay
  await page.goto("/hom-nay");
  await page.getByRole("button", { name: "Tra từ" }).click();
  const dialog = page.getByRole("dialog", { name: "Nghĩa của từ" });
  await expect(dialog).toBeVisible();
  await page.getByLabel("Từ tiếng Anh").fill("children");
  await page.keyboard.press("Enter");
  await expect(dialog.getByText("child", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");

  // Ghi chú của tôi
  await page.goto("/ghi-chu");
  await page.getByLabel("Gắn với").selectOption("tu");
  await page.getByLabel("Từ tiếng Anh").fill("schedule");
  await page.getByLabel("Nội dung ghi chú").fill("Lịch trình làm việc");
  await page.getByRole("button", { name: "Lưu ghi chú" }).click();

  await expect(page.getByText("Lịch trình làm việc")).toBeVisible();
  await page.getByRole("button", { name: "Sửa" }).click();
  await page.getByLabel("Sửa nội dung ghi chú").fill("Lịch trình họp tuần");
  await page.getByRole("button", { name: "Lưu sửa" }).click();
  await expect(page.getByText("Lịch trình họp tuần")).toBeVisible();

  await page.getByRole("button", { name: "Xóa" }).click();
  await expect(page.getByText("Lịch trình họp tuần")).toBeHidden();
});
