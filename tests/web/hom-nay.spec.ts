import { expect, test } from "@playwright/test";
import { openLesson, signUp } from "./chung.ts";

test("Hôm nay và Tiến bộ phân biệt một câu luyện với bài đo Nghe", async ({ page }) => {
  await signUp(page);
  const lesson = await openLesson(page, "nghe-a2-1");
  await page.getByRole("button", { name: "Chưa biết" }).click();
  await expect(page.getByRole("button", { name: "Câu tiếp theo" })).toBeVisible();
  await page.getByRole("link", { name: /^Dừng/ }).click();
  await expect(page.getByText(lesson.title, { exact: true })).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Sau đó" }).locator("../..").getByRole("listitem")).toHaveCount(4);
  for (const heading of ["Bạn đang ở đâu", "Trình độ từng kỹ năng"]) {
    const section = page.getByRole("heading", { name: heading }).locator("xpath=ancestor::section[1]");
    await expect(section).toContainText(/ước lượng từ 1 câu/i);
    await expect(section).not.toContainText("dưới A2");
    if (heading === "Bạn đang ở đâu") await page.getByRole("link", { name: "Xem kỹ hơn" }).click();
  }
  await expect(page.getByRole("button", { name: "Đo phần Nghe" })).toBeVisible();
});
