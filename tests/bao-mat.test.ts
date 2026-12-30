import { beforeAll, beforeEach, expect, it, vi } from "vitest";
import { lessons } from "@content/index.ts";
import { one, run } from "@/lib/db.ts";
import { getExam, getExamResult, gradeExam, saveExam, startExam } from "@/lib/exam-store.ts";
import {
  getOpen, getStudy, reviewDraft, saveDraft, startLesson, submitAnswer, talkOn,
} from "@/lib/study.ts";
import { answerCard, hasWord, removeWord, saveWord } from "@/lib/vocab.ts";
import { itemOf, newUser, useTempDb } from "./may-thu.ts";

// Giả lập tối thiểu cookie/header/redirect của Next.js để chạy thẳng auth, api, actions trên SQLite thật.
const state = vi.hoisted(() => ({
  cookies: new Map<string, string>(),
  headers: new Map<string, string>(),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (state.cookies.has(name) ? { value: state.cookies.get(name)! } : undefined),
    set: (name: string, value: string) => { state.cookies.set(name, value); },
    delete: (name: string) => { state.cookies.delete(name); },
  }),
  headers: async () => ({
    get: (name: string) => state.headers.get(name.toLowerCase()) ?? null,
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: (to: string): never => { throw new Error(`REDIRECT:${to}`); },
}));

vi.mock("next/cache", () => ({
  revalidatePath: () => {},
}));

useTempDb();

let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => {
  state.cookies.clear();
  state.headers.clear();
  delete process.env.TRUST_PROXY;
  delete process.env.VERCEL;
  delete process.env.SIGNUP_LIMIT;
  delete process.env.API_LIMIT_PER_MIN;
  await run("DELETE FROM login_attempts");
  user = await newUser();
});

const req = (headers: Record<string, string>, body: unknown = { ok: true }) =>
  new Request("http://localhost:3000/api/thu", {
    method: "POST",
    headers: { "content-type": "application/json", host: "localhost:3000", ...headers },
    body: JSON.stringify(body),
  });

/* ---------- 1. Kiểm tra Origin & tốc độ gọi API ---------- */

it("Origin: null hoặc sai định dạng phải trả 403, không văng lỗi 500", async () => {
  const { z } = await import("zod");
  const { readBody } = await import("@/lib/api.ts");
  for (const origin of ["null", "linh-tinh", "https://trang-khac.example", "javascript://localhost:3000"]) {
    const res = await readBody(req({ origin }), z.object({ ok: z.boolean() }));
    expect(res, origin).toBeInstanceOf(Response);
    expect((res as Response).status, origin).toBe(403);
  }
  const crossSite = await readBody(req({ "sec-fetch-site": "cross-site" }), z.object({ ok: z.boolean() }));
  expect(crossSite).toBeInstanceOf(Response);
  expect((crossSite as Response).status).toBe(403);
});

it("gọi API quá nhanh từ một tài khoản bị chặn bằng 429", async () => {
  const { z } = await import("zod");
  const { signUp } = await import("@/lib/auth.ts");
  const { readBody } = await import("@/lib/api.ts");
  process.env.API_LIMIT_PER_MIN = "5";
  expect(await signUp("nguoi_api", "Người thử", "mat-khau-123")).toBeNull();
  for (let i = 0; i < 5; i++) {
    const r = await readBody(req({ origin: "http://localhost:3000" }), z.object({ ok: z.boolean() }));
    expect(r).not.toBeInstanceOf(Response);
  }
  const blocked = await readBody(req({ origin: "http://localhost:3000" }), z.object({ ok: z.boolean() }));
  expect(blocked).toBeInstanceOf(Response);
  expect((blocked as Response).status).toBe(429);
});

/* ---------- 2. Đăng nhập, đăng ký, chống khóa oan, chống thử rải và dọn rác ---------- */

it("người lạ thử sai mật khẩu 8 lần không khóa oan chủ tài khoản từ máy khác", async () => {
  const { signIn, signUp } = await import("@/lib/auth.ts");
  process.env.TRUST_PROXY = "1";
  state.headers.set("x-real-ip", "198.51.100.10");
  expect(await signUp("chu_tai_khoan", "Chủ tài khoản", "mat-khau-dung")).toBeNull();
  state.cookies.clear();

  // Người lạ ở IP khác thử sai 8 lần.
  state.headers.set("x-real-ip", "203.0.113.99");
  for (let i = 0; i < 8; i++) expect(await signIn("chu_tai_khoan", "sai-roi-123")).toBeTruthy();
  expect(await signIn("chu_tai_khoan", "mat-khau-dung")).toMatch(/chờ/i);

  // Chủ tài khoản ở IP của mình vẫn đăng nhập bình thường.
  state.headers.set("x-real-ip", "198.51.100.10");
  expect(await signIn("chu_tai_khoan", "mat-khau-dung")).toBeNull();
});

it("thử một mật khẩu trên nhiều tài khoản từ cùng một IP vẫn bị chặn (password spraying)", async () => {
  const { signIn, signUp } = await import("@/lib/auth.ts");
  process.env.TRUST_PROXY = "1";
  state.headers.set("x-real-ip", "203.0.113.50");
  expect(await signUp("tai_khoan_phu", "Phụ", "mat-khau-phu")).toBeNull();
  state.cookies.clear();

  for (let i = 0; i < 19; i++) expect(await signIn(`nan_nhan_${i}`, "12345678")).toBeTruthy();
  // Đăng nhập thành công vào tài khoản phụ không được xóa bộ đếm thử rải theo IP.
  expect(await signIn("tai_khoan_phu", "mat-khau-phu")).toBeNull();
  state.cookies.clear();
  expect(await signIn("nan_nhan_19", "12345678")).toBeTruthy();
  // Lần thứ 21 trên một tài khoản mới hoàn toàn phải bị chặn ngay theo IP.
  expect(await signIn("nan_nhan_moi", "12345678")).toMatch(/chờ|quá nhiều/i);
});

it("phiên hết hạn hoặc đã đăng xuất bị từ chối; đổi mật khẩu chặn thử sai liên tục", async () => {
  const { changePassword, currentUser, signOut, signUp } = await import("@/lib/auth.ts");
  expect(await signUp("phien_thu", "Phiên", "mat-khau-cu")).toBeNull();
  const me = (await currentUser())!;
  expect(me.username).toBe("phien_thu");

  // Thử sai mật khẩu hiện tại 8 lần -> bị chặn.
  for (let i = 0; i < 8; i++) expect(await changePassword(me.id, "sai-mat-khau", "mat-khau-moi")).toMatch(/chưa đúng/);
  expect(await changePassword(me.id, "mat-khau-cu", "mat-khau-moi")).toMatch(/chờ/);

  // Hết thời gian chặn thì đổi thành công và cắt phiên cũ.
  await run("DELETE FROM login_attempts WHERE key = ?", [`pw:${me.id}`]);
  const oldCookie = state.cookies.get("phien")!;
  expect(await changePassword(me.id, "mat-khau-cu", "mat-khau-moi")).toBeNull();
  const newCookie = state.cookies.get("phien")!;
  expect(newCookie).not.toBe(oldCookie);
  state.cookies.set("phien", oldCookie);
  expect(await currentUser()).toBeNull();

  // Đăng xuất xóa hẳn phiên trong DB.
  state.cookies.set("phien", newCookie);
  await signOut();
  state.cookies.set("phien", newCookie);
  expect(await currentUser()).toBeNull();
});

it("không tin x-forwarded-for giả khi chưa bật TRUST_PROXY", async () => {
  const { signIn, signUp } = await import("@/lib/auth.ts");
  expect(await signUp("khoa_lan", "Người học", "mat-khau-123")).toBeNull();
  state.cookies.clear();
  for (let i = 0; i < 8; i++) {
    state.headers.set("x-forwarded-for", `10.0.0.${i + 1}`);
    expect(await signIn("khoa_lan", "sai-mat-khau")).toBeTruthy();
  }
  state.headers.set("x-forwarded-for", "10.0.0.99");
  expect(await signIn("khoa_lan", "mat-khau-123")).toMatch(/chờ/i);
});

it("chưa cấu hình proxy thì không khóa oan cả trang khi có người thử sai 20 tên khác hoặc 11 người đăng ký", async () => {
  const { signIn, signUp } = await import("@/lib/auth.ts");
  expect(await signUp("chu_khong_proxy", "Chủ", "mat-khau-dung")).toBeNull();
  state.cookies.clear();

  // Gõ sai 20 tên bất kỳ không được khóa chủ tài khoản khác khi không có proxy.
  for (let i = 0; i < 20; i++) expect(await signIn(`la_${i}`, "sai-mat-khau")).toBeTruthy();
  expect(await signIn("chu_khong_proxy", "mat-khau-dung")).toBeNull();
  state.cookies.clear();

  // 11 người đăng ký khác nhau khi không biết IP thật không bị chặn chung.
  for (let i = 0; i < 11; i++) {
    state.cookies.clear();
    expect(await signUp(`nguoi_moi_${i}`, "Học viên", "mat-khau-123"), `lượt ${i}`).toBeNull();
  }
});

it("TRUST_PROXY=1 đọc phần tử cuối của x-forwarded-for trước, không cho lách bằng x-real-ip giả", async () => {
  const { signIn, signUp } = await import("@/lib/auth.ts");
  process.env.TRUST_PROXY = "1";
  state.headers.set("x-forwarded-for", "198.51.100.1");
  expect(await signUp("muc_tieu_xff", "Mục tiêu", "mat-khau-dung")).toBeNull();
  state.cookies.clear();

  // Đổi x-real-ip và IP đầu trong x-forwarded-for mỗi lần, giữ nguyên IP cuối do proxy gắn.
  for (let i = 0; i < 8; i++) {
    state.headers.set("x-real-ip", `10.0.0.${i + 1}`);
    state.headers.set("x-forwarded-for", `10.1.0.${i + 1}, 203.0.113.5`);
    expect(await signIn("muc_tieu_xff", "sai-mat-khau")).toBeTruthy();
  }
  state.headers.set("x-real-ip", "10.0.0.99");
  state.headers.set("x-forwarded-for", "10.1.0.99, 203.0.113.5");
  expect(await signIn("muc_tieu_xff", "mat-khau-dung")).toMatch(/chờ/i);
});

it("giới hạn số lần đăng ký trong một giờ và không trừ lượt khi chỉ bị trùng tên", async () => {
  const { signUp } = await import("@/lib/auth.ts");
  process.env.TRUST_PROXY = "1";
  state.headers.set("x-forwarded-for", "203.0.113.77");
  expect(await signUp("ten_da_co", "Người 0", "mat-khau-123")).toBeNull();
  // Thử 10 lần trùng tên không làm cạn lượt đăng ký.
  for (let i = 0; i < 10; i++) {
    state.cookies.clear();
    expect(await signUp("ten_da_co", "Trùng", "mat-khau-123")).toMatch(/đã có người dùng/);
  }
  // Còn 9 lượt tạo tài khoản thật nữa (tổng đủ 10 tài khoản).
  for (let i = 1; i < 10; i++) {
    state.cookies.clear();
    expect(await signUp(`spam_reg_${i}`, "Spam", "mat-khau-123"), `tạo ${i}`).toBeNull();
  }
  state.cookies.clear();
  expect(await signUp("spam_reg_10", "Spam", "mat-khau-123")).toMatch(/chờ|quá nhiều/i);
  expect(await one("SELECT 1 FROM users WHERE username = 'spam_reg_10'")).toBeUndefined();
});

it("tự dọn phiên hết hạn và số lần thử cũ, giữ lại dòng còn hạn", async () => {
  const { signUp } = await import("@/lib/auth.ts");
  const now = Date.now();
  await run("INSERT INTO sessions VALUES ('het-han', ?, ?)", [user, now - 1000]);
  await run("INSERT INTO sessions VALUES ('con-han', ?, ?)", [user, now + 60_000]);
  await run("INSERT INTO login_attempts VALUES ('cu', 5, ?)", [now - 1000]);
  await run("INSERT INTO login_attempts VALUES ('moi', 2, ?)", [now + 60_000]);

  expect(await signUp("don_rac_user", "Dọn rác", "mat-khau-123")).toBeNull();

  expect(await one("SELECT 1 FROM sessions WHERE token_hash = 'het-han'")).toBeUndefined();
  expect(await one("SELECT 1 FROM sessions WHERE token_hash = 'con-han'")).toBeDefined();
  expect(await one("SELECT 1 FROM login_attempts WHERE key = 'cu'")).toBeUndefined();
  expect(await one("SELECT 1 FROM login_attempts WHERE key = 'moi'")).toBeDefined();
});

/* ---------- 3. Cô lập dữ liệu người khác & quyền quản lý ---------- */

it("không mở, sửa, nộp hay xem dữ liệu học, thi, từ vựng của người khác", async () => {
  const victim = await newUser();
  const attacker = await newUser();

  // Lượt học
  const studyId = (await startLesson(victim, "tu-a2-1"))!;
  expect(await getStudy(attacker, studyId)).toBeNull();
  expect(await submitAnswer(attacker, studyId, { position: 0, answer: { type: "unknown" } })).toBe("missing");
  expect(await saveDraft(attacker, studyId, 0, "hack")).toBe(false);
  expect(await reviewDraft(attacker, studyId, 0, "hack")).toBeNull();
  expect(await talkOn(attacker, studyId, 0, "hack", true)).toBeNull();

  // Bài thi
  const examId = await startExam(victim, "de-ngan");
  expect(await getExam(attacker, examId)).toBeNull();
  expect(await saveExam(attacker, examId, { step: 0, left: 0, over: false, answers: {}, finish: true })).toBeNull();
  expect(await gradeExam(attacker, examId)).toMatch(/Không tìm thấy/);
  expect(await getExamResult(victim, examId)).toBeNull(); // chưa nộp cũng không xem được đáp án
  await saveExam(victim, examId, { step: 0, left: 0, over: false, answers: {}, finish: true });
  expect(await getExamResult(attacker, examId)).toBeNull();

  // Từ đã lưu
  expect(await saveWord(victim, "receipt", "Keep your receipt.")).toBe(true);
  expect(await hasWord(attacker, "receipt")).toBe(false);
  expect(await answerCard(attacker, "receipt", true)).toBeNull();
  await removeWord(attacker, "receipt");
  expect(await hasWord(victim, "receipt")).toBe(true);
});

it("người học không mở được bài thuộc bộ đề thi thử bằng lối học thường", async () => {
  const examLesson = lessons.find((l) => l.set === "de-1")!;
  expect(await startLesson(user, examLesson.id, "lesson")).toBeNull();
  // Người quản lý xem thử vẫn mở được.
  expect(await startLesson(user, examLesson.id, "preview")).not.toBeNull();
});

it("tài khoản người học gọi mọi việc của quản lý đều bị chặn", async () => {
  const { signUp } = await import("@/lib/auth.ts");
  const { deleteDraftAction, saveLessonAction, setRoleAction, setStatusAction, temporaryPasswordAction } = await import("@/lib/actions.ts");
  // Đảm bảo đã có ít nhất một admin nên tài khoản mới là learner.
  await run("UPDATE users SET role = 'admin' WHERE id = ?", [user]);
  expect(await signUp("nguoi_hoc_thu", "Người học", "mat-khau-123")).toBeNull();
  const learner = (await one<{ id: string; role: string }>("SELECT id, role FROM users WHERE username = 'nguoi_hoc_thu'"))!;
  expect(learner.role).toBe("learner");

  const form = (obj: Record<string, string>) => {
    const f = new FormData();
    for (const [k, v] of Object.entries(obj)) f.set(k, v);
    return f;
  };
  await expect(saveLessonAction(null, {})).rejects.toThrow("REDIRECT:/hom-nay");
  await expect(setStatusAction(form({ lesson: "tu-a2-1", status: "hidden" }))).rejects.toThrow("REDIRECT:/hom-nay");
  await expect(deleteDraftAction(form({ lesson: "tu-a2-1" }))).rejects.toThrow("REDIRECT:/hom-nay");
  await expect(setRoleAction(form({ user: learner.id, role: "admin" }))).rejects.toThrow("REDIRECT:/hom-nay");
  await expect(temporaryPasswordAction({}, form({ user }))).rejects.toThrow("REDIRECT:/hom-nay");

  // Không có dữ liệu nào bị thay đổi.
  expect((await one<{ role: string }>("SELECT role FROM users WHERE id = ?", [learner.id]))!.role).toBe("learner");
  expect((await one<{ status: string }>("SELECT status FROM lessons WHERE id = 'tu-a2-1'"))!.status).toBe("published");
});

/* ---------- 4. Không lọt đáp án, lời thoại hay bài mẫu trước khi trả lời ---------- */

it("đề thi Nói và Viết không làm lộ bài mẫu, giải thích hay chữ nhận biết trước khi nộp", async () => {
  for (const set of ["de-ngan", "noi-1", "noi-2", "viet-1", "viet-2"] as const) {
    const id = await startExam(user, set);
    const exam = await getExam(user, id);
    if (!exam || exam === "done") throw new Error(set);
    const raw = JSON.stringify(exam);
    expect(raw, set).not.toMatch(/"(explain|transcript|correctIndex|model|any)":/);
    expect(exam.answers).toEqual({});
    for (const step of exam.steps) {
      for (const group of step.groups) {
        for (const shown of group.items) {
          const item = itemOf(shown.key);
          if ("model" in item) expect(raw, shown.key).not.toContain(item.model.slice(0, 30));
          if (item.kind === "hear") expect(raw, shown.key).not.toContain(item.options[0]);
        }
      }
    }
  }
});
