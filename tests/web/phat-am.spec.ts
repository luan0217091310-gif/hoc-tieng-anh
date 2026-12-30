import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("Bảng 44 âm và trò nghe phân biệt cặp âm hoạt động ở mọi khổ màn", async ({ page }) => {
  await signUp(page);
  await page.goto("/phat-am");

  await expect(page.getByRole("heading", { name: "Phát âm 44 âm chuẩn IPA" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Tất cả (44)" })).toBeVisible();

  // Chọn âm /θ/ và kiểm tra hình khẩu miệng + 4 từ mẫu
  await page.getByRole("button", { name: /\/θ\/\s+thin/ }).click();
  const detail = page.locator("#chi-tiet-am");
  await expect(detail).toContainText("/θ/");
  await expect(detail).toContainText("th không rung");
  await expect(detail.getByRole("img", { name: /Hình mặt cắt khẩu miệng cho âm \/θ\// })).toBeVisible();
  for (const w of ["thin", "think", "bath", "tooth"]) {
    await expect(detail.getByRole("button", { name: new RegExp(`Nghe từ ${w},`) })).toBeVisible();
  }

  // Lọc theo nhóm nguyên âm đơn
  await page.getByRole("button", { name: "Nguyên âm đơn (12)" }).click();
  await expect(page.getByRole("heading", { name: "Nguyên âm đơn (12)" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Phụ âm (24)" })).toHaveCount(0);

  // Kiểm tra tràn ngang ở 360, 390, 768, 1440 px trên tab Bảng 44 âm
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `tràn ngang ở ${width}px`).toBe(false);
  }

  // Chuyển sang tab Nghe phân biệt cặp âm
  await page.getByRole("tab", { name: "Nghe phân biệt cặp âm" }).click();
  await expect(page.getByRole("button", { name: "Nghe từ cần phân biệt" })).toBeVisible();
  await page.getByRole("button", { name: /ship\s+con tàu/ }).click();
  await expect(page.getByRole("button", { name: /Nghe lại cả hai/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Cặp tiếp theo/ })).toBeVisible();

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `tràn ngang tab phân biệt ở ${width}px`).toBe(false);
  }
});
