import { expect, test, type Browser, type Page } from "@playwright/test";
import { lessons, placement } from "../../content/index.ts";
import type { Item, Skill } from "../../content/types.ts";

let count = 0;
const newName = () => `thu${process.pid}x${Date.now().toString(36)}${count++}`;
const PASSWORD = "mat-khau-thu-1";

async function signUp(page: Page, goal = /Thi TOEIC/) {
  const username = newName();
  await page.goto("/dang-ky");
  await page.getByLabel("Tên của bạn").fill("Nguyễn Hoàng Bảo Trân");
  await page.getByLabel("Tên đăng nhập").fill(username);
  await page.getByLabel("Mật khẩu").fill(PASSWORD);
  await page.getByRole("button", { name: "Tạo tài khoản" }).click();
  await page.getByLabel(goal).check();
  await page.getByLabel("650 điểm").check();
  await page.getByRole("button", { name: /đo trình độ/ }).click();
  await page.waitForURL("**/xep-trinh-do");
  return username;
}

async function signIn(page: Page, username: string, password = PASSWORD) {
  await page.goto("/dang-nhap");
  await page.getByLabel("Tên đăng nhập").fill(username);
  await page.getByLabel("Mật khẩu").fill(password);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
}

const answered = (page: Page) => page.waitForResponse((r) => r.url().includes("/tra-loi") && r.ok());

/** Micro giả, trả về câu đặt trong window.__noi, hoặc báo lỗi trong window.__loi. */
const fakeMic = () => {
  const w = window as unknown as Record<string, unknown>;
  delete w.SpeechRecognition;
  w.webkitSpeechRecognition = class {
    onresult?: (e: unknown) => void; onerror?: (e: unknown) => void; onend?: () => void;
    start() {
      setTimeout(() => {
        if (w.__loi) this.onerror?.({ error: w.__loi });
        else this.onresult?.({ results: [Object.assign([{ transcript: w.__noi }], { isFinal: true })] });
        this.onend?.();
      }, 30);
    }
    stop() {}
    abort() {}
  };
};

async function answer(page: Page, item: Item) {
  switch (item.kind) {
    case "choice": await page.getByRole("radio", { name: item.options[0], exact: true }).check(); break;
    case "write": await page.getByLabel("Câu của bạn").fill(item.answers[0]); break;
    case "dictation": await page.getByLabel("Bạn nghe được").fill(item.say[1]); break;
    case "order":
      for (const c of item.chunks) await page.getByRole("group", { name: "Các cụm còn lại" }).getByRole("button", { name: c, exact: true }).first().click();
      break;
    default:
      await page.evaluate((t) => { (window as unknown as Record<string, string>).__noi = t; }, item.kind === "read" ? item.text : item.answers[0]);
      await page.getByRole("button", { name: "Bắt đầu nói" }).click();
      await expect(page.getByText("Máy nghe được:")).toBeVisible();
  }
}

/** Tìm câu đang hiện trên màn trong ngân hàng xếp trình độ. */
async function currentPlacement(page: Page, skill: Skill): Promise<Item> {
  const text = (await page.locator("main").innerText()).replace(/\s+/g, " ");
  const radios = await page.getByRole("radio").count() ? await page.getByRole("radiogroup").locator("label").allInnerTexts() : [];
  const found = placement.filter((p) => p.skill === skill).find((p) => {
    if (p.kind === "choice") return radios.length === 4 && p.options.every((o) => radios.includes(o)) && (!p.ask || text.includes(p.ask));
    if (p.kind === "order") return text.includes(p.ask);
    if (p.kind === "write") return text.includes(p.given);
    if (p.kind === "read") return text.includes(p.text);
    if (p.kind === "say") return text.includes(p.ask);
    return false;
  });
  if (!found) throw new Error(`Không nhận ra câu: ${text}`);
  return found;
}

async function measure(page: Page, skill: Skill, name: string, knows: boolean) {
  await page.goto("/xep-trinh-do");
  await page.getByRole("button", { name: new RegExp(`(Bắt đầu|Đo) phần ${name}`) }).click();
  await page.waitForURL("**/hoc/**");
  for (let i = 0; i < 8; i++) {
    const bar = page.getByRole("button", { name: "Chưa biết" });
    if (knows) {
      await answer(page, await currentPlacement(page, skill));
      const [r] = await Promise.all([answered(page), page.getByRole("button", { name: "Trả lời" }).click()]);
      if ((await r.json()).next.status === "done") break;
    } else {
      const [r] = await Promise.all([answered(page), bar.click()]);
      if ((await r.json()).next.status === "done") break;
    }
    await expect(page.getByText(`Câu ${i + 2}`, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
}

async function openLesson(page: Page, id: string) {
  const lesson = lessons.find((l) => l.id === id)!;
  await page.goto(`/tu-chon?kynang=${lesson.skill}&muc=${lesson.level}`);
  await page.getByRole("button", { name: `Học: ${lesson.title}` }).click();
  await page.getByRole("button", { name: "Làm câu đầu tiên" }).click();
  return lesson;
}

const otherDevice = async (browser: Browser, baseURL: string) => (await browser.newContext({ baseURL, viewport: { width: 390, height: 844 } })).newPage();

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
  await expect(page.getByText(/^B2, /).first()).toBeVisible();
  await page.goto("/tu-chon?kynang=noi");
  await expect(page.getByText(/^A2, /).first()).toBeVisible();
  await page.goto("/hom-nay");
  await expect(page.getByRole("button", { name: "Học tiếp", exact: true })).toBeVisible();
  await expect(page.getByText(/^Nói: /)).toBeVisible();
});

test("làm trọn một bài từng kỹ năng, bài nghe có tiếng thật", async ({ page }) => {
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
  await expect(page.getByText(/Quay lại vào/)).toBeVisible();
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
