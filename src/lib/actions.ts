"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { SKILLS, TOPICS } from "@content/types.ts";
import { changePassword, requireUser, signIn, signOut, signUp } from "./auth.ts";
import { GOALS, TOEIC_TARGETS, type Goal } from "./labels.ts";
import { getProfile, postponePlacement, saveGoal, startLesson, startPlacement, startReview } from "./study.ts";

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
