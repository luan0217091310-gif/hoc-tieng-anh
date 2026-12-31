import { expect, test, type Page } from "@playwright/test";
import { questions } from "../../content/phan-xa.ts";
import { overflow, signUp } from "./chung.ts";

// Hai đoạn tiếng cách nhau hơn một giây, đi qua MediaRecorder và bộ giải mã thật.
function mic() {
  navigator.mediaDevices.getUserMedia = async () => {
    if (window.sessionStorage.getItem("chan")) throw new DOMException("", "NotAllowedError");
    const context = new AudioContext();
    const out = context.createMediaStreamDestination();
    for (const start of [0.1, 1.75]) {
      const wave = context.createOscillator();
      wave.connect(out);
      wave.start(context.currentTime + start);
      wave.stop(context.currentTime + start + 0.35);
    }
    out.stream.getTracks()[0].onended = () => { void context.close(); };
    return out.stream;
  };
}
const press = (page: Page, name: string) => page.getByRole("button", { name, exact: true }).click();

test.setTimeout(120_000);

test("mở lại đúng lượt vừa học gần nhất khi có nhiều bài dở", async ({ page }) => {
  await signUp(page);
  for (const set of ["A2", "B2", "mon-an", "ky-nang"]) {
    await page.goto(`/noi-troi-chay/${set}`);
    await press(page, "Gõ thay");
    await page.getByLabel("Câu trả lời của bạn").fill(`My draft for ${set}`);
  }
  await page.getByRole("link", { name: /Dừng/ }).click();
  await expect(page.getByLabel("Chọn đề")).toHaveValue("ky-nang");
  await press(page, "Phản xạ");
  await expect(page.getByRole("button", { name: "B2", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Học tiếp · Câu 1/8" }).click();
  await expect(page.getByLabel("Câu trả lời của bạn")).toHaveValue("My draft for B2");
});

test("8 câu phản xạ, gõ khi chặn micro, giữ nháp và câu dở, chỉ mở mẫu sau khi đáp", async ({ page }) => {
  await page.addInitScript(mic);
  await signUp(page);
  await page.goto("/luyen-tap");
  await page.getByRole("link", { name: /Nói trôi chảy/ }).click();
  await press(page, "B1");
  await press(page, "Không giới hạn");
  await page.getByRole("link", { name: "Vào luyện nói" }).click();
  await page.waitForURL("**/noi-troi-chay/B1?giay=0");
  await expect(page.getByText("Câu 1/8")).toBeVisible();
  const html = await page.content();
  for (const q of questions) for (const s of [q.prompt[1], ...q.examples, q.more]) expect(html.includes(s)).toBe(false);
  await expect(page.getByRole("button", { name: "Không giới hạn" })).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(() => window.sessionStorage.setItem("chan", "1"));
  await press(page, "Nghe và trả lời");
  await expect(page.getByText(/cho phép micro rồi thử lại/)).toBeVisible({ timeout: 15_000 });
  await press(page, "Gõ thay");
  const box = page.getByLabel("Câu trả lời của bạn");
  await box.fill("My own answer.");
  await page.reload();
  await expect(box).toHaveValue("My own answer.");
  const heard = new Set<string>();
  for (let i = 1; i <= 8; i++) {
    await expect(page.getByText(`Câu ${i}/8`)).toBeVisible();
    if (i === 2) {
      await page.getByRole("link", { name: /Dừng/ }).click();
      await page.getByRole("link", { name: "Học tiếp · Câu 2/8" }).click();
      await expect(box).toHaveValue("");
    }
    await box.fill("I'd like to try that.");
    const response = page.waitForResponse((r) => r.url().includes("/api/noi-troi-chay"));
    await press(page, "Trả lời");
    const sent = (await response).request().postDataJSON();
    expect(Object.keys(sent).sort()).toEqual(["id", "letters"]);
    const q = questions.find((item) => item.id === sent.id)!;
    expect(q.level).toBe("B1");
    heard.add(q.id);
    for (const s of [q.prompt[1], ...q.examples]) await expect(page.getByText(s, { exact: true })).toBeVisible();
    await expect(page.getByText(q.more)).toBeVisible();
    await press(page, i === 8 ? "Xem kết quả" : "Câu tiếp theo");
  }
  expect(heard.size).toBe(8);
  await expect(page.getByRole("heading", { name: "Bạn đã đáp đủ tám câu" })).toBeVisible();
  await press(page, "Luyện lượt mới");
  await expect(page.getByText("Câu 1/8")).toBeVisible();
});

test("phản xạ tự dừng sau 5 giây, không gửi tiếng, mất mạng xem lại mẫu được", async ({ page }) => {
  await page.addInitScript(mic);
  await signUp(page);
  await page.goto("/noi-troi-chay/A2?giay=5");
  const sent: string[] = [];
  page.on("request", (r) => { if (r.method() === "POST") sent.push(r.postData() ?? ""); });
  await page.route("**/api/noi-troi-chay", (r) => r.abort(), { times: 1 });
  await press(page, "Nghe và trả lời");
  await expect(page.getByRole("timer")).toBeVisible({ timeout: 12_000 });
  await expect(page.getByText(/mất mạng/)).toBeVisible({ timeout: 12_000 });
  await press(page, "Thử lại");
  await expect(page.getByText("Hai cách đáp")).toBeVisible();
  for (const s of sent) expect(Object.keys(JSON.parse(s)).sort()).toEqual(["id", "seconds"]);
  expect(sent.length).toBe(2);
});

test("nói ba lần, nghe lần đầu và cuối sau khi tải lại, đo khoảng ngừng ngay trên máy", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.addInitScript(mic);
  await signUp(page);
  await page.goto("/noi-troi-chay");
  await press(page, "Nói ba lần");
  await page.getByLabel("Chọn đề").selectOption("ky-nang");
  await page.getByRole("link", { name: "Vào luyện nói" }).click();
  await page.waitForURL("**/noi-troi-chay/ky-nang");
  const sent: string[] = [];
  page.on("request", (r) => { if (r.method() === "POST") sent.push(r.url()); });
  for (const [i, time] of ["2:00", "1:30", "1:00"].entries()) {
    if (i === 1) await page.reload();
    await expect(page.getByText(`Lần ${i + 1}/3`)).toBeVisible();
    await expect(page.getByText(`Tự dừng sau ${time}`)).toBeVisible();
    if (i === 1) await page.getByRole("checkbox").uncheck();
    await press(page, "Bắt đầu thu");
    await expect(page.getByRole("timer")).toBeVisible();
    await page.waitForTimeout(2450);
    await press(page, "Nói xong");
    await expect(page.getByRole("img", { name: /Sóng tiếng/ })).toBeVisible();
    await press(page, i === 2 ? "So hai lần nói" : `Sang lần ${i + 2}`);
  }
  await page.reload();
  await expect(page.getByText(/từ\/phút · 1 chỗ ngừng dài/)).toHaveCount(2);
  await press(page, "Nghe lần đầu rồi lần cuối");
  await expect(page.getByRole("button", { name: "Dừng", exact: true })).toBeVisible();
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  expect(sent).toEqual([]);
});
