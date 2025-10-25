// src/app/api/admin/albums/[id]/shares/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/adminOnly";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

export const runtime = "nodejs";

// Create a share token for an album
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { ok } = await requireAdmin();
  if (!ok) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id: albumId } = await ctx.params;

  let days = 30;
  try {
    const body = await req.json();
    if (body?.days !== undefined) days = Math.max(1, Math.min(365, Number(body.days) || 30));
  } catch {}

  const token = crypto.randomBytes(18).toString("base64url"); // short, URL-safe
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

  const share = await prisma.share.create({
    data: { albumId, token, expiresAt },
  });

  revalidatePath(`/admin/client-albums/${albumId}`);
  return NextResponse.json({ ok: true, share });
}