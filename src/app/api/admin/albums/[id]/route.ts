// src/app/api/admin/albums/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/adminOnly";
import { revalidatePath } from "next/cache";
import { getDriveId } from "@/lib/drive-utils";

export const runtime = "nodejs";

// Update album (name / driveFolderId)
export async function PUT(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { ok } = await requireAdmin();
  if (!ok) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id } = await ctx.params;

  let body: any = {};
  try {
    if ((req.headers.get("content-type") || "").includes("application/json")) {
      body = await req.json();
    } else {
      return NextResponse.json({ ok: false, error: "Expected JSON body" }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const data: { name?: string; driveFolderId?: string; driveUrlOrId?: string } = body || {};
  const update: any = {};

  if (typeof data.name === "string") update.name = data.name.trim();
  if (typeof data.driveFolderId === "string") update.driveFolderId = data.driveFolderId.trim();
  if (typeof data.driveUrlOrId === "string") {
    const idFromUrl = getDriveId(data.driveUrlOrId);
    if (!idFromUrl) {
      return NextResponse.json({ ok: false, error: "Could not extract Drive folder ID" }, { status: 400 });
    }
    update.driveFolderId = idFromUrl;
  }

  if (!Object.keys(update).length) {
    return NextResponse.json({ ok: false, error: "Nothing to update" }, { status: 400 });
  }

  await prisma.album.update({ where: { id }, data: update });

  // refresh list + detail
  revalidatePath("/admin/client-albums");
  revalidatePath(`/admin/client-albums/${id}`);

  return NextResponse.json({ ok: true });
}

// Delete album (already working for you, keep if you have it—shown here for completeness)
export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { ok } = await requireAdmin();
  if (!ok) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id } = await ctx.params;
  await prisma.album.delete({ where: { id } });

  revalidatePath("/admin/client-albums");
  return NextResponse.json({ ok: true });
}