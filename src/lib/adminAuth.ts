import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "Abc@123"; // dev default
const ADMIN_SECRET =
  process.env.ADMIN_SECRET || process.env.NEXTAUTH_SECRET || "dev-secret";

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function checkPassword(input: string) {
  const a = Buffer.from(input ?? "");
  const b = Buffer.from(ADMIN_PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function sign(payload: string) {
  const h = crypto.createHmac("sha256", ADMIN_SECRET).update(payload).digest("hex");
  return `${payload}.${h}`;
}

function verify(token?: string | null) {
  if (!token) return false;
  const lastDot = token.lastIndexOf(".");
  if (lastDot < 0) return false;
  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  const expected = crypto.createHmac("sha256", ADMIN_SECRET).update(payload).digest("hex");
  if (sig !== expected) return false;

  const [type, tsStr] = payload.split(".");
  if (type !== "admin") return false;
  const ts = Number(tsStr);
  if (!Number.isFinite(ts)) return false;
  if (Date.now() - ts > MAX_AGE * 1000) return false;

  return true;
}

export function makeAdminToken() {
  return sign(`admin.${Date.now()}`);
}

export function verifyAdminToken(token?: string | null) {
  return verify(token);
}

export function setAdminCookie(res: NextResponse, token: string) {
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function clearAdminCookie(res: NextResponse) {
  res.cookies.set(COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function hasAdminSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value ?? null;
  return verify(token);
}