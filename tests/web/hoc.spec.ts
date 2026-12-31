import { expect, test } from "@playwright/test";
import { lessons } from "../../content/index.ts";
import { answer, fakeMic, measure, openLesson, otherDevice, signIn, signUp } from "./chung.ts";

test("học dở trên máy này, mở máy khác thì tiếp đúng câu đó", async ({ page, browser, baseURL }) => {
  const username = await signUp(page);
  const lesson = await openLesson(page, "tu-b1-1");
  await answer(page, lesson.items[0]);
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText("Đúng", { exact: true })).toBeVisible();
  await page.close();

  const phone = await otherDevice(browser, baseURL!);
  await signIn(phone, username);
  await expect(phone.getByText(/dở ở câu 2 trên 5/)).toBeVisible();
  await phone.getByRole("link", { name: "Học tiếp", exact: true }).click();
  await expect(phone.getByText("Câu 2/5")).toBeVisible();
  const second = lesson.items[1];
  if (second.kind === "choice") await expect(phone.getByRole("radio", { name: second.options[0], exact: true })).toBeVisible();
});

test("đọc giỏi mà nói yếu thì hai kỹ năng nhận bài khác mức", async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(fakeMic);
  await signUp(page, /Giao tiếp hằng ngày/);
  await measure(page, "doc", "Đọc", true);
  await measure(page, "noi", "Nói", false);
  for (const name of ["Từ và ngữ pháp", "Nghe", "Viết"]) {
    await page.goto("/xep-trinh-do");
    await page.getByRole("button", { name: `Để sau phần ${name}` }).click();
    await expect(page.getByRole("button", { name: `Để sau phần ${name}` })).toBeHidden();
  }
  await page.goto("/tu-chon?kynang=doc");
  await expect(page.getByText(/^C1, /).first()).toBeVisible();
  await page.goto("/tu-chon?kynang=noi");
  await expect(page.getByText(/^A2, /).first()).toBeVisible();
  await page.goto("/hom-nay");
  await expect(page.getByRole("button", { name: "Học tiếp", exact: true })).toBeVisible();
  await expect(page.getByText(/^Nói: /)).toBeVisible();
});

test("làm trọn một bài từng kỹ năng, bài nghe có tiếng thật", async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(fakeMic);
  await signUp(page);
  for (const id of ["nghe-a2-1", "viet-a2-1", "noi-a2-1", "doc-a2-1"]) {
    const lesson = await openLesson(page, id);
    if (id.startsWith("nghe")) {
      const line = lesson.audio![0][1];
      await expect.poll(() => page.locator("audio").evaluate((a: HTMLAudioElement) => a.duration)).toBeGreaterThan(3);
      await page.getByRole("button", { name: "0,75×" }).click();
      await page.getByRole("button", { name: "Nghe đoạn này" }).click();
      await expect.poll(() => page.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0.2);
      expect(await page.locator("audio").evaluate((a: HTMLAudioElement) => a.playbackRate)).toBe(0.75);
      expect(await page.content()).not.toContain(line);
    }
    for (const [i, item] of lesson.items.entries()) {
      await expect(page.getByText(`Câu ${i + 1}/${lesson.items.length}`)).toBeVisible();
      await answer(page, item);
      await page.getByRole("button", { name: "Kiểm tra" }).click();
      await expect(page.getByText("Đúng", { exact: true })).toBeVisible();
      await page.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
    }
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Đúng cả ${lesson.items.length} câu ngay lần đầu`);
  }
  await page.goto("/tien-bo");
  await expect(page.getByText("Đã học 4 bài")).toBeVisible();
});

test("câu sai: giải thích, hỏi lại cuối bài, rồi vào mục Ôn lại", async ({ page }) => {
  await signUp(page);
  const lesson = await openLesson(page, "tu-a2-1");
  await page.getByRole("button", { name: "Chưa biết" }).click();
  await expect(page.getByText("Đáp án đây, câu này sẽ gặp lại")).toBeVisible();
  await expect(page.getByText(lesson.items[0].explain)).toBeVisible();
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  for (const item of lesson.items.slice(1)) {
    await answer(page, item);
    await page.getByRole("button", { name: "Kiểm tra" }).click();
    await page.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
  }
  await expect(page.getByText("Làm lại 1/1")).toBeVisible();
  await answer(page, lesson.items[0]);
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await page.getByRole("button", { name: "Xem kết quả" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Đúng 4 trên 5 câu ngay lần đầu");
  await page.goto("/on-lai");
  await expect(page.getByText(/Lượt gần nhất là/)).toBeVisible();
});

test("mất mạng giữa chừng không mất câu trả lời", async ({ page, context }) => {
  await signUp(page);
  const lesson = await openLesson(page, "viet-a2-1");
  const i = lesson.items.findIndex((x) => x.kind === "write");
  for (let n = 0; n < i; n++) {
    await page.getByRole("button", { name: "Chưa biết" }).click();
    await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  }
  await answer(page, lesson.items[i]);
  await context.setOffline(true);
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText(/Chưa gửi được vì mất mạng/)).toBeVisible();
  await expect(page.getByLabel("Câu của bạn")).not.toHaveValue("");
  await context.setOffline(false);
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText("Đúng", { exact: true })).toBeVisible();
});

test("micro bị chặn thì nói rõ cách mở và cho bỏ qua, không tính sai", async ({ page }) => {
  await page.addInitScript(fakeMic);
  await signUp(page);
  await openLesson(page, "noi-a2-1");
  await page.evaluate(() => { (window as unknown as Record<string, string>).__loi = "not-allowed"; });
  await page.getByRole("button", { name: "Bắt đầu nói" }).click();
  await expect(page.getByText(/cho phép micro rồi thử lại/)).toBeVisible();
  await page.getByRole("button", { name: "Bỏ qua câu này" }).click();
  await expect(page.getByText("Đã bỏ qua, không tính điểm")).toBeVisible();
});

test("làm bài chỉ bằng bàn phím", async ({ page }) => {
  await signUp(page);
  const lesson = await openLesson(page, "tu-a2-1");
  const item = lesson.items[0];
  if (item.kind !== "choice") throw new Error("câu đầu phải là trắc nghiệm");
  const labels = await page.getByRole("radiogroup").locator("label").allInnerTexts();
  await page.keyboard.press(String(labels.indexOf(item.options[0]) + 1));
  await page.keyboard.press("Enter");
  await expect(page.getByText("Đúng", { exact: true })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Câu 2/5")).toBeVisible();
});

test("người ngoài không vào được, sai mật khẩu được báo rõ", async ({ page, browser, baseURL }) => {
  const username = await signUp(page);
  await openLesson(page, "tu-a2-1");
  const url = page.url();

  const stranger = await otherDevice(browser, baseURL!);
  await stranger.goto("/hom-nay");
  await expect(stranger).toHaveURL(/dang-nhap/);
  const api = await stranger.request.post(url.replace("/hoc/", "/api/hoc/") + "/tra-loi", { data: { position: 0, answer: { type: "unknown" } } });
  expect(api.status()).toBe(401);
  await signIn(stranger, username, "sai-mat-khau");
  await expect(stranger.getByRole("alert").filter({ hasText: /\S/ })).toBeVisible();
  await signUp(stranger);
  await stranger.goto(url);
  await expect(stranger.getByText(/thuộc về tài khoản khác/)).toBeVisible();
  // Gửi Origin hỏng hoặc trang khác tới API phải trả 403, không lỗi 500.
  const badHeaders: Record<string, string>[] = [{ Origin: "null" }, { Origin: "khong-phai-url" }, { Origin: "https://trang-khac.example" }, { "Sec-Fetch-Site": "cross-site" }];
  for (const headers of badHeaders) {
    const bad = await stranger.request.post("/api/tu", { headers, data: { word: "book", sentence: "A book." } });
    expect(bad.status(), JSON.stringify(headers)).toBe(403);
  }
  // Người học không mở được các trang quản lý và không gọi được API lên lượt học của người khác.
  const otherApi = await stranger.request.post(url.replace("/hoc/", "/api/hoc/") + "/tra-loi", { data: { position: 0, answer: { type: "unknown" } } });
  expect(otherApi.status()).toBe(404);
  for (const adminPath of ["/quan-ly", "/quan-ly/bai/moi", "/quan-ly/nguoi-hoc"]) {
    await stranger.goto(adminPath);
    await expect(stranger).not.toHaveURL(/quan-ly/);
  }
});

test("không màn nào tràn ngang ở khổ 360", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await signUp(page);
  await openLesson(page, "doc-b2-1");
  const lesson = page.url();
  for (const path of ["/bat-dau", "/xep-trinh-do", "/hom-nay", "/tu-chon", "/on-lai", "/tien-bo", "/tai-khoan", lesson]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});
