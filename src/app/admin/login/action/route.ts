import { NextResponse } from "next/server";
import { createAdminToken, setAdminCookie } from "@/lib/adminAuth";

export async function POST(req: Request) {
  const form = await req.formData();
  const input = String(form.get("password") || "");
  const expected = process.env.ADMIN_PASSWORD || "";

  // constant-time compare (same length)
  let ok = false;
  if (input.length === expected.length) {
    let diff = 0;
    for (let i = 0; i < input.length; i++) {
      diff |= input.charCodeAt(i) ^ expected.charCodeAt(i);
    }
    ok = diff === 0;
  }

  const nextUrl = new URL(req.url);
  const next = nextUrl.searchParams.get("next") || "/admin";
  const redirectTo = new URL(next, req.url);
  const res = NextResponse.redirect(redirectTo, { status: 302 });

  if (!ok) {
    // no cookie → middleware will bounce back to /admin/login
    return res;
  }

  const token = await createAdminToken();
  setAdminCookie(res.headers, token);
  return res;
}