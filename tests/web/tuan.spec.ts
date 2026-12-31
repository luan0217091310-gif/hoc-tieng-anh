import { expect, test } from "@playwright/test";
import { answer, answered, openLesson, overflow, signUp } from "./chung.ts";

test("tổng kết tuần: tuần trống nói rõ, học xong thì hiện bài vừa học và một việc nên học tiếp", async ({ page }) => {
  await signUp(page);
  await page.goto("/tien-bo");
  await page.getByRole("link", { name: "Tổng kết tuần" }).click();
  await expect(page).toHaveURL(/\/tuan$/);
  await expect(page.getByRole("heading", { name: "Tuần này chưa có bài nào" })).toBeVisible();
  // Không có chuỗi ngày, không có lời thúc.
  await expect(page.locator("main")).not.toContainText(/chuỗi|liên tiếp|đừng bỏ/i);

  const lesson = await openLesson(page, "tu-a2-1");
  for (const [i, item] of lesson.items.slice(0, 3).entries()) {
    await answer(page, item);
    await Promise.all([answered(page), page.getByRole("button", { name: "Kiểm tra" }).click()]);
    if (i < 2) await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  }

  await page.goto("/tuan");
  await expect(page.getByRole("heading", { name: "Đã học gì" })).toBeVisible();
  await expect(page.locator("main")).toContainText("3 câu đã làm, đúng 100%");
  await expect(page.getByRole("link", { name: new RegExp(lesson.title) })).toContainText("3 câu, đúng 3 trên 3");
  await expect(page.getByRole("heading", { name: "Một thứ nên học tiếp" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Luyện|Đo phần|Học bài này/ })).toHaveCount(1);
  expect(await overflow(page)).toBeLessThanOrEqual(0);

  // Ngày không phải thứ Hai thì về tuần này; tuần cũ chưa học thì nói là chưa có bài.
  await page.goto("/tuan?tuan=2026-06-03");
  await expect(page).toHaveURL(/\/tuan$/);
  await page.goto("/tuan?tuan=2026-06-01");
  await expect(page.getByRole("heading", { name: "Tuần đó chưa có bài nào" })).toBeVisible();
});
