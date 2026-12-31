import { z } from "zod";
import { WORD_FORM_POS } from "@content/the-cum-nhom.ts";
import { fail, readBody } from "@/lib/api.ts";
import { saveCollocationsToWords, saveFamilyToWords } from "@/lib/the-cum.ts";

const schema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("cum"),
    ids: z.array(z.string().min(1).max(40)).min(1).max(40),
  }),
  z.object({
    kind: z.literal("ho-tu"),
    familyId: z.string().min(1).max(32),
    pos: z.enum(WORD_FORM_POS).optional(),
  }),
]);

export async function POST(request: Request) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const { user, body } = input;
  if (body.kind === "cum") {
    const res = await saveCollocationsToWords(user.id, body.ids);
    return res.savedCount ? Response.json(res) : fail(404, "Không tìm thấy cụm từ cần lưu.");
  }
  const res = await saveFamilyToWords(user.id, body.familyId, body.pos);
  return res ? Response.json(res) : fail(404, "Không tìm thấy họ từ cần lưu.");
}
