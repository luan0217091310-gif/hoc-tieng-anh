import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { gradeClinicFix, gradeClinicPractice } from "@/lib/sua-loi.ts";

const schema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("sua"),
    id: z.string().min(1).max(60),
    pickedIndex: z.number().int().min(0).max(30).nullable(),
    text: z.string().max(400),
  }),
  z.object({
    kind: z.literal("viet"),
    id: z.string().min(1).max(60),
    text: z.string().max(400),
  }),
]);

export async function POST(request: Request) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const { user, body } = input;

  if (body.kind === "sua") {
    const res = await gradeClinicFix(user.id, body.id, body.pickedIndex, body.text);
    return res ? Response.json(res) : fail(404, "Không tìm thấy câu sửa lỗi này.");
  }

  const res = gradeClinicPractice(body.id, body.text);
  return res ? Response.json(res) : fail(404, "Không tìm thấy câu tự viết này.");
}
