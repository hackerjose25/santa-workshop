import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { runWorkshop } from "@/lib/ai";

export const runtime = "nodejs";
const recent = new Map<string, number>();
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  for (const [key, value] of recent) if (now - value > 60000) recent.delete(key);
  if (now - (recent.get(ip) || 0) < 10000) return NextResponse.json({ error: "Please wait a few seconds before trying again." }, { status: 429 });
  recent.set(ip, now);
  try {
    if (Number(request.headers.get("content-length") || 0) > 5000) return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    return NextResponse.json(await runWorkshop(await request.json()));
  } catch (error) {
    recent.delete(ip);
    if (error instanceof ZodError) return NextResponse.json({ error: "Please check your recipient details and try again." }, { status: 400 });
    const message = error instanceof Error ? error.message : "Something went wrong. Please retry.";
    return NextResponse.json({ error: message }, { status: message.includes("not configured") || message.includes("key is invalid") ? 503 : 502 });
  }
}
