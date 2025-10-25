import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadBufferToCloudinary } from "@/lib/cloudinary";
import { normalizeImageUrl } from "@/lib/images";
import { revalidatePath } from "next/cache";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const categoryId = String(form.get("categoryId") || "");
    const alt = (form.get("alt") as string) || "";
    const remoteUrl = (form.get("url") as string) || "";
    const file = form.get("file") as File | null;

    if (!categoryId) {
      return NextResponse.json({ ok: false, error: "categoryId is required" }, { status: 400 });
    }

    const cat = await prisma.category.findUnique({
      where: { id: categoryId },
      select: { slug: true },
    });
    if (!cat) {
      return NextResponse.json({ ok: false, error: "Invalid categoryId" }, { status: 400 });
    }

    let finalUrl = "";

    if (file && file.size > 0) {
      const buf = Buffer.from(await file.arrayBuffer());
      const up = await uploadBufferToCloudinary(buf, file.name);
      finalUrl = up.secure_url;
    } else if (remoteUrl) {
      const normalized = normalizeImageUrl(remoteUrl);
      const res = await fetch(normalized, { cache: "no-store" });
      if (!res.ok) throw new Error(`Fetch remote image failed: ${res.status} ${res.statusText}`);
      const arr = await res.arrayBuffer();
      const up = await uploadBufferToCloudinary(Buffer.from(arr));
      finalUrl = up.secure_url;
    } else {
      return NextResponse.json({ ok: false, error: "Provide file or url" }, { status: 400 });
    }

    // ✅ create Image (not Photo) — matches your schema
    const image = await prisma.image.create({
      data: {
        categoryId,
        url: finalUrl,
        alt: alt || "",
      },
    });

    revalidatePath("/admin/portfolio");
    revalidatePath(`/admin/portfolio/${cat.slug}`);

    return NextResponse.json({ ok: true, image }, { status: 201 });
  } catch (err: any) {
    console.error("Upload failed:", err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Upload failed" },
      { status: 500 }
    );
  }
}