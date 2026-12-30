import { requireLearner } from "@/lib/page.ts";
import { videoProgress } from "@/lib/video-store.ts";

export async function POST(request: Request, { params }: RouteContext<"/video/[slug]/vi-tri">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 415 });
  const seconds: unknown = await request.json().catch(() => null);
  const ok = typeof seconds === "number" && await videoProgress.remember(user.id, slug, seconds);
  return new Response(null, { status: ok ? 204 : 400 });
}
