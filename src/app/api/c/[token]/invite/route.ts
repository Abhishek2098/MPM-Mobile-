// src/app/api/c/[token]/invite/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendInviteEmail } from "@/emails/sendInvite"; // your existing mail helper
import { makePrefillToken } from "@/lib/customerPrefill";

export const runtime = "nodejs";

// small helper so this route accepts either JSON or <form>
async function readBody(req: Request): Promise<Record<string, any>> {
  const ct = req.headers.get("content-type") || "";
  try {
    if (ct.includes("application/json")) return await req.json();
    if (ct.includes("multipart/form-data") || ct.includes("application/x-www-form-urlencoded")) {
      const fd = await req.formData();
      return Object.fromEntries(fd.entries());
    }
  } catch {}
  return {};
}

function splitEmails(raw: string) {
  return raw
    .split(/[,\s]+/)
    .map((e) => e.trim().toLowerCase())
    .filter((e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
}

export async function POST(
  req: Request,
  ctx: { params: Promise<{ token: string }> }
) {
  const { token } = await ctx.params;
  const body = await readBody(req);
  const emails = splitEmails(String(body.emails || ""));

  if (!token) {
    return NextResponse.json({ ok: false, error: "Missing share token" }, { status: 400 });
  }
  if (emails.length === 0) {
    return NextResponse.json({ ok: false, error: "No valid emails supplied" }, { status: 400 });
  }

  // ensure share exists
  const share = await prisma.share.findFirst({
    where: { token },
    select: { id: true, album: { select: { name: true } } },
  });
  if (!share) {
    return NextResponse.json({ ok: false, error: "Invalid share" }, { status: 404 });
  }

  const origin = process.env.NEXT_PUBLIC_BASE_URL || (new URL(req.url)).origin;
  const nextPath = `/c/${token}`;

  // Send each invite with a prefill token (locks their email + lets us auto-send OTP)
  const results: Array<{ to: string; ok: boolean; error?: string }> = [];
  for (const to of emails) {
    try {
      const prefill = makePrefillToken(to, token); // default 7d
      const loginUrl =
        `${origin}/customer/login?next=${encodeURIComponent(nextPath)}&prefill=${encodeURIComponent(prefill)}`;

      await sendInviteEmail({
        to,
        albumName: share.album?.name ?? "Album",
        url: loginUrl,
      });

      results.push({ to, ok: true });
    } catch (e: any) {
      results.push({ to, ok: false, error: e?.message || "send failed" });
    }
  }

  return NextResponse.json({ ok: true, results });
}