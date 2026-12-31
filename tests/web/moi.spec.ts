import { createClient } from "@libsql/client";
import { expect, test, type Page } from "@playwright/test";
import { lessons } from "../../content/index.ts";
import type { Item } from "../../content/types.ts";
import { fakeMic, openLesson, otherDevice, signIn, signUp } from "./chung.ts";

const db = createClient({ url: "file:./tests/web/.thu.db" });
const setRole = async (username: string, role: "admin" | "learner") => { await db.execute("PRAGMA busy_timeout = 5000"); await db.execute({ sql: "UPDATE users SET role = ? WHERE username = ?", args: [role, username] }); };
const makeAdmin = (username: string) => setRole(username, "admin");
const lessonWith = (kind: Item["kind"]) => lessons.find((l) => !l.set && l.items.some((i) => i.kind === kind))!;

/** Mở bài rồi bỏ qua tới câu đầu tiên thuộc dạng cần thử. */
async function openAt(page: Page, kind: Item["kind"]) {
  const lesson = await openLesson(page, lessonWith(kind).id);
  for (const item of lesson.items) {
    if (item.kind === kind) return item;
    await page.getByRole("button", { name: /^(Chưa biết|Bỏ qua câu này)$/ }).click();
    await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  }
  throw new Error(kind);
}

test("bài viết: nháp tự lưu, tự sửa trước rồi mới thấy cách sửa và bài mẫu", async ({ page }) => {
  await signUp(page);
  const item = await openAt(page, "compose");
  if (item.kind !== "compose") throw new Error();
  await page.getByLabel(/Bài của bạn/).fill("She go to work every day.");
  await expect(page.getByText(/Đã lưu nháp/)).toBeVisible();
  await page.reload();
  await expect(page.getByLabel(/Bài của bạn/)).toHaveValue("She go to work every day.");
  await page.getByRole("button", { name: "Nhờ xem bài" }).click();
  await expect(page.getByText("Tự sửa trước đã")).toBeVisible();
  await expect(page.getByText(/không phải AI/)).toBeVisible();
  await expect(page.getByText("She goes", { exact: true })).toBeHidden();
  expect(await page.content()).not.toContain(item.model.slice(0, 40));
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByText("She goes", { exact: true })).toBeVisible();
  await expect(page.getByText("Một bài mẫu")).toBeVisible();
});

test("đóng vai: gõ thay nói, thoát ra vào lại còn lời thoại, xong thì có góp ý", async ({ page }) => {
  await signUp(page);
  const item = await openAt(page, "talk");
  if (item.kind !== "talk") throw new Error();
  const say = async (text: string) => {
    const typing = page.getByRole("button", { name: "Gõ thay vì nói" });
    if (await typing.isVisible()) await typing.click();
    await page.getByLabel("Câu của bạn").fill(text);
    await page.getByRole("button", { name: "Nói câu này" }).click();
  };
  await say("Banana.");
  await expect(page.getByText("Câu này chưa nói tới ý cần nói.")).toBeVisible();
  await say(item.turns[0].sample);
  await expect(page.getByText(item.turns[1].say)).toBeVisible();
  await page.reload();
  const tip = page.getByRole("button", { name: "Làm câu đầu tiên" });
  if (await tip.isVisible()) await tip.click();
  await expect(page.getByText(item.turns[1].say)).toBeVisible();
  for (const [i, t] of item.turns.entries()) if (i > 0) {
    await say(t.sample);
    await expect(page.getByText(item.turns[i + 1]?.say ?? item.bye)).toBeVisible();
  }
  await page.getByRole("button", { name: "Xem góp ý" }).click();
  await expect(page.locator("#gop-y").getByText(": đã có")).toHaveCount(item.goals.length);
});

test("chạm vào từ trong bài đọc: xem nghĩa, lưu lại, thấy ở mục Ôn lại", async ({ page }) => {
  await signUp(page);
  await openLesson(page, "doc-a2-1");
  await page.locator("article .tra-tu").nth(8).click();
  const panel = page.getByRole("dialog", { name: "Nghĩa của từ" });
  await expect(panel.getByRole("button", { name: "Lưu để ôn" })).toBeEnabled();
  const word = await panel.locator("span[lang=en]").innerText();
  await panel.getByRole("button", { name: "Lưu để ôn" }).click();
  await expect(panel.getByText("Đã lưu vào bộ từ")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  // Dùng bàn phím: mở ô tra rồi gõ.
  await page.getByRole("button", { name: "Tra từ" }).click();
  await page.getByLabel("Từ tiếng Anh").fill("children");
  await page.keyboard.press("Enter");
  await expect(panel.getByText("child", { exact: true })).toBeVisible();
  await page.goto("/on-lai");
  await expect(page.getByText(word, { exact: true })).toBeVisible();
});

test("thẻ từ: lấy bộ từ, quên thì hỏi lại cuối lượt", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-vung/du-lich-a2");
  await page.getByRole("button", { name: "Đã biết rồi, đưa cả bộ vào lịch ôn" }).click();
  await expect(page.getByText("Bạn đã học 10 từ.")).toBeVisible();
  await page.goto("/on-tu");
  for (let i = 0; i < 10; i++) {
    await expect(page.getByText(`Từ ${i + 1}/10`)).toBeVisible();
    await page.getByRole("button", { name: "Nghĩ xong rồi, xem từ" }).click();
    await page.getByRole("button", { name: i === 0 ? "Chưa nhớ" : "Nhớ rồi" }).click();
  }
  await expect(page.getByText("Hỏi lại 1/1")).toBeVisible();
  await page.getByRole("button", { name: "Nghĩ xong rồi, xem từ" }).click();
  await page.getByRole("button", { name: "Nhớ rồi" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Xong lượt này, nhớ ngay 9 trên 10 từ");
});

test("thi thử: băng tự chạy, tạm dừng rồi về đúng chỗ, nộp xong có khoảng điểm và lời giải", async ({ page }) => {
  test.setTimeout(120_000);
  await signUp(page);
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Thi Đề rút gọn" }).click();
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByText("Đang phát, chỉ một lần")).toBeVisible();
  await page.getByRole("radio").first().check();
  await expect(page.getByText(/Chọn đáp án, sang câu sau/)).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText("Đang phát, chỉ một lần")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole("heading", { name: /^2\./ })).toBeVisible();
  await page.getByRole("button", { name: "Tạm dừng" }).click();
  await expect(page.getByText(/câu 2. Đã làm 1 trên 50 câu/)).toBeVisible();
  await page.goto("/hom-nay");
  await expect(page.getByText(/đã làm 1 trên 50 câu/)).toBeVisible();
  await page.getByRole("link", { name: "Học tiếp", exact: true }).click();
  await page.getByRole("button", { name: "Làm tiếp" }).click();
  await expect(page.getByRole("heading", { name: /^2\./ })).toBeVisible();
  const reading = page.getByRole("navigation", { name: "Các nhóm câu" });
  while (!(await reading.isVisible())) await page.getByRole("button", { name: "Sang câu sau" }).click();
  await expect(page.getByRole("timer")).toBeVisible();
  await page.getByRole("radio").first().check();
  await reading.getByRole("button").nth(3).click();
  const saved = page.waitForResponse((r) => r.url().includes("/api/thi/") && r.ok() && Object.keys(r.request().postDataJSON().answers).length === 3);
  await page.getByRole("radio").first().check();
  await saved;
  await page.reload();
  await page.getByRole("button", { name: "Làm tiếp" }).click();
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByText(/Còn 47 câu chưa làm/)).toBeVisible();
  await page.getByRole("button", { name: "Nộp và xem kết quả" }).click();
  await expect(page.getByText("điểm ước tính")).toBeVisible({ timeout: 20_000 });
  await page.getByText(/^Xem \d+ câu chưa đúng/).first().click();
  await expect(page.getByText(/^Đáp án:/).first()).toBeVisible();
  await page.goto("/toeic");
  await expect(page.getByText(/Đề rút gọn, \d/)).toBeVisible();
});

test("đề Nói: tự đếm giờ chuẩn bị, tự bật micro, lưu lời nói thành chữ", async ({ page }) => {
  test.setTimeout(150_000);
  await page.addInitScript(fakeMic);
  await page.addInitScript(() => { (window as unknown as Record<string, string>).__noi = "I think it is a good idea because it saves time."; });
  await page.clock.install();
  await signUp(page);
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Thi Đề Nói số 1" }).click();
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  for (let i = 1; i <= 11; i++) {
    const done = page.getByRole("button", { name: "Nói xong rồi" });
    // Đồng hồ giả chạy từng giây; đoạn hỏi thì phát theo giờ thật.
    await expect.poll(async () => { if (!(await done.isVisible())) await page.clock.runFor(1000); return done.isVisible(); }, { timeout: 30_000, intervals: [60] }).toBe(true);
    await done.click();
    // Máy chậm thì hẹn giờ lưu được đặt sau cú bấm một nhịp, nên phải vặn đồng hồ tới khi lưu xong.
    const saved = i < 11 ? page.getByText("Đang lưu câu trả lời") : page.getByRole("button", { name: "Nộp và xem kết quả" });
    const finished = async () => (await saved.isVisible()) === (i === 11);
    if (i < 11) await expect(saved).toBeVisible();
    await expect.poll(async () => { if (!(await finished())) await page.clock.runFor(500); return finished(); }, { timeout: 15_000, intervals: [60] }).toBe(true);
  }
  await page.getByRole("button", { name: "Nộp và xem kết quả" }).click();
  await expect(page.getByText("Đã nộp bài")).toBeVisible();
  await expect(page.getByText(/chưa nối với AI nên chưa cho điểm/)).toBeVisible();
  await expect(page.getByText("I think it is a good idea because it saves time.")).toHaveCount(11);
});

test("quản lý: người học không vào được; thêm bài, làm thử, duyệt thì người khác thấy", async ({ page, browser, baseURL }) => {
  const username = await signUp(page);
  await setRole(username, "learner"); // người đầu tiên trong dữ liệu thử có thể đã là quản lý
  await page.goto("/quan-ly");
  await expect(page).not.toHaveURL(/quan-ly/);
  await makeAdmin(username);
  const title = `Bài thử ${username}`;
  await page.goto("/quan-ly/bai/moi");
  await page.getByLabel("Tên bài").fill(title);
  await page.getByRole("button", { name: "Lưu bài" }).click();
  await expect(page.getByText("Bài cần ít nhất một câu hỏi.")).toBeVisible();
  await page.getByLabel("Câu trên bảng").fill("I ___ coffee.");
  await page.getByLabel("Mẹo đầu bài").fill("Mẹo ngắn.");
  await page.getByLabel(/Ví dụ của mẹo/).fill("I like tea. | Tôi thích trà.");
  await page.getByRole("button", { name: "Thêm câu" }).click();
  await page.getByLabel("Điểm kiến thức").fill("Thử");
  await page.getByLabel(/Câu có chỗ trống/).fill("I ___ coffee.");
  await page.getByLabel("Bốn đáp án").fill("like\nlikes\nliking\nto like");
  await page.getByLabel("Giải thích bằng tiếng Việt").fill("Chủ ngữ là I nên dùng like.");
  await page.getByRole("button", { name: "Lưu bài" }).click();
  await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
  await page.getByRole("button", { name: "Làm thử bài này" }).click();
  await page.getByRole("button", { name: "Làm câu đầu tiên" }).click();
  await page.getByRole("radio", { name: "like", exact: true }).check();
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText("Đúng", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Xem kết quả" }).click();
  await page.getByRole("link", { name: "Về trang quản lý" }).click();
  await page.getByRole("button", { name: `Duyệt bài ${title}` }).click();
  await expect(page.getByRole("button", { name: `Duyệt bài ${title}` })).toBeHidden();

  const learner = await otherDevice(browser, baseURL!);
  await signUp(learner);
  await learner.goto("/tu-chon?kynang=tu&muc=A2");
  await expect(learner.getByRole("button", { name: `Học: ${title}` })).toBeVisible();
});

test("quản lý: thêm câu, lưu, rồi đổi thứ tự trên trình soạn thảo vẫn giữ nguyên mã câu", async ({ page }) => {
  const username = await signUp(page);
  await makeAdmin(username);
  await page.goto("/quan-ly/bai/moi");
  await page.getByLabel("Tên bài").fill(`Đổi thứ tự ${username}`);
  await page.getByLabel("Câu trên bảng").fill("He ___ tea.");
  await page.getByLabel("Mẹo đầu bài").fill("Mẹo ngắn.");
  await page.getByRole("button", { name: "Thêm câu" }).click();
  await page.getByRole("button", { name: "Thêm câu" }).click();

  const fillQuestion = async (n: number, sentence: string, options: string) => {
    const box = page.locator("details").filter({ has: page.locator("summary", { hasText: new RegExp(`^Câu ${n}\\.`) }) });
    await box.getByLabel("Điểm kiến thức").fill(`Điểm ${n}`);
    await box.getByLabel(/Câu có chỗ trống/).fill(sentence);
    await box.getByLabel("Bốn đáp án").fill(options);
    await box.getByLabel("Giải thích bằng tiếng Việt").fill(`Giải thích câu ${n}.`);
  };
  await fillQuestion(1, "He ___ tea.", "drinks\ndrink\ndrinking\nto drink");
  await fillQuestion(2, "She ___ books.", "reads\nread\nreading\nto read");
  await page.getByRole("button", { name: "Lưu bài" }).click();
  await page.waitForURL(/\/quan-ly\/bai\/them-/);
  const lessonId = page.url().split("/").at(-1)!;

  // Thêm câu 3 rồi lưu mà không tải lại trang.
  await page.getByRole("button", { name: "Thêm câu" }).click();
  await fillQuestion(3, "They ___ home.", "go\ngoes\ngoing\nto go");
  await page.getByRole("button", { name: "Lưu bài" }).click();
  await expect(page.getByRole("status")).toHaveText("Đã lưu");

  const before = (await db.execute({ sql: "SELECT id, data FROM items WHERE lesson_id = ? AND status = 'published' ORDER BY position", args: [lessonId] })).rows;
  expect(before).toHaveLength(3);

  // Đưa câu 3 lên vị trí 2 rồi lưu lại: cả 3 câu phải giữ nguyên mã cũ.
  const q3 = page.locator("details").filter({ has: page.locator("summary", { hasText: /^Câu 3\./ }) });
  if (!(await q3.evaluate((el: HTMLDetailsElement) => el.open))) await page.locator("summary", { hasText: /^Câu 3\./ }).click();
  await q3.getByRole("button", { name: "Đưa lên" }).click();
  await page.getByRole("button", { name: "Lưu bài" }).click();
  await expect(page.getByRole("status")).toHaveText("Đã lưu");

  const after = (await db.execute({ sql: "SELECT id, data FROM items WHERE lesson_id = ? AND status = 'published' ORDER BY position", args: [lessonId] })).rows;
  expect(after.map((r) => r.id)).toEqual([before[0].id, before[2].id, before[1].id]);
  expect((JSON.parse(String(after[1].data)) as { sentence?: string }).sentence).toBe("They ___ home.");
});

test("cấp mật khẩu tạm: người học đăng nhập lại được", async ({ page, browser, baseURL }) => {
  const learner = await otherDevice(browser, baseURL!);
  const name = await signUp(learner);
  await makeAdmin(await signUp(page));
  await page.goto("/quan-ly/nguoi-hoc");
  const row = page.getByRole("listitem").filter({ hasText: name });
  await row.getByRole("button", { name: /Cấp mật khẩu tạm/ }).click();
  await row.getByRole("button", { name: "Đổi mật khẩu" }).click();
  const password = await row.locator("strong").innerText();
  await signIn(learner, name, password);
  await expect(learner).toHaveURL(/hom-nay|xep-trinh-do/);
});

test("câu tả ảnh: trước khi trả lời chỉ thấy A, B, C, D", async ({ page }) => {
  await signUp(page);
  const lesson = lessons.find((l) => l.id === "toeic-p1-1")!;
  await page.goto("/toeic");
  await page.getByRole("button", { name: `Học: ${lesson.title}` }).click();
  await page.getByRole("button", { name: "Làm câu đầu tiên" }).click();
  const item = lesson.items[0];
  if (item.kind !== "hear") throw new Error();
  expect(await page.content()).not.toContain(item.options[0]);
  await page.getByRole("radio", { name: "A", exact: true }).check();
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText(item.options[0]).first()).toBeVisible();
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(page.getByText("Câu 2/6")).toBeVisible();
});

test("các màn mới không tràn ngang ở khổ 360", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await makeAdmin(await signUp(page));
  const fits = async (name: string) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), name).toBeLessThanOrEqual(0);
  for (const path of ["/toeic", "/luyen-tap", "/tu-vung", "/tu-vung/gia-dinh", "/tu-vung/cua-toi", "/the-tu/gia-dinh/1", "/quan-ly", "/quan-ly/bai/moi", "/quan-ly/bai/noi-a2-1", "/quan-ly/nguoi-hoc", "/nguon"]) { await page.goto(path); await fits(path); }
  await openAt(page, "talk"); await fits("đóng vai");
  await page.goto("/toeic");
  await page.getByRole("button", { name: "Thi Đề rút gọn" }).click();
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  while (!(await page.getByRole("timer").isVisible())) { await fits("phần nghe"); await page.getByRole("button", { name: "Sang câu sau" }).click(); }
  const pages = page.getByRole("navigation", { name: "Các nhóm câu" }).getByRole("button");
  for (let i = 0; i < await pages.count(); i++) { await pages.nth(i).click(); await fits(`phần đọc ${i}`); }
});
