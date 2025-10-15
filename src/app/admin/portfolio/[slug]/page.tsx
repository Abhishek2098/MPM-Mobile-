// src/app/admin/portfolio/[slug]/page.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import AdminUploadForm from "./AdminUploadForm";
import AdminImageItem from "./AdminImageItem";

export const runtime = "nodejs";

export default async function ManageCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Next 15: params is async
  const { slug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: { images: { orderBy: { order: "asc" } } },
  });
  if (!category) return notFound();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{category.name}</h1>
        <Link href="/admin/portfolio" className="text-sm text-zinc-400 hover:text-white">
          ← Back to categories
        </Link>
      </div>

      {/* Upload */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-medium">Add image</h2>
          <div className="text-sm text-zinc-400">{category.images.length} total</div>
        </div>
        <AdminUploadForm categoryId={category.id} slug={category.slug} />
      </div>

      {/* Images grid */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
        <ul className="grid gap-4 grid-cols-2 lg:grid-cols-3">
          {category.images.map((img, i) => (
            <li
              key={img.id}
              className="rounded-lg overflow-hidden border border-white/10 bg-black/20"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={img.url}
                  alt={img.alt || ""}
                  fill
                  className="object-cover"
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  priority={i < 2}
                />
              </div>

              {/* Inline editor: handles save/delete + success/error banners */}
              <AdminImageItem
                id={img.id}
                slug={category.slug}
                initialAlt={img.alt || ""}
                initialOrder={img.order ?? 0}
              />
            </li>
          ))}

          {category.images.length === 0 && (
            <li className="col-span-full py-12 text-center text-sm text-zinc-400">
              No images yet.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}