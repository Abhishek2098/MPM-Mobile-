// src/app/api/customer/prefill/verify/route.ts
import { NextResponse } from "next/server";
import { verifyPrefillToken } from "@/lib/customerPrefill";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { token } = await req.json();
    const data = token && verifyPrefillToken(String(token));
    if (!data) {
      return NextResponse.json({ ok: false, error: "Invalid or expired token" }, { status: 400 });
    }
    return NextResponse.json({ ok: true, email: data.email, share: data.shareToken });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "prefill verify failed" }, { status: 500 });
  }
}