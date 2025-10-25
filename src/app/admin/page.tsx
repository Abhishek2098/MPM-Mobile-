// src/app/admin/page.tsx
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/requireAdminServer";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  // ✅ Guard (awaited) — will redirect to /admin/login if not authed
  await requireAdmin("/admin");

  // ---- counts ----
  const enquiries = await prisma.enquiry.count();

  // Category count (shared by both shapes)
  let categories = 0;
  try {
    categories = await prisma.category.count();
  } catch {}

  // Media count supports either Photo or Image model
  let media = 0;
  try {
    media = await prisma.photo.count(); // Option B schema
  } catch {
    try {
      media = await prisma.image.count(); // Option A schema
    } catch {}
  }

  const card =
    "block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06] transition-colors";

  const title = "text-[11px] uppercase tracking-[.18em] text-zinc-400";
  const big = "mt-1 text-2xl font-medium text-white";
  const hint = "mt-1 text-xs text-zinc-400";

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-medium">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Enquiries */}
        <Link href="/admin/enquiries" className={card}>
          <div className={title}>Total Enquiries</div>
          <div className={big}>{enquiries}</div>
          <div className={hint}>Click to open enquiries</div>
        </Link>

        {/* Portfolio */}
        <Link href="/admin/portfolio" className={card}>
          <div className={title}>Portfolio</div>
          <div className="mt-1 flex items-baseline gap-3">
            <div className={big}>{categories}</div>
            <div className="text-sm text-zinc-400">categories</div>
            <div className="ml-4 text-xl text-white">{media}</div>
            <div className="text-sm text-zinc-400">items</div>
          </div>
          <div className={hint}>Manage categories & images</div>
        </Link>
      </div>
    </div>
  );
}