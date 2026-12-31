import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("chữa đề: đo giờ nhóm câu đang mở, tô câu chứng cứ, gọi tên bẫy, có nút luyện tiếp", async ({ page }) => {
  test.setTimeout(120_000);
  await signUp(page);
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Luyện có gợi ý Đề rút gọn" }).click();
  await page.waitForURL("**/thi/**");
  const id = page.url().split("/").at(-1)!;
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await page.getByRole("button", { name: "Vào Part 1" }).click();

  // Tới nhóm đọc cuối, ở lại một lúc rồi chọn đáp án: giờ của đúng nhóm này được gửi đi.
  await page.getByRole("button", { name: /Phiếu trả lời/ }).click();
  await page.getByRole("region", { name: "Phiếu trả lời" }).getByRole("button", { name: /^Tới câu 50:/ }).click();
  await page.getByRole("button", { name: "Vào Part 7" }).click();
  await page.waitForTimeout(1500);
  const saved = page.waitForRequest((r) => r.url().endsWith(`/api/thi/${id}`) && Object.values((r.postDataJSON() as { times: Record<string, number> }).times).some((s) => s >= 1));
  for (const group of await page.getByRole("radiogroup").all()) await group.getByRole("radio").first().check();
  const times = ((await saved).postDataJSON() as { times: Record<string, number> }).times;
  expect(Object.keys(times)).toHaveLength(1);

  // Đang làm thì chưa có câu trích hay tên bẫy nào.
  await expect(page.locator(".to-chung-cu")).toHaveCount(0);
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await page.getByRole("button", { name: "Nộp và xem kết quả" }).click();

  await expect(page.getByRole("heading", { name: "Chỗ tốn giờ nhất" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Luyện loại câu này" }).or(page.getByRole("heading", { name: "Phiếu kết quả từng phần" })).first()).toBeVisible();
  await page.getByText(/^Xem \d+ câu chưa đúng/).last().click();
  const quote = page.locator("article .to-chung-cu").first(), text = (await quote.innerText()).trim();
  await page.getByRole("button", { name: "Xem trong bài" }).first().click();
  const number = page.locator(".so-cau:focus");
  await expect(number).toBeVisible();
  await expect(number.locator("xpath=..")).toContainText(text.slice(0, 20));
  await page.getByText("Các lựa chọn khác sai ở đâu").first().click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
