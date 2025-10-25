import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCustomerSession } from "@/lib/requireCustomerServer";
import { sendCustomerInviteEmail } from "@/lib/email";
import { z } from "zod";

export const runtime = "nodejs";

const Body = z.object({
  token: z.string().min(6),
  emails: z.array(z.string().email().toLowerCase()).min(1).max(10),
});

function absoluteAlbumUrl(req: Request, token: string) {
  // Compose absolute URL for the invite link
  const proto = (req.headers.get("x-forwarded-proto") || "http").split(",")[0].trim();
  const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "localhost:3000").split(",")[0].trim();
  return `${proto}://${host}/c/${token}`;
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const { token, emails } = Body.parse(json);

    // Session must exist and be for this exact share token
    const session = await getCustomerSession();
    if (!session || !session.sub) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    // Resolve share by token and ensure it’s valid
    const share = await prisma.share.findFirst({
      where: { token, expiresAt: { gt: new Date() } },
      select: { id: true, album: { select: { name: true } } },
    });
    if (!share) {
      return NextResponse.json({ ok: false, error: "Invalid or expired link" }, { status: 404 });
    }

    // Ensure the customer is logged into THIS share
    if (session.sub !== share.id) {
      return NextResponse.json({ ok: false, error: "Unauthorized for this album" }, { status: 403 });
    }

    // Build final recipient list: dedupe, exclude inviter
    const inviterEmail = session.email?.toLowerCase();
    const distinct = Array.from(new Set(emails.map((e) => e.toLowerCase())));
    const filtered = distinct.filter((e) => e !== inviterEmail);
    if (filtered.length === 0) {
      return NextResponse.json({ ok: false, error: "No valid recipients after filtering" }, { status: 400 });
    }

    // Send emails (Resend sandbox note: only your account email will actually receive until domain is verified)
    const link = absoluteAlbumUrl(req, token);
    const sent: string[] = [];
    for (const to of filtered) {
      await sendCustomerInviteEmail({
        to,
        inviterEmail: inviterEmail ?? "A customer",
        albumName: share.album?.name ?? "Album",
        link,
      });
      sent.push(to);
    }

    return NextResponse.json({ ok: true, sent });
  } catch (err: any) {
    if (err?.issues) {
      return NextResponse.json({ ok: false, error: "Invalid input", details: err.issues }, { status: 400 });
    }
    return NextResponse.json({ ok: false, error: err?.message || "Invite failed" }, { status: 500 });
  }
}