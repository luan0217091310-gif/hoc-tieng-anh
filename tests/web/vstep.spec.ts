import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("Trang VSTEP và phòng thi VSTEP số 1 hoạt động ở chế độ luyện có gợi ý", async ({ page }) => {
  await signUp(page);
  await page.goto("/vstep");

  await expect(page.getByRole("heading", { name: /Thi thử VSTEP/ })).toBeVisible();
  await expect(page.getByText(/Quyết định 729\/QĐ-BGDĐT/)).toBeVisible();
  await expect(page.getByRole("tab", { name: /Nghe Phần 1 \(8\)/ })).toBeVisible();
  await expect(page.getByRole("tab", { name: /Viết Bài 2 \(1\)/ })).toBeVisible();

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `tràn ngang /vstep ở ${width}px`).toBe(false);
  }

  // Mở phòng thi VSTEP ở chế độ Luyện có gợi ý
  await page.getByRole("button", { name: /Luyện có gợi ý Đề VSTEP số 1/ }).click();
  await page.waitForURL("**/thi/*");

  await expect(page.getByRole("heading", { name: "Phòng thi thử" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Kiểm tra trước khi vào phòng thi" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Thử loa" })).toBeVisible();

  // Bắt đầu luyện -> hiện màn hướng dẫn Nghe Phần 1 -> vào câu 1 -> mở gợi ý
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByRole("heading", { name: /Nghe Phần 1/ })).toBeVisible();
  await page.getByRole("button", { name: /Vào Nghe Phần 1/ }).click();

  await expect(page.getByRole("button", { name: "Gợi ý câu này" })).toBeVisible();
  await page.getByRole("button", { name: "Gợi ý câu này" }).click();
  await expect(page.getByText(/Gợi ý ·/)).toBeVisible();

  // Mở phiếu trả lời kiểm tra đủ 80 câu (Nghe + Đọc + Viết + Nói)
  await page.getByRole("button", { name: /Phiếu trả lời \(0\/80\)/ }).click();
  await expect(page.getByRole("region", { name: "Phiếu trả lời" })).toContainText("Đọc Bài 4 (B2–C1)");
  await expect(page.getByRole("region", { name: "Phiếu trả lời" })).toContainText("Nói Phần 3: phát triển chủ đề");

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `tràn ngang phòng thi VSTEP ở ${width}px`).toBe(false);
  }
});
