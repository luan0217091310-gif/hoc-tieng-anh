import { z } from "zod";
import { questions } from "@content/phan-xa.ts";
import { fail, readBody } from "@/lib/api.ts";
import type { Feedback } from "@/lib/fluency.ts";

// Trình duyệt chỉ báo đã thu bao lâu hoặc gõ bao nhiêu ký tự. Không nhận bản thu hay nội dung gõ.
const schema = z.union([
  z.strictObject({ id: z.string().max(50), seconds: z.number().positive() }),
  z.strictObject({ id: z.string().max(50), letters: z.number().int().min(1).max(4000) }),
]);

export async function POST(request: Request) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const q = questions.find((item) => item.id === input.body.id);
  if (!q) return fail(404, "Không tìm thấy câu hỏi này.");
  return Response.json({ question: q.prompt[1], examples: q.examples, more: q.more } satisfies Feedback);
}
