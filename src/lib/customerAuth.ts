// src/lib/customerAuth.ts
// Edge-safe HMAC like your admin cookie, but for customers.
const SECRET = process.env.CUSTOMER_SESSION_SECRET!;
const TTL_DAYS = Number(process.env.CUSTOMER_SESSION_TTL_DAYS ?? "7");

const te = new TextEncoder();
const td = new TextDecoder();

function b64url(bytes: Uint8Array) {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function b64urlToBytes(s: string) {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function strToB64url(s: string) { return b64url(te.encode(s)); }
function b64urlToStr(s: string) { return td.decode(b64urlToBytes(s)); }

async function importKey(secret: string) {
  return crypto.subtle.importKey("raw", te.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign","verify"]);
}
async function sign(key: CryptoKey, data: string) {
  const sig = await crypto.subtle.sign("HMAC", key, te.encode(data));
  return new Uint8Array(sig);
}
function tscmp(a: string, b: string) {
  if (a.length !== b.length) return false;
  let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}

type Payload = { role: "customer"; sub: string; phone?: string; exp: number };

export async function createCustomerToken(sub: string, phone?: string) {
  const body = { role: "customer", sub, phone, exp: Math.floor(Date.now()/1000) + TTL_DAYS*86400 } satisfies Payload;
  const b = strToB64url(JSON.stringify(body));
  const key = await importKey(SECRET);
  const sig = b64url(await sign(key, b));
  return `${b}.${sig}`;
}

export async function verifyCustomerToken(token?: string | null): Promise<Payload | null> {
  try {
    if (!token) return null;
    const [b, sig] = token.split(".");
    if (!b || !sig) return null;
    const key = await importKey(SECRET);
    const expected = b64url(await sign(key, b));
    if (!tscmp(sig, expected)) return null;
    const p = JSON.parse(b64urlToStr(b)) as Payload;
    if (p.role !== "customer") return null;
    if (!p.exp || p.exp < Math.floor(Date.now()/1000)) return null;
    return p;
  } catch { return null; }
}

export function setCustomerCookie(resHeaders: Headers, token: string) {
  const maxAge = TTL_DAYS * 86400;
  const cookie = [
    `customer_session=${token}`,
    `Path=/`,
    `HttpOnly`,
    `SameSite=Lax`,
    process.env.NODE_ENV === "production" ? `Secure` : ``,
    `Max-Age=${maxAge}`,
  ].filter(Boolean).join("; ");
  resHeaders.append("Set-Cookie", cookie);
}

export function clearCustomerCookie(resHeaders: Headers) {
  const cookie = [
    `customer_session=`,
    `Path=/`,
    `HttpOnly`,
    `SameSite=Lax`,
    process.env.NODE_ENV === "production" ? `Secure` : ``,
    `Max-Age=0`,
  ].filter(Boolean).join("; ");
  resHeaders.append("Set-Cookie", cookie);
}