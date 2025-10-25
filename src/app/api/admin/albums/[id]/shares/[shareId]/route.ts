// src/app/api/admin/albums/[id]/shares/[shareId]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/adminOnly";
import { revalidatePath } from "next/cache";

export const runtime = "nodejs";

// Delete a share
export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string; shareId: string }> }) {
  const { ok } = await requireAdmin();
  if (!ok) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id: albumId, shareId } = await ctx.params;
  await prisma.share.delete({ where: { id: shareId } });

  revalidatePath(`/admin/client-albums/${albumId}`);
  return NextResponse.json({ ok: true });
}