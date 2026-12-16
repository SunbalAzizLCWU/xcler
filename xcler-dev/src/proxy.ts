import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./navigation";
import { isAdminConfigured, isAdminRequest } from "./lib/admin-auth";

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin API: require a valid admin session cookie (each route checks again). Login lives at /api/admin/session.
  if (pathname.startsWith("/api/admin")) {
    if (pathname === "/api/admin/session") return NextResponse.next();
    if (!isAdminConfigured() || !isAdminRequest(request)) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
    return NextResponse.next();
  }

  const host = request.headers.get("host")?.toLowerCase() ?? "";

  // Canonical host: https://xcler.dev (no www) — clears GSC redirect/alternate noise
  if (host.startsWith("www.")) {
    const url = request.nextUrl.clone();
    url.hostname = host.replace(/^www\./, "");
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }

  // Explicit /de/* → unprefixed DE (as-needed). Helps Google retire /de URLs faster.
  if (pathname === "/de" || pathname.startsWith("/de/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/de" ? "/" : pathname.replace(/^\/de/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const response = intlMiddleware(request);

  // next-intl normalizes wrong-locale paths (e.g. /services/app-development → /leistungen/app-entwicklung,
  // /en/leistungen → /en/services) with a temporary 307. These URL mappings are permanent, so send a 308
  // to make Google consolidate signals on the localized URL instead of keeping both in "Page with redirect".
  // Safe because locale detection and the locale cookie are disabled: redirects never depend on the visitor.
  if (response.status === 307) {
    const location = response.headers.get("location");
    if (location) return NextResponse.redirect(new URL(location, request.url), 308);
  }

  return response;
}

export const config = {
  matcher: ["/api/admin/:path*", "/", "/(de|en)/:path*", "/((?!api|trpc|_next|_vercel|studio|admin|sitemap|.*\\..*).*)"],
};
