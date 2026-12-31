import { createClient } from "@libsql/client";
import { expect, test } from "@playwright/test";
import { lessons } from "../../content/index.ts";
import { answer, answered, otherDevice, overflow, signUp } from "./chung.ts";

const db = createClient({ url: "file:./tests/web/.thu.db" });
const makeAdmin = async (username: string) => { await db.execute("PRAGMA busy_timeout = 5000"); await db.execute({ sql: "UPDATE users SET role = 'admin' WHERE username = ?", args: [username] }); };
const LESSON = lessons.find((l) => l.id === "tu-a2-1")!;

test("lớp học: tạo lớp, vào lớp, giao bài, làm bài, xem kết quả, in phiếu, rời lớp", async ({ page, browser, baseURL }) => {
  test.setTimeout(150_000);
  await makeAdmin(await signUp(page));
  await page.goto("/quan-ly");
  await page.getByRole("link", { name: "Lớp học" }).click();
  await page.getByLabel("Tên lớp").fill("Tối thứ Ba");
  await page.getByRole("button", { name: "Tạo lớp" }).click();
  await expect(page.getByRole("heading", { name: "Tối thứ Ba" })).toBeVisible();
  const room = page.url(), code = (await page.locator("main strong").first().innerText()).trim();
  expect(code).toMatch(/^[A-Z2-9]{6}$/);

  // Người học: gõ mã, đọc giáo viên thấy được gì, rồi mới vào. Bốn thứ riêng tư đóng sẵn.
  const learner = await otherDevice(browser, baseURL!);
  await signUp(learner);
  await learner.goto("/lop");
  await learner.getByLabel("Mã lớp giáo viên đưa").fill("ABCDEF");
  await learner.getByRole("button", { name: "Xem lớp này" }).click();
  await expect(learner.getByText("Không có lớp nào mang mã này")).toBeVisible();
  await learner.getByLabel("Mã lớp giáo viên đưa").fill(code.toLowerCase());
  await learner.getByRole("button", { name: "Xem lớp này" }).click();
  await expect(learner.getByRole("heading", { name: "Vào lớp Tối thứ Ba?" })).toBeVisible();
  await expect(learner.getByRole("heading", { name: "Giáo viên sẽ thấy" })).toBeVisible();
  await expect(learner.getByRole("checkbox")).toHaveCount(4);
  for (const box of await learner.getByRole("checkbox").all()) await expect(box).not.toBeChecked();
  expect(await overflow(learner)).toBeLessThanOrEqual(0);
  await learner.getByRole("button", { name: "Vào lớp này" }).click();
  await expect(learner.getByRole("heading", { name: "Tối thứ Ba" })).toBeVisible();

  // Giao bài.
  await page.getByRole("link", { name: "Giao bài" }).click();
  await page.goto(`${room}/giao?kynang=${LESSON.skill}&muc=${LESSON.level}`);
  await page.getByLabel(/Lời dặn/).fill("Làm chậm thôi");
  await page.getByRole("button", { name: `Giao bài: ${LESSON.title}` }).click();
  await expect(page.getByText("Đã giao", { exact: true })).toBeVisible();

  // Bài giao nằm ở Hôm nay, dưới phần học tiếp; làm hết bài.
  await learner.goto("/hom-nay");
  await expect(learner.getByRole("heading", { name: "Giáo viên giao" })).toBeVisible();
  await expect(learner.getByText("Lời dặn: Làm chậm thôi")).toBeVisible();
  const [board, given] = await Promise.all([learner.locator("#bang-hom-nay").boundingBox(), learner.getByRole("heading", { name: "Giáo viên giao" }).boundingBox()]);
  expect(given!.y).toBeGreaterThan(board!.y + board!.height);
  await learner.getByRole("button", { name: `Làm bài: ${LESSON.title}` }).click();
  await learner.getByRole("button", { name: "Làm câu đầu tiên" }).click();
  for (const [i, item] of LESSON.items.entries()) {
    // Cố ý sai câu đầu để giáo viên thấy.
    if (i === 0 && item.kind === "choice") await learner.getByRole("radio", { name: item.options[1], exact: true }).check(); else await answer(learner, item);
    await Promise.all([answered(learner), learner.getByRole("button", { name: "Kiểm tra" }).click()]);
    await learner.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
  }
  await expect(learner.getByText("Làm lại 1/1")).toBeVisible();
  await answer(learner, LESSON.items[0]);
  await learner.getByRole("button", { name: "Kiểm tra" }).click();
  await learner.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
  await expect(learner.getByRole("heading", { level: 1 })).toContainText("Đúng");

  await page.goto(room);
  await expect(page.locator("main")).toContainText("1 người học");
  const wrong = LESSON.items[0];
  await expect(page.locator("main")).toContainText(wrong.kind === "choice" ? (wrong.sentence ?? wrong.ask)!.split("___")[0].trim().slice(0, 25) : "");
  await page.getByRole("link", { name: /^Nguyễn Hoàng Bảo Trân/ }).click();
  await expect(page.locator("main")).toContainText("Người học chưa mở: bài nói, bài viết, ghi chú, sổ từ.");

  // Phiếu in: đề một trang, đáp án trang riêng.
  await page.goto(`/in/${LESSON.id}`);
  await expect(page.getByRole("region", { name: "Đề" })).not.toContainText("Đáp án");
  await expect(page.getByRole("region", { name: "Đáp án" })).toContainText(`Đáp án: ${LESSON.title}`);
  const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true }).catch(() => null);
  if (pdf) expect((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) ?? []).length).toBeGreaterThanOrEqual(2);

  // Người học không mở được phiếu có đáp án và trang của lớp.
  for (const path of [`/in/${LESSON.id}`, new URL(room).pathname, "/quan-ly/lop"]) { await learner.goto(path); await expect(learner).not.toHaveURL(new RegExp(path)); }

  // Rời lớp là giáo viên hết thấy.
  await learner.goto("/lop");
  await learner.getByRole("button", { name: "Rời lớp Tối thứ Ba" }).click();
  await learner.getByRole("button", { name: "Rời lớp", exact: true }).click();
  await expect(learner.getByRole("heading", { name: "Tối thứ Ba" })).toBeHidden();
  await page.goto(room);
  await expect(page.getByRole("heading", { name: "Chưa có ai vào lớp" })).toBeVisible();
});
