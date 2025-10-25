import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export const runtime = "nodejs";

const UpdateSchema = z.object({
  name: z.string().min(1).optional(),
  order: z.number().optional(),
});

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
async function uniqueSlug(base: string) {
  let slug = slugify(base);
  let n = 1;
  while (await prisma.category.findUnique({ where: { slug } })) {
    n += 1;
    slug = `${slugify(base)}-${n}`;
  }
  return slug;
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = (await params).id; // Next 15
  try {
    const body = await req.json();
    const { name, order } = UpdateSchema.parse(body);

    const data: any = {};
    if (typeof order === "number") data.order = order;
    if (typeof name === "string") {
      data.name = name;
      data.slug = await uniqueSlug(name);
    }

    await prisma.category.update({ where: { id }, data });
    revalidatePath("/admin/portfolio");
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Update failed" }, { status: 400 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const id = (await params).id; // Next 15
  try {
    // remove child images first if no CASCADE
    await prisma.image.deleteMany({ where: { categoryId: id } });
    await prisma.category.delete({ where: { id } });

    revalidatePath("/admin/portfolio");
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Delete failed" }, { status: 400 });
  }
}