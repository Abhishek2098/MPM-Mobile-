// src/app/api/customer/otp/request/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "node:crypto";

export const runtime = "nodejs";

// Pull /c/<token> out of ?next=/c/<token> or a full URL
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

function isValidEmail(v: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({} as any));
    const email = String(body.email ?? "").trim().toLowerCase();

    // Accept either { token } or { next }
    const token: string | null =
      typeof body.token === "string" && body.token
        ? body.token
        : extractTokenFromNext(body.next);

    if (!isValidEmail(email)) {
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
    }
    if (!token) {
      return NextResponse.json({ ok: false, error: "Missing share token" }, { status: 400 });
    }

    // Validate share exists & is not expired
    const share = await prisma.share.findFirst({
      where: { token, expiresAt: { gt: new Date() } },
      select: { id: true },
    });
    if (!share) {
      return NextResponse.json({ ok: false, error: "Invalid or expired link" }, { status: 404 });
    }

    // Basic resend cooldown: 30s
    const last = await prisma.customerOtp.findFirst({
      where: { email, shareId: share.id },
      orderBy: { createdAt: "desc" },
    });
    if (last) {
      const elapsed = Date.now() - last.createdAt.getTime();
      const minInterval = 30_000;
      if (elapsed < minInterval) {
        const wait = Math.ceil((minInterval - elapsed) / 1000);
        return NextResponse.json(
          { ok: false, error: `Please wait ${wait}s before requesting a new code.` },
          { status: 429 }
        );
      }
    }

    // Generate 6-digit code and store hash
    const rawCode = crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");
    const salt = crypto.randomBytes(16).toString("hex");
    const codeHash = crypto.createHash("sha256").update(salt + rawCode).digest("hex");
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    await prisma.customerOtp.create({
      data: { email, shareId: share.id, salt, codeHash, expiresAt },
    });

    // Try to send email via Resend if configured; do not fail if it errors in dev
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.FROM_EMAIL || "no-reply@example.com";
    if (apiKey) {
      try {
        const { Resend } = await import("resend"); // dynamic import avoids build error if not installed
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from,
          to: email,
          subject: "Your login code",
          text: `Your verification code is ${rawCode}. It expires in 10 minutes.`,
        });
      } catch {
        // ignore send failure in dev
      }
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Request failed" },
      { status: 500 }
    );
  }
}