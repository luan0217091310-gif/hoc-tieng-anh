"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { LEVELS, SKILLS, TOPICS } from "@content/types.ts";
import { deleteDraft, draftWithAi, getLesson, giveTemporaryPassword, isStatus, requireAdmin, saveLesson, setRole, setStatus } from "./admin.ts";
import { AiError } from "./ai.ts";
import { changePassword, requireUser, signIn, signOut, signUp } from "./auth.ts";
import { checkLesson, lessonSchema } from "./content-schema.ts";
import { EXAM_MODES, EXAM_SETS } from "./exam.ts";
import { startExam } from "./exam-store.ts";
import { GOALS, TOEIC_TARGETS, type Goal } from "./labels.ts";
import { findSet, isMode, restart } from "./practice.ts";
import { getProfile, postponePlacement, saveGoal, startDrill, startFromZero, startLesson, startPlacement, startReview } from "./study.ts";
import { PLAYS, type Play } from "./labels.ts";
import { addDeck, removeWord } from "./vocab.ts";
import { removeSentence } from "./dat-cau.ts";
import { removeDiary } from "./nhat-ky.ts";
import { assign, closeClass, createClass, joinClass, leaveClass, removeMember, setShare, SHARES, unassign } from "./lop.ts";
import { MINE, openPlay } from "./word-play.ts";

export type FormState = { error?: string; done?: string; username?: string; name?: string };

const username = z.string().trim().toLowerCase().regex(/^[a-z0-9_.]{3,24}$/, "Tên đăng nhập dài 3 đến 24 ký tự, chỉ gồm chữ không dấu, số, dấu chấm và gạch dưới.");
const password = z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự.").max(200, "Mật khẩu dài quá 200 ký tự.");
const text = (form: FormData, key: string) => String(form.get(key) ?? "");

export async function signUpAction(_: FormState, form: FormData): Promise<FormState> {
  const keep = { username: text(form, "username"), name: text(form, "name") };
  const input = z.object({ name: z.string().trim().min(1, "Bạn cho biết tên để trang gọi bạn nhé.").max(40, "Tên dài quá 40 ký tự."), username, password })
    .safeParse({ ...keep, password: text(form, "password") });
  if (!input.success) return { ...keep, error: input.error.issues[0].message };
  const error = await signUp(input.data.username, input.data.name, input.data.password);
  if (error) return { ...keep, error };
  redirect("/bat-dau");
}

export async function signInAction(_: FormState, form: FormData): Promise<FormState> {
  const keep = { username: text(form, "username") };
  const name = username.safeParse(keep.username);
  const error = name.success ? await signIn(name.data, text(form, "password").slice(0, 200)) : "Tên đăng nhập hoặc mật khẩu chưa đúng.";
  if (error) return { ...keep, error };
  redirect("/hom-nay");
}

export async function signOutAction() {
  await signOut();
  redirect("/");
}

export async function changePasswordAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const next = password.safeParse(text(form, "next"));
  if (!next.success) return { error: next.error.issues[0].message };
  const error = await changePassword(user.id, text(form, "current").slice(0, 200), next.data);
  return error ? { error } : { done: "Đã đổi mật khẩu. Các thiết bị khác sẽ phải đăng nhập lại." };
}

export async function saveGoalAction(form: FormData) {
  const user = await requireUser();
  const isNew = !(await getProfile(user.id));
  const goal = text(form, "goal") as Goal;
  const toeic = Number(text(form, "toeic"));
  await saveGoal(user.id, goal in GOALS ? goal : "giao-tiep", TOEIC_TARGETS.find((t) => t === toeic) ?? null,
    TOPICS.filter((t) => form.getAll("topics").includes(t)));
  redirect(isNew ? "/xep-trinh-do" : "/hom-nay");
}

export async function startLessonAction(form: FormData) {
  const user = await requireUser();
  const id = await startLesson(user.id, text(form, "lesson"));
  redirect(id ? `/hoc/${id}` : "/tu-chon");
}

export async function startReviewAction() {
  const user = await requireUser();
  const id = await startReview(user.id);
  redirect(id ? `/hoc/${id}` : "/on-lai");
}

export async function startDrillAction(form: FormData) {
  const user = await requireUser();
  const id = await startDrill(user.id, text(form, "focus"));
  redirect(id ? `/hoc/${id}` : "/so-loi");
}

const skillOf = (form: FormData) => z.enum(SKILLS).parse(form.get("skill"));

export async function startPlacementAction(form: FormData) {
  const user = await requireUser();
  if (!(await getProfile(user.id))) redirect("/bat-dau");
  redirect(`/hoc/${await startPlacement(user.id, skillOf(form))}`);
}

export async function postponePlacementAction(form: FormData) {
  const user = await requireUser();
  await postponePlacement(user.id, skillOf(form));
  redirect("/xep-trinh-do");
}

export async function startFromZeroAction() {
  const user = await requireUser();
  if (!(await getProfile(user.id))) redirect("/bat-dau");
  await startFromZero(user.id);
  redirect("/hom-nay");
}

/* ---------- Từ vựng, thi thử ---------- */

export async function addDeckAction(form: FormData) {
  const user = await requireUser();
  await addDeck(user.id, text(form, "deck"));
  revalidatePath("/tu-vung", "layout");
}

export async function startPlayAction(form: FormData) {
  const user = await requireUser();
  const set = text(form, "set");
  const play = z.enum(Object.keys(PLAYS) as [Play, ...Play[]]).parse(form.get("play"));
  const round = await openPlay(user.id, set, z.coerce.number().int().min(0).max(99).parse(form.get("part")), play);
  redirect(round ? "/choi-tu" : set === MINE ? "/tu-vung/cua-toi" : "/tu-vung");
}

export async function removeWordAction(form: FormData) {
  const user = await requireUser();
  await removeWord(user.id, text(form, "word"));
  revalidatePath("/on-lai", "layout");
  revalidatePath("/tu-vung", "layout");
}

export async function removeSentenceAction(form: FormData) {
  const user = await requireUser();
  await removeSentence(user.id, text(form, "word"));
  revalidatePath("/tu-vung", "layout");
}

export async function removeDiaryAction(form: FormData) {
  const user = await requireUser();
  await removeDiary(user.id, text(form, "id"));
  revalidatePath("/nhat-ky");
}

export async function startExamAction(form: FormData) {
  const user = await requireUser();
  const rawMode = form.get("mode");
  const mode = rawMode ? z.enum(EXAM_MODES).parse(rawMode) : "that";
  redirect(`/thi/${await startExam(user.id, z.enum(EXAM_SETS).parse(form.get("set")), mode)}`);
}

/* ---------- Lớp học, phía người học ---------- */

const shareOf = (form: FormData) => SHARES.filter((s) => form.getAll("share").includes(s));

export async function joinClassAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const joined = await joinClass(user.id, text(form, "code"), shareOf(form));
  if ("error" in joined) return { error: joined.error };
  redirect("/lop");
}

export async function leaveClassAction(form: FormData) {
  const user = await requireUser();
  await leaveClass(user.id, text(form, "class"));
  revalidatePath("/lop");
}

export async function setShareAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const share = shareOf(form);
  await setShare(user.id, text(form, "class"), share);
  revalidatePath("/lop");
  return { done: share.length ? "Đã lưu. Giáo viên thấy thêm những thứ bạn vừa bật." : "Đã lưu. Giáo viên không xem được thứ nào trong bốn thứ này." };
}

/* ---------- Lớp học, phía người dạy ---------- */

export async function createClassAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireAdmin();
  const name = z.string().trim().min(1, "Bạn đặt tên cho lớp nhé.").max(60, "Tên lớp dài quá 60 ký tự.").safeParse(text(form, "name"));
  if (!name.success) return { name: text(form, "name"), error: name.error.issues[0].message };
  redirect(`/quan-ly/lop/${await createClass(user.id, name.data)}`);
}

export async function closeClassAction(form: FormData) {
  const user = await requireAdmin();
  await closeClass(user.id, text(form, "class"));
  redirect("/quan-ly/lop");
}

export async function removeMemberAction(form: FormData) {
  const user = await requireAdmin();
  await removeMember(user.id, text(form, "class"), text(form, "user"));
  redirect(`/quan-ly/lop/${encodeURIComponent(text(form, "class"))}`);
}

/** Cả danh sách bài là một biểu mẫu, nút nào bấm thì gửi mã bài của nút đó. */
export async function assignAction(form: FormData) {
  const user = await requireAdmin();
  const due = z.iso.date().safeParse(form.get("due"));
  await assign(user.id, text(form, "class"), text(form, "lesson"), due.success ? due.data : null, text(form, "note").trim().slice(0, 200));
  revalidatePath(`/quan-ly/lop/${text(form, "class")}`, "layout");
}

export async function unassignAction(form: FormData) {
  const user = await requireAdmin();
  await unassign(user.id, text(form, "class"), text(form, "assignment"));
  revalidatePath(`/quan-ly/lop/${text(form, "class")}`, "layout");
}

/* ---------- Quản lý ---------- */

export type SaveResult = { id: string; itemIds: string[]; problems?: undefined } | { id?: undefined; problems: string[] };

export async function saveLessonAction(id: string | null, raw: unknown): Promise<SaveResult> {
  await requireAdmin();
  const input = lessonSchema.safeParse(raw);
  if (!input.success) return { problems: [...new Set(input.error.issues.slice(0, 6).map((i) => {
    const at = i.path.indexOf("items");
    return `${at >= 0 && typeof i.path[at + 1] === "number" ? `Câu ${Number(i.path[at + 1]) + 1}: ` : ""}${i.message}`;
  }))] };
  const problems = checkLesson(input.data);
  if (problems.length) return { problems };
  const saved = await saveLesson(id, input.data);
  const itemIds = (await getLesson(saved))?.lesson.items.map((i) => i.id!).filter(Boolean) ?? [];
  revalidatePath("/quan-ly", "layout");
  return { id: saved, itemIds };
}

export async function setStatusAction(form: FormData) {
  await requireAdmin();
  const status = form.get("status");
  if (isStatus(status)) await setStatus(text(form, "lesson"), status);
  revalidatePath("/quan-ly", "layout");
}

export async function deleteDraftAction(form: FormData) {
  await requireAdmin();
  await deleteDraft(text(form, "lesson"));
  redirect("/quan-ly?loc=draft");
}

export async function previewLessonAction(form: FormData) {
  const user = await requireAdmin();
  const id = await startLesson(user.id, text(form, "lesson"), "preview");
  redirect(id ? `/hoc/${id}` : "/quan-ly");
}

export async function draftLessonAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireAdmin();
  const pick = z.object({ skill: z.enum(SKILLS), level: z.enum(LEVELS), topic: z.enum(TOPICS) }).safeParse(Object.fromEntries(form));
  if (!pick.success) return { error: "Bạn chọn đủ kỹ năng, trình độ và chủ đề nhé." };
  let id: string;
  try {
    id = await draftWithAi(user.id, pick.data.skill, pick.data.level, pick.data.topic, text(form, "wish").slice(0, 500));
  } catch (error) {
    if (error instanceof AiError) return { error: error.message };
    throw error;
  }
  redirect(`/quan-ly/bai/${id}`);
}

export async function setRoleAction(form: FormData) {
  await requireAdmin();
  await setRole(text(form, "user"), form.get("role") === "admin" ? "admin" : "learner");
  revalidatePath("/quan-ly/nguoi-hoc");
}

export async function temporaryPasswordAction(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  return { done: await giveTemporaryPassword(text(form, "user")) };
}

export async function restartPracticeAction(form: FormData) {
  const user = await requireUser();
  const set = findSet(text(form, "set"));
  const mode = text(form, "mode");
  if (!set || !isMode(mode)) redirect("/nghe-noi");
  await restart(user.id, set.id, mode);
  redirect(`/nghe-noi/${set.id}/${mode}`);
}
