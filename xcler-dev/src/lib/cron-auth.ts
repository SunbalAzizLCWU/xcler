import { timingSafeEqual } from "crypto";

/** True when the request carries `Authorization: Bearer <CRON_SECRET>` (what Vercel Cron sends). */
export function isCronRequest(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
