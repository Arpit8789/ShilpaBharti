import { NextResponse } from "next/server";

const TYPES = new Set(["contact", "custom", "story", "design"]);
const hits = new Map<string, { n: number; t: number }>();

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60_000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n += 1;
  return h.n > 8;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });

  let body: { type?: string; payload?: Record<string, unknown>; message?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 }); }

  const { type, payload, message } = body;
  if (!type || !TYPES.has(type) || typeof message !== "string" || message.length > 8000 || !payload || typeof payload !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid enquiry" }, { status: 422 });
  }

  const record = { type, payload, message, receivedAt: new Date().toISOString() };
  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(record), signal: AbortSignal.timeout(5000) });
    } catch {
      return NextResponse.json({ ok: true, forwarded: false });
    }
  }
  return NextResponse.json({ ok: true, forwarded: !!hook });
}
