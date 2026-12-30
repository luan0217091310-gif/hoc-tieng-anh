import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("Đề IELTS số 1: điền chữ, chọn trong danh sách, nộp bài và xem lại đáp án", async ({ page }) => {
  test.setTimeout(90_000);
  await signUp(page);
  await page.goto("/ielts");
  await expect(page.getByRole("heading", { name: /Thi thử IELTS/ })).toBeVisible();
  await expect(page.getByText(/khoảng ước tính trên thang 9/)).toBeVisible();
  const wide = async (where: string) => {
    for (const width of [360, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), `tràn ngang ${where} ở ${width}px`).toBe(false);
    }
    await page.setViewportSize({ width: 390, height: 844 });
  };
  await wide("/ielts");

  await page.getByRole("button", { name: /Luyện có gợi ý Đề IELTS/ }).click();
  await page.waitForURL("**/thi/*");
  await page.getByRole("button", { name: "Bắt đầu", exact: true }).click();
  await page.getByRole("button", { name: /Vào Nghe Phần 1/ }).click();

  // Điền chữ ngay trong câu; gợi ý không được nói đáp án.
  await expect(page.getByText("Câu 1–5.")).toBeVisible();
  await page.getByLabel("Câu 1, điền chỗ trống").fill("marsh");
  await page.getByLabel("Câu 2, điền chỗ trống").fill("Orchid");
  await page.getByRole("button", { name: "Gợi ý câu này" }).nth(1).click();
  await expect(page.getByText(/Gợi ý ·/)).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Orchard");
  await wide("câu điền chữ");

  const jump = async (n: number, enter?: RegExp) => {
    await page.getByRole("button", { name: /^Phiếu trả lời/ }).click();
    await page.getByRole("button", { name: new RegExp(`^Tới câu ${n}:`) }).click();
    if (enter) await page.getByRole("button", { name: enter }).click();
  };
  await jump(16, /Vào Nghe Phần 2/);
  await expect(page.getByText("Câu 16–20.")).toBeVisible();
  await page.getByRole("combobox").first().selectOption({ label: "B. It has been rebuilt recently." });
  await wide("câu chọn trong danh sách");

  await jump(41, /Vào Đọc Bài 1/);
  await page.getByRole("radio", { name: "True" }).first().check();
  await expect(page.getByRole("button", { name: /Phiếu trả lời \(4\/91\)/ })).toBeVisible();

  // Nộp giữa chừng từ câu cuối rồi xem lại.
  await jump(91, /Vào Nói Phần 3/);
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await page.getByRole("button", { name: "Nộp và xem kết quả" }).click();
  await expect(page.getByText("Đúng 3 trên 80 câu")).toBeVisible();
  await page.locator("summary", { hasText: /^Xem 9 câu/ }).first().click();
  await expect(page.getByText(/Đáp án:.*Orchard/)).toBeVisible();
  await expect(page.getByText(/Orchid/).first()).toBeVisible();
});
