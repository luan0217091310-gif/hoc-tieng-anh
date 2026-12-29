import { expect, test } from "@playwright/test";
import { lessons } from "../../content/index.ts";
import { TOPICS } from "../../content/types.ts";
import { signUp } from "./chung.ts";

test("Tự chọn hiện đủ kỹ năng, giữ bộ lọc khi lùi và cho bỏ lọc khi trống", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-chon");
  const grammar = page.getByRole("link", { name: "Từ và ngữ pháp" });
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(grammar).toBeInViewport({ ratio: 1 });
  }
  await grammar.click();
  await page.waitForURL(/kynang=tu/);
  await page.getByRole("link", { name: "A2", exact: true }).click();
  await page.waitForURL(/muc=A2/);
  const filtered = page.url();
  await page.getByRole("button", { name: /^Học:/ }).first().click();
  await page.waitForURL("**/hoc/*");
  await page.goBack();
  await expect(page).toHaveURL(filtered);
  await expect(grammar).toHaveAttribute("aria-current", "true");
  await expect(page.getByRole("link", { name: "A2", exact: true })).toHaveAttribute("aria-current", "true");
  const empty = TOPICS.find((t) => !lessons.some((l) => !l.set && !l.part && l.skill === "viet" && l.level === "A2" && l.topic === t));
  expect(empty).toBeDefined();
  await page.goto(`/tu-chon?kynang=viet&muc=A2&chude=${empty}`);
  await expect(page.getByText(/Chưa có bài nào/)).toBeVisible();
  await page.getByRole("link", { name: /bỏ.*lọc/i }).click();
  await expect(page).toHaveURL(/\/tu-chon$/);
  await expect(page.getByRole("button", { name: /^Học:/ }).first()).toBeVisible();
});

test("TOEIC có lối vào luyện từng phần ngay màn đầu", async ({ page }) => {
  await signUp(page);
  await page.goto("/toeic");
  const link = page.getByRole("link", { name: "Luyện từng phần" });
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(link).toBeInViewport({ ratio: 1 });
  }
  await link.click();
  await expect(page.getByRole("heading", { name: "Luyện từng phần" })).toBeInViewport();
});

test("Học tiếp vẫn nằm trên một dòng ở khổ máy tính bảng", async ({ page }) => {
  await signUp(page);
  await page.goto("/hom-nay");
  const button = page.getByRole("button", { name: "Học tiếp", exact: true });
  for (const width of [768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(button).toBeInViewport();
    await page.evaluate(() => document.fonts.ready);
    const lines = await button.evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return new Set([...range.getClientRects()].map((r) => r.top)).size;
    });
    expect(lines).toBe(1);
  }
});
