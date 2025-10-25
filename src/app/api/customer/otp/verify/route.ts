// src/app/api/customer/otp/verify/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "node:crypto";
import { createCustomerToken, setCustomerCookie } from "@/lib/customerAuth";

const MAX_ATTEMPTS = Number(process.env.OTP_MAX_ATTEMPTS ?? "5");

function extractTokenFromNext(next?: string | null) {
  if (!next) return null;
  try {
    const p = new URL(next, "http://x").pathname;
    const parts = p.split("/").filter(Boolean);
    if (parts.length >= 2 && parts[0] === "c") return parts[1];
    return null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const { email, code, next } = await req.json();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanCode = String(code || "").trim();

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
    }
    if (!/^\d{6}$/.test(cleanCode)) {
      return NextResponse.json({ ok: false, error: "Invalid code format" }, { status: 400 });
    }

    const token = extractTokenFromNext(next);
    if (!token) {
      return NextResponse.json({ ok: false, error: "Missing share token" }, { status: 400 });
    }

    const share = await prisma.share.findFirst({
      where: { token, expiresAt: { gt: new Date() } },
      select: { id: true },
    });
    if (!share) {
      return NextResponse.json({ ok: false, error: "Invalid or expired link" }, { status: 404 });
    }

    const otp = await prisma.customerOtp.findFirst({
      where: { email: cleanEmail, shareId: share.id },
      orderBy: { createdAt: "desc" },
    });
    if (!otp) {
      return NextResponse.json({ ok: false, error: "No active code. Request a new one." }, { status: 400 });
    }
    if (otp.expiresAt && otp.expiresAt <= new Date()) {
      return NextResponse.json({ ok: false, error: "Code expired. Request a new one." }, { status: 400 });
    }
    if ((otp as any).attempts >= MAX_ATTEMPTS) {
      return NextResponse.json({ ok: false, error: "Too many attempts. Request a new code." }, { status: 429 });
    }

    const hash = crypto.createHash("sha256").update(otp.salt + cleanCode).digest("hex");
    const ok = hash === otp.codeHash;

    if (!ok) {
      // await prisma.customerOtp.update({
      //   where: { id: otp.id },
      //   data: { attempts: ((otp as any).attempts ?? 0) + 1 },
      // });

      await prisma.customerOtp.update({
        where: { id: otp.id },
        data: { expiresAt: new Date(0) }, // immediately expire the code after first success
      });


      return NextResponse.json({ ok: false, error: "Incorrect code." }, { status: 401 });
    }

    // success → issue session and tell client where to go
    const session = await createCustomerToken(share.id, cleanEmail);
    const res = NextResponse.json({ ok: true, redirectTo: `/c/${token}` });
    setCustomerCookie(res.headers, session);
    return res;
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Verify failed" }, { status: 500 });
  }
}