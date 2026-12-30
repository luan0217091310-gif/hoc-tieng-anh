import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("học qua video phụ đề Anh–Việt: lọc trình độ, bật tắt từng dòng phụ đề, tự dừng, lặp câu và chạm tra từ", async ({ page }) => {
  await signUp(page);
  await page.goto("/video");
  await expect(page.getByRole("heading", { level: 1, name: "Học qua video phụ đề Anh–Việt" })).toBeVisible();
  await expect(page.getByText(/VOA Learning English/).first()).toBeVisible();

  // Lọc theo trình độ B1
  await page.getByRole("link", { name: "B1", exact: true }).click();
  await expect(page).toHaveURL(/\/video\?muc=B1/);

  // Mở bài English in a Minute: To Poison the Well
  await page.getByRole("link", { name: /To Poison the Well/ }).first().click();
  await page.waitForURL("**/video/poison-the-well");
  await expect(page.getByRole("heading", { level: 1, name: /To Poison the Well/ })).toBeVisible();
  await expect(page.getByText(/Public Domain/)).toBeVisible();

  // Tắt rồi bật phụ đề tiếng Việt & tiếng Anh độc lập
  const toggleVi = page.getByRole("button", { name: /Phụ đề Việt:/ });
  await expect(toggleVi).toHaveAttribute("aria-pressed", "true");
  await toggleVi.click();
  await expect(toggleVi).toHaveAttribute("aria-pressed", "false");
  await toggleVi.click();
  await expect(toggleVi).toHaveAttribute("aria-pressed", "true");

  const toggleEn = page.getByRole("button", { name: /Phụ đề Anh:/ });
  await toggleEn.click();
  await expect(toggleEn).toHaveAttribute("aria-pressed", "false");
  await toggleEn.click();
  await expect(toggleEn).toHaveAttribute("aria-pressed", "true");

  // Bật tự dừng sau mỗi câu và chuyển câu tiếp theo
  const autoPause = page.getByRole("button", { name: /Tự dừng sau mỗi câu:/ });
  await autoPause.click();
  await expect(autoPause).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Câu sau" }).click();
  await expect(page.getByText(/^Câu 2\/7/)).toBeVisible();

  // Bấm lặp lại câu này và đổi tốc độ
  await page.getByRole("button", { name: "0,75×" }).click();
  await expect(page.getByRole("button", { name: "0,75×" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Lặp lại câu này" }).click();

  // Chạm vào một từ tiếng Anh trong phụ đề để tra nghĩa
  await page.locator(".tra-tu", { hasText: /^terrible$/i }).first().click();
  await expect(page.getByRole("dialog", { name: "Nghĩa của từ" })).toBeVisible();
  await expect(page.getByRole("dialog").getByText("terrible")).toBeVisible();
});
