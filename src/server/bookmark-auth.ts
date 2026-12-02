import { createHash, createHmac, randomBytes, timingSafeEqual } from "crypto";

export const BOOKMARK_COOKIE = "portfolio_bookmarks";
export const SESSION_SECONDS = 60 * 60 * 24 * 30;

function signingSecret() {
  const secret = process.env.BOOKMARKS_SESSION_SECRET;
  return secret && Buffer.byteLength(secret, "utf8") >= 32 ? secret : null;
}

export function isConfigured() {
  return Boolean(process.env.BOOKMARKS_PASSCODE && signingSecret());
}

function equal(left: string, right: string) {
  const a = createHash("sha256").update(left).digest();
  const b = createHash("sha256").update(right).digest();
  return timingSafeEqual(a, b);
}

export function validPasscode(value: unknown) {
  const passcode = process.env.BOOKMARKS_PASSCODE;
  return Boolean(
    typeof value === "string" &&
      value.length <= 256 &&
      passcode &&
      equal(value, passcode)
  );
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSession() {
  const secret = signingSecret();
  if (!secret) throw new Error("Bookmarks are not configured");
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = `${expires}.${randomBytes(32).toString("base64url")}`;
  return `${payload}.${sign(payload, secret)}`;
}

export function validSession(token?: string) {
  const secret = signingSecret();
  if (!isConfigured() || !secret || !token || token.length > 256) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || !/^\d{10}$/.test(parts[0])) return false;
  if (!/^[A-Za-z0-9_-]{43}$/.test(parts[1]) || !/^[A-Za-z0-9_-]{43}$/.test(parts[2])) return false;
  const expires = Number(parts[0]);
  if (expires <= Math.floor(Date.now() / 1000)) return false;
  return equal(parts[2], sign(`${parts[0]}.${parts[1]}`, secret));
}
