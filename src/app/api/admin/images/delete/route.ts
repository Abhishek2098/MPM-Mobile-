import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const id = String(form.get("id") || "");
    if (!id) return NextResponse.json({ ok: false, error: "id required" }, { status: 400 });

    // fetch image to get category slug before delete
    const img = await prisma.image.findUnique({
      where: { id },
      select: { id: true, url: true, category: { select: { slug: true } } },
    });
    if (!img) return NextResponse.json({ ok: false, error: "Image not found" }, { status: 404 });

    // DB delete (Cloudinary cleanup optional; see note below)
    await prisma.image.delete({ where: { id } });

    revalidatePath("/admin/portfolio");
    revalidatePath(`/admin/portfolio/${img.category.slug}`);

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("Image delete failed:", e);
    return NextResponse.json({ ok: false, error: "Delete failed" }, { status: 500 });
  }
}