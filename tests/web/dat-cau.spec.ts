import { createClient } from "@libsql/client";
import { expect, test, type Page } from "@playwright/test";
import { overflow, signUp } from "./chung.ts";

const db = createClient({ url: "file:./tests/web/.thu.db" });
const save = (page: Page, word: string, sentence: string) => page.request.post("/api/tu", { data: { word, sentence } });
const know = (page: Page, word: string) => page.request.post("/api/tu/on", { data: { word, remembered: true } });

test("từ nhớ hai lần liền thì mời đặt câu; dò lỗi, thoát ra vào lại còn nháp, lưu xong câu hiện ở mặt sau thẻ", async ({ page }) => {
  const username = await signUp(page);
  for (const [w, s] of [["receipt", "Please keep your receipt."], ["borrow", "Can I borrow your pen?"]]) expect((await save(page, w, s)).ok()).toBe(true);
  await know(page, "receipt"); await know(page, "borrow"); await know(page, "borrow");
  await db.execute("PRAGMA busy_timeout = 5000");
  await db.execute({ sql: "UPDATE words SET due_on = '2026-01-01' WHERE word = 'receipt' AND user_id = (SELECT id FROM users WHERE username = ?)", args: [username] });

  // Ôn thẻ: từ vừa nhớ lần thứ hai được mời đặt câu ngay cuối lượt.
  await page.goto("/on-tu");
  await page.getByRole("button", { name: "Nghĩ xong rồi, xem từ" }).click();
  await page.getByRole("button", { name: "Nhớ rồi" }).click();
  await page.getByRole("link", { name: "Đặt một câu với “receipt”" }).click();
  await page.waitForURL("**/dat-cau?tu=receipt");

  const box = page.getByRole("textbox", { name: /Viết một câu có/ });
  await expect(page.getByText("Từ 1/2")).toBeVisible();
  await box.fill("She don't have the receipt.");
  await page.getByRole("button", { name: "Dò lỗi" }).click();
  await expect(page.getByRole("heading", { name: "Tự sửa trước đã" })).toBeVisible();
  await expect(page.getByText("Máy dò theo quy tắc, không phải AI")).toBeVisible();
  await expect(page.getByText("She doesn't")).toHaveCount(0);
  expect(await overflow(page)).toBe(0);

  await page.goto("/hom-nay");
  await page.goto("/dat-cau");
  await expect(box).toHaveValue("She don't have the receipt.");
  await expect(page.getByText("receipt", { exact: true }).first()).toBeVisible();

  await box.fill("She doesn't have the receipt.");
  await page.getByRole("button", { name: "Dò lỗi" }).click();
  await page.getByRole("button", { name: "Lưu câu" }).click();
  await expect(page.getByText("Đã lưu câu của bạn")).toBeVisible();
  await page.getByRole("button", { name: "Từ tiếp theo" }).click();
  await expect(box).toHaveValue("");
  await page.getByRole("button", { name: "Để sau" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Bạn vừa viết 1 câu của mình" })).toBeVisible();

  await page.getByRole("link", { name: "Xem mọi câu đã viết" }).click();
  await expect(page.getByText("She doesn't have the receipt.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Đặt câu với 1 từ" })).toBeVisible();
  expect(await overflow(page)).toBe(0);
  await page.getByRole("link", { name: "Sửa câu có từ receipt" }).click();
  await expect(box).toHaveValue("She doesn't have the receipt.");
});

test("đường tới mục tiêu: chưa đo thì nói chưa đo, chặng nào cũng ghi làm được gì", async ({ page }) => {
  await signUp(page);
  await page.goto("/ban-do");
  await expect(page.getByText("Bạn đang ở chặng này")).toBeVisible();
  await expect(page.getByText("Chưa đo phần nào, nên tạm đặt bạn ở đầu đường.")).toBeVisible();
  await expect(page.getByText(/^Mục tiêu của bạn: TOEIC/)).toBeVisible();
  await page.getByText("Làm được gì", { exact: true }).first().click();
  await expect(page.getByText("Hỏi đường, gọi món", { exact: false })).toBeVisible();
  await expect(page.getByRole("button", { name: /^Đo phần/ })).toBeVisible();
  expect(await overflow(page)).toBe(0);
});
