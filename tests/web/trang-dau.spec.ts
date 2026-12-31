import { expect, test } from "@playwright/test";
import { overflow } from "./chung.ts";

test("trang đầu: cuộn vào lớp, mở sách bằng bàn phím, sang tạo tài khoản", async ({ page }) => {
  // Máy không có card đồ họa vẽ khung đầu mất nhiều giây.
  test.setTimeout(120_000);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Học tiếng Anh theo nhịp của bạn");
  await expect(page.locator("[data-cuon]")).toBeVisible();
  const card = page.getByRole("heading", { name: "Lộ trình cá nhân hóa" });
  await expect(card).toBeHidden();
  await page.evaluate(() => { const t = document.querySelector<HTMLElement>("[data-cuon]")!; scrollTo({ top: (t.offsetHeight - innerHeight) * 0.48, behavior: "instant" }); });
  await expect(card).toBeVisible({ timeout: 40_000 });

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

test("trang đầu: mở sách thì cảnh 3D phía sau nghỉ, đóng sách thì chạy tiếp", async ({ page }) => {
  // Máy không có card đồ họa vẽ khung đầu mất nhiều giây, nên chờ lâu hơn mọi bài khác.
  test.setTimeout(150_000);
  const slow = { timeout: 40_000 };
  await page.addInitScript(() => {
    const w = window as unknown as { luotVe: number }, gl = WebGL2RenderingContext.prototype, real = gl.drawElements;
    w.luotVe = 0;
    gl.drawElements = function (...a) { w.luotVe++; return real.apply(this, a); };
  });
  const drawn = (ms: number) => page.evaluate(async (wait) => {
    const w = window as unknown as { luotVe: number }, before = w.luotVe;
    await new Promise((r) => setTimeout(r, wait));
    return w.luotVe - before;
  }, ms);
  await page.goto("/");
  await expect(page.locator("[data-canh]")).toBeVisible(slow);
  await expect.poll(() => drawn(300), slow).toBeGreaterThan(0);
  // Mở hộp bằng mã để cảnh vẫn nằm trong khung nhìn, đúng lúc nó tốn sức nhất.
  await page.evaluate(() => document.querySelector("dialog")!.showModal());
  await expect.poll(() => drawn(300), slow).toBe(0);
  await page.evaluate(() => document.querySelector("dialog")!.close());
  await expect.poll(() => drawn(300), slow).toBeGreaterThan(0);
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
      expect(await overflow(page), `khổ ${width}`).toBeLessThanOrEqual(0);
    }
    expect(models).toEqual([]);
  });
});
