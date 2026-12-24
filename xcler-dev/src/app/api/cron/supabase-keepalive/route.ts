import { NextResponse } from "next/server";
import { isCronRequest } from "@/lib/cron-auth";
import { getSupabaseConfig, missingSupabaseEnv } from "@/lib/rag/env";

/**
 * Daily keep-alive for the Supabase project.
 *
 * Free Supabase projects are paused after 7 days without database activity and can be
 * removed after a long pause. Vercel Cron (see vercel.json) calls this route once a day,
 * and a GitHub Actions workflow (.github/workflows/supabase-keepalive.yml) pings Supabase
 * directly twice a day as a backup. The route runs small read queries so the project
 * always counts as active.
 *
 * Vercel sends `Authorization: Bearer <CRON_SECRET>`; any other caller gets 401.
 */
export const dynamic = "force-dynamic";

const TABLES = ["kb_documents", "leads"] as const;

export async function GET(request: Request) {
  if (!isCronRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = getSupabaseConfig();
  if (!config) {
    const missing = missingSupabaseEnv();
    console.error("Supabase keep-alive: missing env", missing);
    return NextResponse.json(
      { ok: false, error: "Supabase is not configured", missing },
      { status: 503 },
    );
  }

  const results: Record<string, number> = {};
  for (const table of TABLES) {
    try {
      const response = await fetch(`${config.url}/rest/v1/${table}?select=id&limit=1`, {
        headers: { apikey: config.serviceKey, Authorization: `Bearer ${config.serviceKey}` },
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
      });
      results[table] = response.status;
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 200);
        console.error("Supabase keep-alive failed:", table, response.status, detail);
      }
    } catch (error) {
      results[table] = 0;
      console.error("Supabase keep-alive error:", table, error);
    }
  }

  const ok = Object.values(results).some((status) => status >= 200 && status < 300);
  return NextResponse.json(
    { ok, tables: results, at: new Date().toISOString() },
    { status: ok ? 200 : 502 },
  );
}
