import { NextResponse } from "next/server";
import { isCronRequest } from "@/lib/cron-auth";
import { submitToIndexNow } from "@/lib/indexnow";
import { buildFullSitemap } from "@/lib/sitemapEntries";

/**
 * Submits sitemap URLs to IndexNow.
 * - Vercel Cron calls it daily (vercel.json) and the GitHub workflow calls it after each
 *   production deploy; both send `Authorization: Bearer <CRON_SECRET>`.
 * - Default: URLs whose lastmod is within the last `days` days (default 3).
 * - `?scope=all` submits every URL in the sitemaps (use after big site changes).
 */
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isCronRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const params = new URL(request.url).searchParams;
  const scope = params.get("scope") === "all" ? "all" : "recent";
  const days = Math.min(Math.max(Number(params.get("days")) || 3, 1), 90);
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;

  try {
    const entries = await buildFullSitemap();
    const urls = entries
      .filter((entry) => scope === "all" || entry.lastModified.getTime() >= cutoff)
      .map((entry) => entry.url);
    const result = await submitToIndexNow(urls);
    return NextResponse.json({ scope, days, ...result }, { status: result.ok ? 200 : 502 });
  } catch (error) {
    console.error("IndexNow route error:", error);
    return NextResponse.json({ ok: false, error: "Submission failed" }, { status: 502 });
  }
}
