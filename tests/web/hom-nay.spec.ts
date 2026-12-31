import { expect, test } from "@playwright/test";
import { openLesson, signUp } from "./chung.ts";

test("Hôm nay và Tiến bộ phân biệt một câu luyện với bài đo Nghe", async ({ page }) => {
  await signUp(page);
  const lesson = await openLesson(page, "nghe-a2-1");
  await page.getByRole("button", { name: "Chưa biết" }).click();
  await expect(page.getByRole("button", { name: "Câu tiếp theo" })).toBeVisible();
  await page.getByRole("link", { name: /^Dừng/ }).click();
  await expect(page.getByText(lesson.title, { exact: true })).toHaveCount(1);
  // Chọn học bao lâu thì số việc xếp vừa chừng đó, chọn lâu hơn thì không ít việc đi.
  const times = page.getByRole("group", { name: "Hôm nay bạn có bao lâu?" }), jobs = async () => Number((await times.getByText(/việc, chừng/).innerText()).match(/^\d+/)![0]);
  const counts: number[] = [];
  for (const t of ["5 phút", "10 phút", "20 phút"]) {
    await times.getByRole("button", { name: t, exact: true }).click();
    counts.push(await jobs());
    await expect(page.getByRole("heading", { name: "Sau đó" }).locator("xpath=ancestor::section[1]").getByRole("listitem")).toHaveCount(counts.at(-1)!);
  }
  expect(counts[0]).toBeGreaterThan(0);
  expect(counts).toEqual([...counts].sort((a, b) => a - b));
  for (const heading of ["Bạn đang ở đâu", "Trình độ từng kỹ năng"]) {
    const section = page.getByRole("heading", { name: heading }).locator("xpath=ancestor::section[1]");
    await expect(section).toContainText(/ước lượng từ 1 câu/i);
    await expect(section).not.toContainText("dưới A2");
    if (heading === "Bạn đang ở đâu") await page.getByRole("link", { name: "Xem kỹ hơn" }).click();
  }
  await expect(page.getByRole("button", { name: "Đo phần Nghe" })).toBeVisible();
});
