import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export const runtime = "nodejs";

const Schema = z.object({
  name: z.string().min(1),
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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, order } = Schema.parse(body);

    const slug = await uniqueSlug(name);

    const maxOrder = await prisma.category.aggregate({
      _max: { order: true },
    });

    const created = await prisma.category.create({
      data: {
        name,
        slug,
        order: typeof order === "number" ? order : (maxOrder._max.order ?? 0) + 1,
      },
      select: { id: true, slug: true },
    });

    revalidatePath("/admin/portfolio");
    revalidatePath("/"); // portfolio client section
    return NextResponse.json({ ok: true, id: created.id, slug: created.slug });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Create failed" }, { status: 400 });
  }
}