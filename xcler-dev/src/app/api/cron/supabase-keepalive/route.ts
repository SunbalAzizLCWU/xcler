import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";

/**
 * Daily keep-alive for the Supabase project.
 *
 * Free Supabase projects are paused after 7 days without database activity and can be
 * removed after a long pause. Vercel Cron (see vercel.json) calls this route once a day,
 * and the route runs a tiny read query so the project always counts as active.
 *
 * Vercel sends `Authorization: Bearer <CRON_SECRET>`; any other caller gets 401.
 */
export const dynamic = "force-dynamic";

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key =
    process.env.SUPABASE_SERVICE_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) {
    return NextResponse.json({ ok: false, error: "Supabase is not configured" }, { status: 503 });
  }

  try {
    const response = await fetch(`${url}/rest/v1/kb_documents?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 200);
      console.error("Supabase keep-alive failed:", response.status, detail);
      return NextResponse.json({ ok: false, status: response.status }, { status: 502 });
    }
    return NextResponse.json({ ok: true, at: new Date().toISOString() });
  } catch (error) {
    console.error("Supabase keep-alive error:", error);
    return NextResponse.json({ ok: false, error: "Request failed" }, { status: 502 });
  }
}
