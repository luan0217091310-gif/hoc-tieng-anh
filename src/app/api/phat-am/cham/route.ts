import { z } from "zod";
import { fail, readBody } from "@/lib/api.ts";
import { gradeLinkingDictation, gradeSentenceStress, gradeWordStress } from "@/lib/phat-am.ts";

const schema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("noi-am"),
    id: z.string().min(1).max(60),
    text: z.string().max(400),
  }),
  z.object({
    kind: z.literal("trong-am-tu"),
    id: z.string().min(1).max(60),
    choice: z.number().int().min(0).max(8),
  }),
  z.object({
    kind: z.literal("ngu-dieu"),
    id: z.string().min(1).max(60),
    pickedIndices: z.array(z.number().int().min(0).max(30)).max(10),
    intonation: z.enum(["len", "xuong"]),
    whyChoice: z.number().int().min(0).max(2),
  }),
]);

export async function POST(request: Request) {
  const input = await readBody(request, schema);
  if (input instanceof Response) return input;
  const { body } = input;

  if (body.kind === "noi-am") {
    const res = gradeLinkingDictation(body.id, body.text);
    return res ? Response.json(res) : fail(404, "Không tìm thấy câu nối âm này.");
  }
  if (body.kind === "trong-am-tu") {
    const res = gradeWordStress(body.id, body.choice);
    return res ? Response.json(res) : fail(404, "Không tìm thấy từ trọng âm này.");
  }
  const res = gradeSentenceStress(body.id, body.pickedIndices, body.intonation, body.whyChoice);
  return res ? Response.json(res) : fail(404, "Không tìm thấy câu ngữ điệu này.");
}
