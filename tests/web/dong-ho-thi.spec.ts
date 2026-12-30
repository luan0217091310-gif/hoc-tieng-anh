import { expect, test, type Page } from "@playwright/test";
import { signUp } from "./chung.ts";

const parseClock = (text: string) => {
  const m = text.match(/(\d+):(\d{2})/);
  if (!m) throw new Error(`Không đọc được đồng hồ: ${text}`);
  return Number(m[1]) * 60 + Number(m[2]);
};

async function startWritingExam(page: Page) {
  await signUp(page);
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Thi Đề Viết số 1" }).click();
  await page.waitForURL("**/thi/**");
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 5_000);
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByRole("timer")).toBeVisible();
}

/** Cho phép giả lập chuyển tab (`visibilityState`) ngay trên trang thử. */
const allowHide = () => {
  let state: DocumentVisibilityState = "visible";
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => state });
  Object.defineProperty(document, "hidden", { configurable: true, get: () => state === "hidden" });
  (window as unknown as { __setVis: (v: DocumentVisibilityState) => void }).__setVis = (v) => {
    state = v;
    document.dispatchEvent(new Event("visibilitychange"));
  };
};

const setVis = (page: Page, v: DocumentVisibilityState) =>
  page.evaluate((next) => (window as unknown as { __setVis: (x: DocumentVisibilityState) => void }).__setVis(next), v);

test("đồng hồ thi trừ đủ giờ thật khi chuyển tab dù nhịp trình duyệt bị chậm", async ({ page }) => {
  await page.addInitScript(allowHide);
  await page.clock.install();
  await startWritingExam(page);

  await expect(page.getByRole("timer")).toHaveText("Còn 8:00");
  await page.clock.runFor(5_000);
  await expect(page.getByRole("timer")).toHaveText("Còn 7:55");

  // Ẩn tab và nhảy thẳng 45 giây không chạy nhịp giữa chừng, rồi quay lại tab.
  await setVis(page, "hidden");
  await page.clock.fastForward(45_000);
  await setVis(page, "visible");
  await expect(page.getByRole("timer")).toHaveText("Còn 7:10");

  // Ẩn tab thêm 3 phút với nhịp trình duyệt chậm xuống 60 giây/lần.
  await setVis(page, "hidden");
  for (let i = 0; i < 3; i++) await page.clock.fastForward(60_000);
  await setVis(page, "visible");
  await expect(page.getByRole("timer")).toHaveText("Còn 4:10");

  // Sang phần kế (email 10 phút) đồng hồ đặt lại đúng 10:00.
  await page.getByRole("button", { name: "Xong phần này" }).click();
  await expect(page.getByRole("timer")).toHaveText("Còn 10:00");
});

test("bấm Tạm dừng thì đồng hồ dừng hẳn, làm tiếp không bị trừ giờ nghỉ", async ({ page }) => {
  await page.clock.install();
  await startWritingExam(page);

  await page.clock.runFor(10_000);
  await expect(page.getByRole("timer")).toHaveText("Còn 7:50");
  await page.getByRole("button", { name: "Tạm dừng" }).click();
  await expect(page.getByText(/còn 7:50/)).toBeVisible();

  // Nghỉ 2 phút khi đang tạm dừng.
  await page.clock.runFor(120_000);
  await page.getByRole("button", { name: "Làm tiếp" }).click();
  await expect(page.getByRole("timer")).toHaveText("Còn 7:50");

  // Chạy tiếp bình thường sau khi làm tiếp.
  await page.clock.runFor(5_000);
  await expect(page.getByRole("timer")).toHaveText("Còn 7:45");
});

test("máy ngủ thì không bị trừ giờ, cả lúc đang mở tab lẫn lúc ẩn tab", async ({ page }) => {
  await page.addInitScript(allowHide);
  await page.clock.install();
  await startWritingExam(page);

  await page.clock.runFor(10_000);
  const before = parseClock(await page.getByRole("timer").innerText());
  expect(before).toBe(470);

  // Máy ngủ 2 phút khi đang mở tab thi (Windows: đồng hồ nhảy vọt không có nhịp ở giữa).
  await page.clock.fastForward(120_000);
  await expect(page.getByRole("timer")).toHaveText("Còn 7:50");

  // Máy ngủ 3 phút khi tab đang ẩn (vượt ngưỡng 75 giây).
  await setVis(page, "hidden");
  await page.clock.fastForward(180_000);
  await setVis(page, "visible");
  await expect(page.getByRole("timer")).toHaveText("Còn 7:50");

  // Máy ngủ 5 phút kiểu macOS/Linux (chỉ giờ hệ thống nhảy).
  const wallNow = await page.evaluate(() => Date.now());
  await page.clock.setSystemTime(wallNow + 300_000);
  await page.clock.runFor(500);
  await expect(page.getByRole("timer")).toHaveText("Còn 7:50");
  await page.clock.runFor(1_000);
  await expect(page.getByRole("timer")).toHaveText("Còn 7:49");
});

test("hết giờ trong lúc chuyển tab vẫn báo quá giờ khi quay lại", async ({ page }) => {
  await page.addInitScript(allowHide);
  await page.clock.install();
  await startWritingExam(page);

  await setVis(page, "hidden");
  for (let i = 0; i < 8; i++) await page.clock.fastForward(60_000);
  await setVis(page, "visible");

  await expect(page.getByRole("heading", { name: "Đã hết giờ như thi thật" })).toBeVisible();
  await page.getByRole("button", { name: "Làm nốt" }).click();
  await expect(page.getByText("Quá giờ", { exact: true })).toBeVisible();
});
