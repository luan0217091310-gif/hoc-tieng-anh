import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { lessons } from "../../content/index.ts";
import { openLesson, signUp } from "./chung.ts";

const learnWords = async (page: Page) => {
  await page.goto("/tu-vung/du-lich-a2");
  await page.getByRole("button", { name: "Đã biết rồi, đưa cả bộ vào lịch ôn" }).click();
  await expect(page.getByText("Bạn đã học 10 từ.")).toBeVisible();
};

test("tủ đồ: mặc gì ở Tài khoản thì trang Hôm nay mặc đúng món đó, tải lại vẫn còn", async ({ page }) => {
  await signUp(page);
  await page.goto("/tai-khoan");
  const hats = page.getByRole("group", { name: "Mũ" });
  await hats.getByRole("button", { name: "Nón lá" }).click();
  await expect(hats.getByRole("button", { name: "Nón lá" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("header img[src='/tranh/d-non-la.webp']")).toHaveCount(1);
  await page.reload();
  await expect(hats.getByRole("button", { name: "Nón lá" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/hom-nay");
  await expect(page.locator("main img[src='/tranh/d-non-la.webp']")).toHaveCount(1);
});

test("vườn từ, kệ sách và giấy khen lấy đúng việc đã làm", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-vung/vuon");
  await expect(page.getByRole("heading", { name: "Vườn đang chờ hạt đầu tiên" })).toBeVisible();
  await page.goto("/ke-sach");
  await expect(page.getByRole("heading", { name: "Kệ còn trống" })).toBeVisible();
  await page.goto("/giay-khen");
  await expect(page.getByRole("heading", { name: "Chưa có gì để ghi" })).toBeVisible();

  await learnWords(page);
  await page.goto("/tu-vung/vuon");
  await expect(page.getByRole("link", { name: /Cây non\. Học 10\/10, thuộc 0/ })).toBeVisible();

  await page.goto("/truyen/rua");
  await page.getByRole("button", { name: /^Lưu/ }).click();
  await expect(page.getByRole("button", { name: /^Bỏ lưu/ })).toBeVisible(); // lưu xong rồi mới đi, máy chậm thì lệnh lưu còn đang chạy
  await page.goto("/ke-sach");
  await expect(page.getByRole("heading", { name: "Truyện đã lưu" })).toBeVisible();
  await expect(page.getByRole("link", { name: /A Nap Before the Finish/ })).toHaveAttribute("href", "/truyen/rua");

  await page.goto("/giay-khen");
  const paper = page.getByRole("img", { name: /^Giấy khen Nguyễn Hoàng Bảo Trân, đã làm quen 10 từ tiếng Anh/ });
  await expect(paper).toBeVisible();
  await page.getByLabel("Tên trên giấy khen").fill("Trân");
  await expect(page.getByRole("img", { name: /^Giấy khen Trân,/ })).toBeVisible();
  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Tải ảnh về" }).click()]);
  expect(file.suggestedFilename()).toBe("giay-khen-capyup.png");
  expect(readFileSync(await file.path()).length).toBeGreaterThan(60_000);
});

test("tìm nhanh bằng Ctrl K, đi bằng phím mũi tên và Enter", async ({ page }) => {
  await signUp(page);
  await page.goto("/hom-nay");
  const box = page.getByRole("dialog", { name: "Tìm trong trang" });
  // Máy chậm thì trang chưa kịp nghe phím ở lần bấm đầu.
  await expect(async () => { if (!(await box.isVisible())) await page.keyboard.press("Control+k"); await expect(box).toBeVisible({ timeout: 2000 }); }).toPass({ timeout: 20_000 });
  await box.getByRole("combobox").fill("vuon tu");
  await expect(box.getByRole("option").first()).toContainText("Vườn từ vựng");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/tu-vung/vuon");
  await expect(box).toBeHidden();
});

test("kéo thả một cụm vào giữa câu", async ({ page }, info) => {
  test.skip(info.project.name !== "may-tinh", "kéo bằng chuột");
  await signUp(page);
  const lesson = lessons.find((l) => l.items.some((i) => i.kind === "order") && l.items[0].kind === "order") ?? lessons.find((l) => l.items.some((i) => i.kind === "order"))!;
  await openLesson(page, lesson.id);
  while (!(await page.getByRole("group", { name: "Các cụm còn lại" }).count())) { await page.getByRole("button", { name: "Chưa biết" }).click(); await page.getByRole("button", { name: "Câu tiếp theo" }).click(); }
  const rest = page.getByRole("group", { name: "Các cụm còn lại" }).getByRole("button"), line = page.getByRole("group", { name: "Câu đang xếp" }), placed = line.getByRole("button");
  await rest.first().click(); await rest.first().click();
  const [a, b] = await placed.allInnerTexts(), third = (await rest.first().innerText()).trim();
  const from = (await rest.first().boundingBox())!, second = (await placed.nth(1).boundingBox())!;
  await page.mouse.move(from.x + 12, from.y + 12); await page.mouse.down();
  await page.mouse.move(second.x + 30, second.y + 20, { steps: 8 }); await page.mouse.move(second.x + 4, second.y + 20, { steps: 3 });
  await page.mouse.up();
  await expect(placed).toHaveCount(3);
  expect((await placed.allInnerTexts()).map((t) => t.split(",")[0].trim())).toEqual([a, third, b].map((t) => t.split(",")[0].trim()));
});

test("chế độ tập trung, bảng phím tắt và tiếng nền", async ({ page }, info) => {
  test.skip(info.project.name !== "may-tinh", "ba nút này chỉ có ở màn rộng");
  await signUp(page);
  await openLesson(page, "nghe-a2-1");
  await page.keyboard.press("?");
  const sheet = page.getByRole("dialog", { name: "Phím tắt" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: "Đóng" }).click();
  const focus = page.getByRole("button", { name: "Chế độ tập trung" });
  await focus.click();
  await expect(focus).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Phím tắt" })).toBeHidden();
  await focus.click();
  await expect(page.getByRole("button", { name: "Phím tắt" })).toBeVisible();
});

test("mang thẻ theo: mất mạng vẫn ôn được, có mạng lại thì lịch ôn tự cập nhật", async ({ page, context }) => {
  test.setTimeout(120_000);
  await signUp(page);
  await learnWords(page);
  await page.goto("/on-lai");
  await page.getByRole("button", { name: "Mang thẻ theo" }).click();
  await expect(page.getByText("Đã tải xong 10 thẻ.")).toBeVisible({ timeout: 30_000 });
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => new Promise<void>((done) => { if (navigator.serviceWorker.controller) done(); else navigator.serviceWorker.addEventListener("controllerchange", () => done()); })));

  await context.setOffline(true);
  await page.goto("/tien-bo");
  await expect(page).toHaveURL(/\/ngoai-tuyen\?ve=%2Ftien-bo/);
  await expect(page.getByText("Đang mất mạng")).toBeVisible();
  await expect(page.getByRole("link", { name: "Thử kết nối lại" })).toHaveAttribute("href", "/tien-bo");
  await page.getByRole("button", { name: "Ôn 10 từ" }).click();
  await expect(page.getByText("Từ 1/10")).toBeVisible();
  for (const name of ["Nhớ rồi", "Chưa nhớ"]) {
    // Hình của thẻ, nếu có, phải lấy được từ kho trên máy.
    await expect.poll(() => page.locator("main img[src^='/tu/']").evaluateAll((all) => all.every((i) => (i as HTMLImageElement).naturalWidth > 0))).toBe(true);
    await page.getByRole("button", { name: "Nghĩ xong rồi, xem từ" }).click();
    await page.getByRole("button", { name }).click();
  }
  await page.getByRole("link", { name: /^Dừng/ }).click();
  await expect(page.getByText("2 từ đã ôn đang chờ có mạng để ghi vào lịch.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Vẫn ôn được 8 từ" })).toBeVisible();

  const sent = page.waitForResponse((r) => r.url().endsWith("/api/tu/mang-theo") && r.request().method() === "POST");
  await context.setOffline(false);
  expect(await (await sent).json()).toEqual({ saved: 2 });
  await page.getByRole("link", { name: "Quay lại trang" }).click();
  await page.waitForURL("**/tien-bo");
  await page.goto("/on-lai");
  await expect(page.getByText("8 từ đã đến lúc gặp lại.")).toBeVisible();
});
