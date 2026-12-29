import { expect, test, type Page } from "@playwright/test";
import { answered, openLesson, signIn, signUp } from "./chung.ts";

async function openWriting(page: Page) {
  await openLesson(page, "viet-a2-4");
  for (let i = 0; i < 2; i++) {
    await page.getByRole("button", { name: "Chưa biết" }).click();
    await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  }
}

const full = "I have a sister. She likes music.";

for (const exit of ["Dừng", "Quay lại"]) {
  test(`${exit} sau 200 ms vẫn giữ cả câu mới gõ`, async ({ page }) => {
    await signUp(page);
    await openWriting(page);
    const url = page.url();
    const input = page.getByLabel(/Bài của bạn/);
    await input.fill("I have a sister.");
    await expect(page.getByText(/Đã lưu nháp/)).toBeVisible();
    await input.fill(full);
    await page.waitForTimeout(200);
    if (exit === "Dừng") await page.getByRole("link", { name: /^Dừng/ }).click();
    else await page.goBack();
    await page.waitForURL(exit === "Dừng" ? "**/hom-nay" : "**/tu-chon**");
    await page.goto(url);
    await expect(input).toHaveValue(full);
  });
}

test("Dừng khi mất mạng báo lỗi, giữ bài và thử lại được", async ({ page, context }) => {
  await signUp(page);
  await openWriting(page);
  const input = page.getByLabel(/Bài của bạn/);
  const stop = page.getByRole("link", { name: /^Dừng/ });
  await input.fill(full);
  await context.setOffline(true);
  await stop.click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(/chưa lưu/i);
  await expect(input).toHaveValue(full);
  await context.setOffline(false);
  await stop.click();
  await page.waitForURL("**/hom-nay");
});

test("Dừng vẫn ra được khi câu này đã làm ở cửa sổ khác", async ({ page, context }) => {
  await signUp(page);
  await openWriting(page);
  const other = await context.newPage();
  await other.goto(page.url());
  await Promise.all([answered(other), other.getByRole("button", { name: "Bỏ qua câu này" }).click()]);
  await page.getByLabel(/Bài của bạn/).fill(full);
  await page.getByRole("link", { name: /^Dừng/ }).click();
  await page.waitForURL("**/hom-nay");
});

test("Hết phiên thì Dừng đưa tới đăng nhập, vào lại còn nguyên chữ", async ({ page, context }) => {
  const username = await signUp(page);
  await openWriting(page);
  const url = page.url();
  const input = page.getByLabel(/Bài của bạn/);
  await input.fill(full);
  await context.clearCookies();
  await page.getByRole("link", { name: /^Dừng/ }).click();
  await page.waitForURL("**/dang-nhap");
  await signIn(page, username);
  await page.waitForURL("**/hom-nay");
  await page.goto(url);
  await expect(input).toHaveValue(full);
});

test("Tra từ chặn chọn và nộp bằng phím đến khi đóng bảng", async ({ page }) => {
  await signUp(page);
  await openLesson(page, "doc-a2-1");
  await page.getByRole("button", { name: "Tra từ" }).click();
  await page.getByLabel("Từ tiếng Anh").fill("children");
  await page.keyboard.press("Enter");
  const panel = page.getByRole("dialog");
  await expect(panel.getByText("child", { exact: true })).toBeVisible();
  for (const key of ["1", "2", "3", "4"]) {
    await page.keyboard.press(key);
    await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
  }
  await page.getByRole("radio").first().check();
  await page.keyboard.press("Enter");
  await expect(panel).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await page.keyboard.press("2");
  await expect(page.getByRole("radio").nth(1)).toBeChecked();
  await Promise.all([answered(page), page.keyboard.press("Enter")]);
});
