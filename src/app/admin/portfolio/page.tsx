// src/app/admin/portfolio/page.tsx
import { prisma } from "@/lib/prisma";
import CategoryForm from "./CategoryForm";
import AdminCategoryRow from "./AdminCategoryRow";
import { requireAdmin } from "@/lib/requireAdminServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminPortfolioPage() {
  // Redirects to /admin/login if missing/invalid admin cookie
  await requireAdmin("/admin/portfolio");

  const cats = await prisma.category.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { images: true } } }, // uses your current schema
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Portfolio</h1>

      {/* Categories card */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-medium">Categories</h2>
          <CategoryForm />
        </div>

        <ul className="mt-4 divide-y divide-white/10">
          {cats.map((c) => (
            <AdminCategoryRow
              key={c.id}
              id={c.id}
              name={c.name}
              order={c.order ?? 0}
              slug={c.slug}
              imagesCount={c._count.images}
            />
          ))}

          {cats.length === 0 && (
            <li className="py-6 text-sm text-zinc-400">
              No categories yet. Add one to get started.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}