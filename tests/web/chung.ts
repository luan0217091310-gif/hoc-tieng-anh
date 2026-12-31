import { expect, type Browser, type Page } from "@playwright/test";
import { lessons, placement } from "../../content/index.ts";
import type { Item, Skill } from "../../content/types.ts";

let count = 0;
export const newName = () => `thu${process.pid}x${Date.now().toString(36)}${count++}`;
export const PASSWORD = "mat-khau-thu-1";

export async function signUp(page: Page, goal = /Thi TOEIC/) {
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

export async function signIn(page: Page, username: string, password = PASSWORD) {
  await page.goto("/dang-nhap");
  await page.getByLabel("Tên đăng nhập").fill(username);
  await page.getByLabel("Mật khẩu").fill(password);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
}

export const answered = (page: Page) => page.waitForResponse((r) => r.url().includes("/tra-loi") && r.ok());

/** Micro giả, trả về câu đặt trong window.__noi, hoặc báo lỗi trong window.__loi. */
export const fakeMic = () => {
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

export async function answer(page: Page, item: Item) {
  switch (item.kind) {
    case "choice": await page.getByRole("radio", { name: item.options[0], exact: true }).check(); break;
    case "write": await page.getByLabel("Câu của bạn").fill(item.answers[0]); break;
    case "dictation": await page.getByLabel("Bạn nghe được").fill(item.say[1]); break;
    case "order":
      for (const c of item.chunks) await page.getByRole("group", { name: "Các cụm còn lại" }).getByRole("button", { name: c, exact: true }).first().click();
      break;
    case "hear": case "compose": case "talk": throw new Error(`Dạng ${item.kind} có bài thử riêng`);
    default:
      await page.evaluate((t) => { (window as unknown as Record<string, string>).__noi = t; }, item.kind === "read" ? item.text : item.kind === "speak" ? item.model : item.answers[0]);
      await page.getByRole("button", { name: "Bắt đầu nói" }).click();
      await expect(page.getByText("Máy nghe được:")).toBeVisible();
  }
}

/** Tìm câu đang hiện trên màn trong ngân hàng xếp trình độ. */
export async function currentPlacement(page: Page, skill: Skill): Promise<Item> {
  const text = (await page.locator("main").innerText()).replace(/\s+/g, " ");
  const radios = await page.getByRole("radio").count() ? await page.getByRole("radiogroup").locator("label").allInnerTexts() : [];
  const found = placement.filter((p) => p.skill === skill).find((p) => {
    if (p.kind === "choice") return radios.length === 4 && p.options.every((o) => radios.includes(o)) && (!p.ask || text.includes(p.ask));
    if (p.kind === "order") return text.includes(p.ask);
    if (p.kind === "write") return text.includes(p.given.replace("___", "chỗ trống"));
    if (p.kind === "read") return text.includes(p.text);
    if (p.kind === "say") return text.includes(p.ask);
    return false;
  });
  if (!found) throw new Error(`Không nhận ra câu: ${text}`);
  return found;
}

export async function measure(page: Page, skill: Skill, name: string, knows: boolean) {
  await page.goto("/xep-trinh-do");
  await page.getByRole("button", { name: new RegExp(`(Bắt đầu|Đo) phần ${name}`) }).click();
  await page.waitForURL("**/hoc/**");
  for (let i = 0; i < 12; i++) {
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

export async function openLesson(page: Page, id: string) {
  const lesson = lessons.find((l) => l.id === id)!;
  await page.goto(`/tu-chon?kynang=${lesson.skill}&muc=${lesson.level}`);
  await page.getByRole("button", { name: `Học: ${lesson.title}` }).click();
  await page.getByRole("button", { name: "Làm câu đầu tiên" }).click();
  return lesson;
}

export const otherDevice = async (browser: Browser, baseURL: string) => (await browser.newContext({ baseURL, viewport: { width: 390, height: 844 } })).newPage();

/** Trang rộng hơn màn hình bao nhiêu px, đo khi các màn đã trượt vào xong. Đo giữa lúc trượt thì ra số giả. */
export const overflow = (page: Page) => page.evaluate(async () => {
  const root = document.documentElement, wide = () => root.scrollWidth - root.clientWidth;
  const still = () => {
    const running = document.getAnimations().filter((a) => Number.isFinite(a.effect?.getComputedTiming().endTime as number));
    return Promise.race([Promise.allSettled(running.map((a) => a.finished)), new Promise((done) => setTimeout(done, 3000))]);
  };
  await still();
  // Vừa đổi khổ màn thì trang có thể còn đang vẽ lại: thấy tràn thì chờ một nhịp rồi đo lần nữa. Tràn thật thì lần sau vẫn tràn.
  if (wide() > 0) { await new Promise((done) => setTimeout(done, 400)); await still(); }
  return wide();
});
