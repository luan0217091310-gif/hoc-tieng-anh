import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("thẻ cụm: mở từ Luyện tập, lật thẻ, lưu vào lịch ôn /on-tu và thấy ngay thẻ trong /on-tu", async ({ page }) => {
  await signUp(page);
  await page.goto("/luyen-tap");
  await page.getByRole("link", { name: /Thẻ cụm và họ từ/ }).click();
  await expect(page).toHaveURL(/\/cum-tu/);
  await expect(page.getByRole("heading", { name: "Thẻ cụm và họ từ" })).toBeVisible();

  // Lật thẻ đầu tiên và lưu vào lịch ôn
  const frontPhrase = (await page.locator("section[aria-label='Thẻ cụm đang học'] p[lang='en']").first().innerText()).trim();
  await page.getByRole("button", { name: "Lật thẻ" }).click();
  await page.getByRole("button", { name: "Lưu cụm này để ôn" }).click();
  await expect(page.getByRole("status")).toContainText(frontPhrase);

  // Mở /on-tu xác nhận cụm vừa lưu đã vào đúng lịch ôn thẻ lật
  await page.goto("/on-tu");
  await expect(page.getByRole("button", { name: /Lật thẻ/ })).toBeVisible();
  await page.getByRole("button", { name: /Lật thẻ/ }).click();
  await expect(page.locator("main")).toContainText(frontPhrase);
});

test("trò make/do/take/have/get & điền dạng từ TOEIC: không lộ đáp án trước khi trả lời, rời trang quay lại đúng câu đang dở", async ({ page }) => {
  await signUp(page);

  // 1. Tab chọn make/do/take/have/get: kiểm HTML không chứa lời mẹo/đáp án
  await page.goto("/cum-tu?tab=dong-tu");
  const verbHtml = await page.content();
  expect(verbHtml).not.toContain("“make a decision”");
  expect(verbHtml).not.toContain("Không nói “do a mistake”");
  await expect(page.getByRole("heading", { name: /Câu 1 \/ 10/ })).toBeVisible();

  // Chọn 1 động từ -> máy chủ chấm -> hiện kết quả -> sang câu 2
  await page.getByRole("group", { name: "Chọn động từ đi kèm" }).getByRole("button").first().click();
  await expect(page.getByRole("button", { name: "Câu tiếp theo" })).toBeVisible();
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(page.getByRole("heading", { name: /Câu 2 \/ 10/ })).toBeVisible();
  const sentence2 = (await page.locator("section p span[lang='en']").first().innerText()).trim();

  // Rời trang rồi quay lại: phải vẫn ở đúng Câu 2 / 10 và đúng câu đó
  await page.goto("/hom-nay");
  await page.goto("/cum-tu?tab=dong-tu");
  await expect(page.getByRole("heading", { name: /Câu 2 \/ 10/ })).toBeVisible();
  await expect(page.locator("section p span[lang='en']").first()).toContainText(sentence2.slice(0, 15));

  // 2. Tab 80 họ từ: tìm kiếm và lưu cả 4 dạng
  await page.goto("/cum-tu?tab=ho-tu");
  await page.getByPlaceholder(/Tìm từ/).fill("success");
  await expect(page.getByRole("heading", { name: /Họ từ success/ })).toBeVisible();
  await expect(page.locator("main")).toContainText("successfully");

  // 3. Tab điền dạng từ TOEIC Part 5: kiểm HTML không lộ giải thích trước khi trả lời
  await page.goto("/cum-tu?tab=dang-tu");
  const formHtml = await page.content();
  expect(formHtml).not.toContain("Sau mạo từ và tính từ “a huge”");
  expect(formHtml).not.toContain("Sau “need to” cần động từ nguyên thể");
  await expect(page.getByRole("heading", { name: /Câu 1 \/ 10 · Điền dạng từ/ })).toBeVisible();

  await page.getByRole("group", { name: "Chọn dạng từ đúng" }).getByRole("button").first().click();
  await expect(page.getByRole("button", { name: "Câu tiếp theo" })).toBeVisible();

  // Không tràn ngang trên khung hiện tại
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
