import type { NextApiRequest, NextApiResponse } from "next";
import { BOOKMARK_COOKIE, createSession, isConfigured, SESSION_SECONDS, validPasscode } from "../../../src/server/bookmark-auth";

export const config = { api: { bodyParser: { sizeLimit: "1kb" } } };

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (req.headers["sec-fetch-site"] !== "same-origin") return res.status(403).end();
  if (!isConfigured()) return res.status(503).json({ error: "Bookmarks are not configured." });
  if (!validPasscode(req.body?.passcode)) return res.status(401).json({ error: "Incorrect passcode." });

  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader("Set-Cookie", `${BOOKMARK_COOKIE}=${createSession()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_SECONDS}${secure}`);
  return res.status(200).json({ ok: true });
}
