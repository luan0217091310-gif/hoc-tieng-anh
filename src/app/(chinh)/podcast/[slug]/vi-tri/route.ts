import { requireLearner } from "@/lib/page.ts";
import { remember } from "../../store.ts";

export async function POST(request: Request, { params }: RouteContext<"/podcast/[slug]/vi-tri">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 415 });
  const seconds: unknown = await request.json().catch(() => null);
  const ok = typeof seconds === "number" && await remember(user.id, slug, seconds);
  return new Response(null, { status: ok ? 204 : 400 });
}
