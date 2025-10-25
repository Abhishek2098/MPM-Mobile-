import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "node:crypto";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM = process.env.FROM_EMAIL || "MPM Studios <no-reply@example.com>";
const COOLDOWN_SEC = Number(process.env.OTP_RESEND_COOLDOWN_SEC ?? "30");
const OTP_TTL_MIN = Number(process.env.OTP_TTL_MIN ?? "10");

function extractTokenFromNext(next?: string | null) {
  if (!next) return null;
  try {
    const p = new URL(next, "http://x").pathname;
    const parts = p.split("/").filter(Boolean);
    if (parts.length >= 2 && parts[0] === "c") return parts[1];
    return null;
  } catch { return null; }
}

function randCode() {
  // 6-digit, no leading zeros issues
  return String(100000 + Math.floor(Math.random() * 900000));
}
function hex(buf: Buffer) { return buf.toString("hex"); }

export async function POST(req: Request) {
  try {
    const { email, next } = await req.json();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
    }
    const token = extractTokenFromNext(next);
    if (!token) {
      return NextResponse.json({ ok: false, error: "Missing share token" }, { status: 400 });
    }

    // Validate share
    const share = await prisma.share.findFirst({
      where: { token, expiresAt: { gt: new Date() } },
      select: { id: true, token: true, expiresAt: true },
    });
    if (!share) {
      return NextResponse.json({ ok: false, error: "Invalid or expired link" }, { status: 404 });
    }

    // Resend cooldown: if an OTP exists in the last COOLDOWN_SEC, block
    const recent = await prisma.customerOtp.findFirst({
      where: {
        email: cleanEmail,
        shareId: share.id,
        createdAt: { gt: new Date(Date.now() - COOLDOWN_SEC * 1000) },
      },
      orderBy: { createdAt: "desc" },
      select: { id: true, createdAt: true },
    });
    if (recent) {
      return NextResponse.json({ ok: false, error: "Please wait before requesting a new code.", cooldown: COOLDOWN_SEC }, { status: 429 });
    }

    // Generate & store hashed OTP
    const code = randCode();
    const salt = hex(crypto.randomBytes(16));
    const codeHash = crypto.createHash("sha256").update(salt + code).digest("hex");
    const expiresAt = new Date(Date.now() + OTP_TTL_MIN * 60_000);

    await prisma.customerOtp.create({
      data: {
        email: cleanEmail,
        shareId: share.id,
        salt,
        codeHash,
        expiresAt,
        // attempts defaults to 0 in schema
      } as any,
    });

    // Send email
    if (!resend) {
      return NextResponse.json({ ok: false, error: "Email service not configured" }, { status: 500 });
    }
    await resend.emails.send({
      from: FROM,
      to: cleanEmail,
      subject: "Your sign-in code",
      text: `Your MPM Studios sign-in code is ${code}. It expires in ${OTP_TTL_MIN} minutes.`,
    });

    return NextResponse.json({ ok: true, cooldown: COOLDOWN_SEC });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Send failed" }, { status: 500 });
  }
}