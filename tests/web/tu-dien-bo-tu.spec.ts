import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("từ điển Anh–Việt: tra từ, xem nghĩa/ví dụ và bấm một lần để lưu", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-dien");
  await page.getByLabel("Nhập từ tiếng Anh hoặc nghĩa tiếng Việt").fill("schedule");
  await page.getByRole("button", { name: "Tra từ" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "schedule" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Câu ví dụ" })).toBeVisible();
  await page.getByRole("button", { name: "Lưu để ôn" }).click();
  await expect(page.getByText("Đã lưu để ôn")).toBeVisible();

  await page.goto("/tu-vung/cua-toi");
  await expect(page.getByText("schedule", { exact: true }).first()).toBeVisible();
});

test("tự tạo bộ từ, học thẻ, nghe nối tiếp và xóa bộ từ có xác nhận", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-vung/cua-toi");
  await page.getByLabel("Tên bộ từ").fill("Từ họp dự án");
  await page.getByLabel("Dán danh sách từ (mỗi dòng một từ)").fill([
    "schedule",
    "deadline | hạn chót | We met the deadline. | Chúng tôi kịp hạn chót.",
    "milestone | cột mốc | This is a major milestone. | Đây là một cột mốc lớn.",
  ].join("\n"));
  await page.getByRole("button", { name: "Tạo bộ từ" }).click();

  await page.waitForURL("**/tu-vung/rieng-*");
  await expect(page.getByRole("heading", { level: 1, name: "Từ họp dự án" })).toBeVisible();
  await expect(page.getByText("3 từ, chia 1 phần.")).toBeVisible();

  // Xem thẻ từ của bộ tự tạo
  await page.getByRole("link", { name: "Học phần 1" }).click();
  await page.waitForURL("**/the-tu/rieng-*/1");
  await expect(page.locator("main strong[lang=en]").first()).toBeVisible();
  await page.getByRole("button", { name: "Xem nghĩa" }).click();
  await page.getByRole("link", { name: "Dừng" }).click();
  await page.waitForURL("**/tu-vung/rieng-*");

  // Mở chế độ nghe nối tiếp
  await page.getByRole("link", { name: "Nghe nối tiếp" }).click();
  await page.waitForURL("**/tu-vung/nghe?bo=rieng-*");
  await expect(page.getByRole("heading", { level: 1, name: /Nghe nối tiếp: Từ họp dự án/ })).toBeVisible();
  await expect(page.getByText("Từ 1/3")).toBeVisible();
  await page.getByRole("button", { name: "1,25×" }).click();
  await expect(page.getByRole("button", { name: "1,25×" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Đọc mỗi từ 2 lần/ }).click();
  await expect(page.getByRole("button", { name: "Đọc mỗi từ 2 lần: Bật" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Từ sau" }).click();
  await expect(page.getByText("Từ 2/3")).toBeVisible();

  // Quay lại trang bộ từ và thử xóa có hộp xác nhận
  await page.getByRole("link", { name: "Quay lại" }).click();
  await page.waitForURL("**/tu-vung/rieng-*");
  await page.getByRole("button", { name: "Xóa bộ từ Từ họp dự án" }).click();
  const backBtn = page.getByRole("button", { name: "Quay lại" });
  await expect(backBtn).toBeFocused();
  await page.getByRole("button", { name: "Xác nhận xóa" }).click();
  await page.waitForURL("**/tu-vung/cua-toi");
  await expect(page.getByRole("heading", { name: "Bộ từ tự tạo (0)" })).toBeVisible();
});
