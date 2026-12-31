import { checkRate, fail } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { getLessons } from "@/lib/study.ts";
import { search } from "@/lib/tim.ts";

/** Tìm nhanh trong toàn trang. Chỉ đọc nội dung công khai với người học, không có đáp án. */
export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại nhé.");
  const limited = checkRate(user.id);
  if (limited) return limited;
  const lessons = (await getLessons()).filter((l) => !l.part);
  return Response.json({ hits: search(new URL(request.url).searchParams.get("q") ?? "", lessons) });
}
