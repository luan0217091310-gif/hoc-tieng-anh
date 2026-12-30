import { expect, test } from "@playwright/test";

test("trang đầu: cuộn vào lớp, mở sách bằng bàn phím, sang tạo tài khoản", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Học tiếng Anh theo nhịp của bạn");
  await expect(page.locator("[data-cuon]")).toBeVisible();
  const card = page.getByRole("heading", { name: "Lộ trình cá nhân hóa" });
  await expect(card).toBeHidden();
  await page.evaluate(() => { const t = document.querySelector<HTMLElement>("[data-cuon]")!; scrollTo({ top: (t.offsetHeight - innerHeight) * 0.48, behavior: "instant" }); });
  await expect(card).toBeVisible();

  const book = page.getByRole("button", { name: /Luyện thi TOEIC/ });
  await book.focus();
  await page.keyboard.press("Enter");
  const open = page.getByRole("dialog", { name: "Luyện thi TOEIC" });
  await expect(open.getByText("Đề đầy đủ", { exact: true })).toBeVisible();
  await expect(open.getByText("750+ là mục tiêu bạn tự đặt.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(open).toBeHidden();
  await expect(book).toBeFocused();
  await page.keyboard.press("Enter");
  await open.getByRole("link", { name: "Bắt đầu học ngay" }).click();
  await page.waitForURL("**/dang-ky");
});

test("trang đầu: nền tối được nhớ khi mở lại", async ({ page }) => {
  await page.goto("/");
  const night = page.getByRole("button", { name: "Nền tối" });
  await expect(night).toHaveAttribute("aria-pressed", "false");
  await night.click();
  await expect(page.locator("html")).toHaveAttribute("data-nen", "toi");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-nen", "toi");
  await expect(night).toHaveAttribute("aria-pressed", "true");
});

test.describe("máy đặt giảm chuyển động", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  test("trang đầu không tải cảnh 3D, ba thẻ vẫn đủ, không tràn ngang", async ({ page }) => {
    const models: string[] = [];
    page.on("request", (r) => { if (r.url().endsWith(".bin")) models.push(r.url()); });
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      for (const name of ["Lộ trình cá nhân hóa", "Câu sai tự động quay lại", "Học linh hoạt 15 phút/ngày", "Tủ sách khóa học"]) await expect(page.getByRole("heading", { name })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `khổ ${width}`).toBeLessThanOrEqual(0);
    }
    expect(models).toEqual([]);
  });
});
