import { createHash, createHmac, timingSafeEqual } from "crypto";

export const BOOKMARK_COOKIE = "portfolio_bookmarks";
export const SESSION_SECONDS = 60 * 60 * 24 * 30;

export function isConfigured() {
  return Boolean(process.env.BOOKMARKS_PASSCODE && process.env.BOOKMARKS_SESSION_SECRET);
}

function equal(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}

export function validPasscode(value: unknown) {
  return typeof value === "string" && value.length <= 256 && isConfigured() && equal(value, process.env.BOOKMARKS_PASSCODE!);
}

function signature(expires: string) {
  return createHmac("sha256", process.env.BOOKMARKS_SESSION_SECRET!).update(expires).digest("base64url");
}

export function createSession() {
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return `${expires}.${signature(expires)}`;
}

export function validSession(token?: string) {
  if (!isConfigured() || !token || token.length > 256) return false;
  const [expires, mac, extra] = token.split(".");
  return !extra && /^\d{10}$/.test(expires) && Number(expires) > Date.now() / 1000 && typeof mac === "string" && equal(mac, signature(expires));
}
