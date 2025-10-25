// src/lib/customerPrefill.ts
import "server-only";
import crypto from "node:crypto";

const SECRET =
  process.env.CUSTOMER_PREFILL_SECRET ||
  process.env.NEXTAUTH_SECRET ||
  "dev-prefill-secret-change-me";

function b64url(buf: Buffer | string) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
  return b.toString("base64url");
}

export function makePrefillToken(email: string, shareToken: string, ttlSeconds = 60 * 60 * 24 * 7) {
  const payload = {
    e: String(email).trim().toLowerCase(),
    s: String(shareToken),
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const body = b64url(JSON.stringify(payload));
  const sig = b64url(crypto.createHmac("sha256", SECRET).update(body).digest());
  return `${body}.${sig}`;
}

export function verifyPrefillToken(token: string):
  | { email: string; shareToken: string }
  | null {
  const [body, sig] = String(token).split(".");
  if (!body || !sig) return null;
  const expected = b64url(crypto.createHmac("sha256", SECRET).update(body).digest());
  if (expected !== sig) return null;

  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!p?.e || !p?.s) return null;
    if (p.exp && p.exp < Math.floor(Date.now() / 1000)) return null;
    return { email: String(p.e), shareToken: String(p.s) };
  } catch {
    return null;
  }
}