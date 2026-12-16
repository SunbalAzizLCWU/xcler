import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  NO_STORE,
  adminCookieOptions,
  checkAdminPassword,
  createAdminToken,
  isAdminConfigured,
  isAdminRequest,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

// Login throttle: 5 failed attempts per IP per 15 minutes (per server instance).
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;
const failures = new Map<string, { count: number; resetAt: number }>();

function clientIp(request: Request) {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function isLockedOut(ip: string) {
  const entry = failures.get(ip);
  if (!entry) return false;
  if (entry.resetAt < Date.now()) {
    failures.delete(ip);
    return false;
  }
  return entry.count >= MAX_FAILURES;
}

function recordFailure(ip: string) {
  const now = Date.now();
  const entry = failures.get(ip);
  if (!entry || entry.resetAt < now) failures.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  else entry.count += 1;
}

/** Is the current browser logged in? */
export async function GET(request: Request) {
  return NextResponse.json(
    { configured: isAdminConfigured(), authenticated: isAdminRequest(request) },
    { headers: NO_STORE }
  );
}

/** Log in with { password }. */
export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: "Admin access is not configured" }, { status: 503, headers: NO_STORE });
  }

  const ip = clientIp(request);
  if (isLockedOut(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      { status: 429, headers: NO_STORE }
    );
  }

  let password: unknown;
  try {
    ({ password } = (await request.json()) as { password?: unknown });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400, headers: NO_STORE });
  }

  if (!checkAdminPassword(password)) {
    recordFailure(ip);
    await new Promise((resolve) => setTimeout(resolve, 600));
    return NextResponse.json({ error: "Invalid password" }, { status: 401, headers: NO_STORE });
  }

  failures.delete(ip);
  const token = createAdminToken();
  const response = NextResponse.json({ authenticated: true }, { headers: NO_STORE });
  if (token) response.cookies.set(ADMIN_COOKIE, token, adminCookieOptions);
  return response;
}

/** Log out. */
export async function DELETE() {
  const response = NextResponse.json({ authenticated: false }, { headers: NO_STORE });
  response.cookies.set(ADMIN_COOKIE, "", { ...adminCookieOptions, maxAge: 0 });
  return response;
}
