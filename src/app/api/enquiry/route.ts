import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema, enquirySchema } from "@/lib/schema";

const body = z.union([enquirySchema, contactSchema]);
// In-memory limit, per server instance. Enough to stop casual abuse; add a shared store if spam becomes a problem.
const hits = new Map<string, number[]>();
const LIMIT = 6, WINDOW = 10 * 60_000;
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ delivered: false, error: "rate_limited" }, { status: 429 });
  const raw = await req.text();
  if (raw.length > 20_000) return NextResponse.json({ delivered: false, error: "too_large" }, { status: 413 });
  let json: unknown;
  try { json = JSON.parse(raw); } catch { return NextResponse.json({ delivered: false, error: "bad_json" }, { status: 400 }); }
  if (json && typeof json === "object" && "website" in json && json.website) return NextResponse.json({ delivered: false, error: "rejected" }, { status: 400 });
  const parsed = body.safeParse(json);
  if (!parsed.success) return NextResponse.json({ delivered: false, error: "invalid" }, { status: 422 });

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return NextResponse.json({ delivered: false, error: "no_webhook" });
  const { website: _, ...data } = parsed.data;
  void _;
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, receivedAt: new Date().toISOString() }), signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
    return NextResponse.json({ delivered: true });
  } catch (e) {
    console.error("Enquiry webhook failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ delivered: false, error: "webhook_failed" });
  }
}
