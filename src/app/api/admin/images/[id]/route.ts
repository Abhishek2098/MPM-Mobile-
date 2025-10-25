// src/app/api/admin/images/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const runtime = "nodejs";

// Parse JSON or form data safely
async function readBody(req: Request) {
  const c = req.headers.get("content-type") || "";
  if (c.includes("application/json")) return await req.json();
  if (c.includes("application/x-www-form-urlencoded") || c.includes("multipart/form-data")) {
    const fd = await req.formData();
    return Object.fromEntries(fd.entries());
  }
  // Fallbacks (avoid 415s if header missing)
  try { return await req.json(); } catch {}
  try { const fd = await req.formData(); return Object.fromEntries(fd.entries()); } catch {}
  return {};
}

// Update caption/order
export async function POST(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params; // Next 15: await params
  const body = await readBody(req);

  const data: Record<string, any> = {};
  if (typeof body.alt === "string") data.alt = body.alt.trim();
  if (body.order !== undefined) {
    const n = Number(body.order);
    if (!Number.isNaN(n)) data.order = n;
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ ok: false, error: "Nothing to update" }, { status: 400 });
  }

  await prisma.image.update({ where: { id }, data });

  // Optional: revalidate the category page if client sends slug
  if (typeof body.slug === "string" && body.slug) {
    revalidatePath(`/admin/portfolio/${body.slug}`);
  }

  return NextResponse.json({ ok: true });
}

// Delete image
export async function DELETE(
  _req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  await prisma.image.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}