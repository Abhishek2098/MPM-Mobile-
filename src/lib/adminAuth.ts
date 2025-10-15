// Edge-safe HMAC (Web Crypto) for signing/verifying a simple admin token

const SECRET = process.env.ADMIN_SESSION_SECRET!;
const TTL_DAYS = Number(process.env.ADMIN_SESSION_TTL_DAYS ?? "7");

const te = new TextEncoder();
const td = new TextDecoder();

function base64UrlEncode(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  // btoa is available in Edge runtime
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlDecodeToBytes(b64url: string): Uint8Array {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64url.length + 3) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function base64UrlEncodeString(s: string): string {
  return base64UrlEncode(te.encode(s));
}
function base64UrlDecodeToString(s: string): string {
  return td.decode(base64UrlDecodeToBytes(s));
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return await crypto.subtle.importKey(
    "raw",
    te.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function hmacSha256(key: CryptoKey, data: string): Promise<Uint8Array> {
  const sig = await crypto.subtle.sign("HMAC", key, te.encode(data));
  return new Uint8Array(sig);
}

function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) {
    out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return out === 0;
}

type Payload = { role: "admin"; exp: number };

export async function createAdminToken(): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + TTL_DAYS * 24 * 60 * 60;
  const payload: Payload = { role: "admin", exp };
  const body = base64UrlEncodeString(JSON.stringify(payload));
  const key = await importHmacKey(SECRET);
  const sig = await hmacSha256(key, body);
  const sigB64 = base64UrlEncode(sig);
  return `${body}.${sigB64}`;
}

export async function verifyAdminToken(token?: string | null): Promise<Payload | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sigB64] = parts;

  const key = await importHmacKey(SECRET);
  const expectedSig = await hmacSha256(key, body);
  const expectedSigB64 = base64UrlEncode(expectedSig);

  if (!timingSafeEqualStr(sigB64, expectedSigB64)) return null;

  try {
    const payload = JSON.parse(base64UrlDecodeToString(body)) as Payload;
    if (!payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    if (payload.role !== "admin") return null;
    return payload;
  } catch {
    return null;
  }
}

export function setAdminCookie(resHeaders: Headers, token: string) {
  const maxAge = TTL_DAYS * 24 * 60 * 60;
  const cookie = [
    `admin_session=${token}`,
    `Path=/`,
    `HttpOnly`,
    `SameSite=Lax`,
    process.env.NODE_ENV === "production" ? `Secure` : ``,
    `Max-Age=${maxAge}`,
  ]
    .filter(Boolean)
    .join("; ");
  resHeaders.append("Set-Cookie", cookie);
}

export function clearAdminCookie(resHeaders: Headers) {
  const cookie = [
    `admin_session=`,
    `Path=/`,
    `HttpOnly`,
    `SameSite=Lax`,
    process.env.NODE_ENV === "production" ? `Secure` : ``,
    `Max-Age=0`,
  ]
    .filter(Boolean)
    .join("; ");
  resHeaders.append("Set-Cookie", cookie);
}