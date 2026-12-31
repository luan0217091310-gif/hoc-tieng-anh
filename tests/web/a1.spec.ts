import { expect, test } from "@playwright/test";
import { lessons } from "../../content/index.ts";
import { answer, answered, fakeMic, measure, overflow, signUp } from "./chung.ts";

test("người mới bắt đầu: khỏi đo, vào thẳng bài A1 đầu tiên và học xong bài đó", async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(fakeMic);
  await signUp(page, /giao tiếp/i);
  await page.getByRole("button", { name: "Tôi mới bắt đầu, học từ A1" }).click();
  await page.waitForURL("**/hom-nay");
  const board = page.locator("#bang-hom-nay");
  await expect(board).toContainText("Bài A1 đi từ câu ngắn nhất");
  const first = lessons.find((l) => l.level === "A1" && l.id === "noi-a1-1")!;
  await expect(board).toContainText(first.title);
  await expect(page.getByText(/^(Nghe|Đọc|Viết|Từ và ngữ pháp|Nói) (A2|B1|B2|C1), chừng/)).toHaveCount(0);
  expect(await overflow(page)).toBe(0);

  await board.getByRole("button", { name: "Học tiếp" }).click();
  await page.getByRole("button", { name: "Làm câu đầu tiên" }).click();
  for (const item of first.items) {
    await answer(page, item);
    await Promise.all([answered(page), page.getByRole("button", { name: "Kiểm tra" }).click()]);
    await page.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Đúng cả 5 câu ngay lần đầu");
});

test("bài đo: không biết câu nào thì dừng ở mức mới bắt đầu, không bắt làm hết", async ({ page }) => {
  test.setTimeout(120_000);
  await signUp(page, /giao tiếp/i);
  await measure(page, "tu", "Từ và ngữ pháp", false);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Mới bắt đầu");
  expect(await overflow(page)).toBe(0);
});
