import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("nền tối các trang học: bật trên thanh điều hướng, nhớ khi tải lại và giữ trên mọi màn học", async ({ page }) => {
  await signUp(page);
  await page.goto("/hom-nay");

  // Mặc định theo máy (light trong môi trường thử).
  await expect(page.locator("html")).toHaveAttribute("data-nen", "sang");
  const toggle = page.getByRole("button", { name: "Nền tối" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  // Bật nền tối từ thanh điều hướng và kiểm tra màu thật + nhớ qua lần tải lại.
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-nen", "toi");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-nen", "toi");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  // Đi qua các màn học chính: giữ nguyên nền tối, màu nền tối đúng thiết kế, không tràn ngang ở 360 và 390.
  for (const route of ["/hom-nay", "/tien-bo", "/toeic", "/tu-chon", "/on-lai", "/tai-khoan"]) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-nen", "toi");
    const metrics = await page.evaluate(() => {
      const bg = getComputedStyle(document.documentElement).backgroundColor;
      const color = getComputedStyle(document.body).color;
      return { bg, color, overflow: document.documentElement.scrollWidth - window.innerWidth };
    });
    expect(metrics.bg, route).toBe("rgb(35, 39, 74)");
    expect(metrics.color, route).toBe("rgb(253, 240, 216)");
    expect(metrics.overflow, route).toBeLessThanOrEqual(0);
  }

  // Kiểm tra mục Chọn nền hiển thị ở Tài khoản: chuyển sang Sáng rồi về Theo máy.
  await page.goto("/tai-khoan");
  await page.getByRole("button", { name: "Nền sáng", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-nen", "sang");
  await page.getByRole("button", { name: "Nền tối", exact: true }).last().click();
  await expect(page.locator("html")).toHaveAttribute("data-nen", "toi");
  await page.getByRole("button", { name: "Theo máy", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-nen", "sang");
  expect(await page.evaluate(() => localStorage.getItem("nen"))).toBeNull();
});

test.describe("máy đặt sẵn nền tối", () => {
  test.use({ colorScheme: "dark" });

  test("hình từ vựng có nền sáng phía sau để thấy nét đen", async ({ page }) => {
    await signUp(page);
    for (const route of ["/tu-vung", "/tu-vung/gia-dinh"]) {
      await page.goto(route);
      const pic = page.locator("main img[src^='/tu/']").first();
      await expect(pic, route).toBeVisible();
      await expect(pic, route).toHaveCSS("background-color", "rgb(239, 230, 214)");
    }
  });

  test("mặc định mở nền tối theo máy và đủ tương phản chữ >= 4,5:1, viền ô nhập >= 3:1", async ({ page }) => {
    await signUp(page);
    await page.goto("/hom-nay");
    await expect(page.locator("html")).toHaveAttribute("data-nen", "toi");
    await expect(page.getByRole("button", { name: "Nền tối" })).toHaveAttribute("aria-pressed", "true");

    // Kiểm tra tương phản thật bằng công thức WCAG trên trình duyệt cho Hôm nay và Tự chọn.
    const ratios = await page.evaluate(() => {
      const parse = (rgb: string) => (rgb.match(/\d+/g) ?? ["0", "0", "0"]).slice(0, 3).map(Number);
      const lum = ([r, g, b]: number[]) => {
        const [rl, gl, bl] = [r, g, b].map((v) => {
          const c = v / 255;
          return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
      };
      const cr = (a: string, b: string) => {
        const [l1, l2] = [lum(parse(a)), lum(parse(b))].sort((x, y) => y - x);
        return (l1 + 0.05) / (l2 + 0.05);
      };
      const pageBg = getComputedStyle(document.documentElement).backgroundColor;
      const bodyText = getComputedStyle(document.body).color;
      const link = document.querySelector("main a.noi")!;
      const linkText = getComputedStyle(link).color;
      const muted = document.querySelector("main .text-chu-phu")!;
      const mutedText = getComputedStyle(muted).color;
      const btn = document.querySelector("main .nut-vien")!;
      const btnBg = getComputedStyle(btn).backgroundColor;
      return {
        body: cr(bodyText, pageBg),
        link: cr(linkText, pageBg),
        muted: cr(mutedText, pageBg),
        button: cr(getComputedStyle(btn).color, btnBg),
      };
    });
    expect(ratios.body).toBeGreaterThanOrEqual(4.5);
    expect(ratios.link).toBeGreaterThanOrEqual(4.5);
    expect(ratios.muted).toBeGreaterThanOrEqual(4.5);
    expect(ratios.button).toBeGreaterThanOrEqual(4.5);

    await page.goto("/tu-dien");
    const [edge, inside] = await page.getByLabel("Từ tiếng Anh").evaluate((el) => {
      const lum = (rgb: string) => {
        const [r, g, b] = (rgb.match(/\d+/g) ?? []).slice(0, 3).map((v) => { const c = Number(v) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      return [lum(getComputedStyle(el).borderTopColor), lum(getComputedStyle(el).backgroundColor)].sort((a, b) => b - a);
    });
    expect((edge + 0.05) / (inside + 0.05)).toBeGreaterThanOrEqual(3);
  });
});
