import { z } from "zod";
import { CORE_VERBS } from "@content/the-cum-nhom.ts";
import { fail, readBody } from "@/lib/api.ts";
import { gradeVerbChoice, gradeWordForm } from "@/lib/the-cum.ts";

const schema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("dong-tu"),
    qid: z.string().min(1).max(32),
    verb: z.enum(CORE_VERBS),
  }),
  z.object({
    kind: z.literal("dang-tu"),
    qid: z.string().min(1).max(32),
    choiceIndex: z.number().int().min(0).max(3),
  }),
]);

export async function POST(request: Request) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const { user, body } = input;
  if (body.kind === "dong-tu") {
    const result = await gradeVerbChoice(user.id, body.qid, body.verb);
    return result ? Response.json(result) : fail(404, "Không tìm thấy câu hỏi này.");
  }
  const result = await gradeWordForm(user.id, body.qid, body.choiceIndex);
  return result ? Response.json(result) : fail(404, "Không tìm thấy câu hỏi này.");
}
