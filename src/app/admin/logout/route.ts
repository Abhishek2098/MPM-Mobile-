// src/app/admin/logout/route.ts
import { NextResponse } from "next/server";
import { clearAdminCookie } from "@/lib/adminAuth";

export const runtime = "edge"; // no Node APIs needed

function redirectToLogin(req: Request) {
  const res = NextResponse.redirect(new URL("/admin/login", req.url), 302);
  clearAdminCookie(res.headers); // remove admin_session
  return res;
}

export async function GET(req: Request) {
  return redirectToLogin(req);
}

export async function POST(req: Request) {
  return redirectToLogin(req);
}