import { NextResponse } from "next/server";
import { isCronRequest } from "@/lib/cron-auth";
import { submitToIndexNow } from "@/lib/indexnow";
import { BASE_URL, buildFullSitemap } from "@/lib/sitemapEntries";

/**
 * Submits sitemap URLs to IndexNow.
 * - Vercel Cron calls it daily (vercel.json) and the GitHub workflow calls it after each
 *   production deploy; both send `Authorization: Bearer <CRON_SECRET>`.
 * - Default: URLs whose lastmod is within the last `days` days (default 3).
 * - `?posts=en/<slug>,de/<slug>` also submits those blog posts whatever their lastmod. The deploy
 *   workflow passes the posts added or edited in recent commits, so back-dated posts (whose
 *   publishedAt, and therefore lastmod, lies in the past) are still submitted when they ship.
 *   Only posts that exist in the sitemap are submitted.
 * - `?scope=all` submits every URL in the sitemaps (use after big site changes).
 */
export const dynamic = "force-dynamic";

const POST_PATTERN = /^(en|de)\/[a-z0-9-]+$/;
const MAX_POSTS = 200;

function postUrls(param: string | null): string[] {
  if (!param) return [];
  return param
    .split(",")
    .map((item) => item.trim())
    .filter((item) => POST_PATTERN.test(item))
    .slice(0, MAX_POSTS)
    .map((item) => {
      const [locale, slug] = item.split("/");
      return locale === "en" ? `${BASE_URL}/en/blog/${slug}` : `${BASE_URL}/blog/${slug}`;
    });
}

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
    const known = new Set(entries.map((entry) => entry.url));
    const recent = entries
      .filter((entry) => scope === "all" || entry.lastModified.getTime() >= cutoff)
      .map((entry) => entry.url);
    const posts = postUrls(params.get("posts")).filter((url) => known.has(url));
    const result = await submitToIndexNow([...recent, ...posts]);
    return NextResponse.json(
      { scope, days, posts: posts.length, ...result },
      { status: result.ok ? 200 : 502 },
    );
  } catch (error) {
    console.error("IndexNow route error:", error);
    return NextResponse.json({ ok: false, error: "Submission failed" }, { status: 502 });
  }
}
