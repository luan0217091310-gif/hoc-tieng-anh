import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("Trang Giao tiếp hiển thị 20 tình huống, cụm từ và thành ngữ gọn ở mọi khổ màn", async ({ page }) => {
  await signUp(page);
  await page.goto("/giao-tiep");

  await expect(page.getByRole("heading", { name: "Giao tiếp, cụm từ và thành ngữ" })).toBeVisible();

  // Chọn tình huống Khám bệnh & tả triệu chứng (khác nhau giữa select di động và sidebar máy tính)
  const select = page.getByLabel("Chọn tình huống (20)");
  if (await select.isVisible()) {
    await select.selectOption("kham-benh");
  } else {
    await page.getByRole("button", { name: /Khám bệnh & tả triệu chứng/ }).click();
  }
  await expect(page.getByRole("heading", { name: "Khám bệnh & tả triệu chứng" })).toBeVisible();
  await expect(page.getByText("I am allergic to penicillin.")).toBeVisible();
  await expect(page.getByText("Câu đáp lại").first()).toBeVisible();

  // Lọc mức lịch sự Trang trọng
  await page.getByRole("button", { name: "Trang trọng" }).click();
  await expect(page.getByText("I am allergic to penicillin.")).toBeVisible();
  await expect(page.getByText("My stomach has been upset after eating last night.")).toHaveCount(0);

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `tràn ngang tab tình huống ở ${width}px`).toBe(false);
  }

  // Tab Cụm từ đi cùng nhau
  await page.getByRole("tab", { name: /Cụm từ đi cùng nhau/ }).click();
  await expect(page.getByText("make a decision", { exact: true })).toBeVisible();
  await page.getByLabel("Tìm cụm từ").fill("heavy rain");
  await expect(page.getByText("heavy rain", { exact: true })).toBeVisible();

  // Tab Thành ngữ B1-C1
  await page.getByRole("tab", { name: /Thành ngữ B1–C1/ }).click();
  await page.getByRole("button", { name: /^C1 \(/ }).click();
  await expect(page.getByText("the elephant in the room", { exact: true })).toBeVisible();

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `tràn ngang tab thành ngữ ở ${width}px`).toBe(false);
  }
});
