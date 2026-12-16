import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

/**
 * Server-side admin authentication.
 *
 * - Password lives only in the server env var ADMIN_PASSWORD (never NEXT_PUBLIC_*).
 * - Successful login sets an HttpOnly, Secure, SameSite=Strict cookie holding a signed expiry.
 * - Signing key: ADMIN_SESSION_SECRET if set, otherwise derived from ADMIN_PASSWORD, so changing
 *   the password logs every existing session out.
 * - If ADMIN_PASSWORD is not configured, every admin endpoint fails closed (503).
 */

export const ADMIN_COOKIE = "xcler_admin";
const SESSION_TTL_SECONDS = 8 * 60 * 60;

function adminPassword(): string | null {
  const value = process.env.ADMIN_PASSWORD?.trim();
  return value && value.length >= 12 ? value : null;
}

export function isAdminConfigured() {
  return adminPassword() !== null;
}

function signingKey(): Buffer | null {
  const password = adminPassword();
  if (!password) return null;
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  return createHash("sha256")
    .update(secret && secret.length >= 32 ? secret : `xcler-admin-session:${password}`)
    .digest();
}

function sign(payload: string, key: Buffer) {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkAdminPassword(input: unknown): boolean {
  const password = adminPassword();
  if (!password || typeof input !== "string" || !input) return false;
  return safeEqual(input, password);
}

export function createAdminToken(): string | null {
  const key = signingKey();
  if (!key) return null;
  const payload = Buffer.from(
    JSON.stringify({ exp: Date.now() + SESSION_TTL_SECONDS * 1000, n: randomBytes(8).toString("hex") })
  ).toString("base64url");
  return `${payload}.${sign(payload, key)}`;
}

export function verifyAdminToken(token: string | undefined | null): boolean {
  const key = signingKey();
  if (!key || !token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload, key))) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp?: number };
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

export function isAdminRequest(request: Request): boolean {
  return verifyAdminToken(readCookie(request, ADMIN_COOKIE));
}

export const NO_STORE = { "Cache-Control": "no-store, max-age=0" };

/** Returns an error response when the request is not from a logged-in admin, otherwise null. */
export function requireAdmin(request: Request): NextResponse | null {
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: "Admin access is not configured" }, { status: 503, headers: NO_STORE });
  }
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });
  }
  return null;
}

export const adminCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: SESSION_TTL_SECONDS,
};
