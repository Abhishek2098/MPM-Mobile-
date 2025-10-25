// src/app/admin/client-albums/page.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { AlbumForm, DeleteButton } from "./ClientAlbumActions";
import { requireAdmin } from "@/lib/requireAdminServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function getAlbums() {
  return prisma.album.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { shares: true } } },
  });
}

export default async function AdminClientAlbumsPage() {
  await requireAdmin("/admin/client-albums");

  const albums = await getAlbums();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Client albums</h1>
      </div>

      {/* Create form */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
        <AlbumForm />
      </div>

      {/* List */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
        <ul className="divide-y divide-white/10">
          {albums.map((a) => (
            <li key={a.id} className="py-3 flex items-center justify-between">
              <div className="min-w-0">
                <div className="font-medium truncate">{a.name}</div>
                <div className="text-xs text-zinc-400">
                  Shares: {a._count.shares} · Drive folder: {a.driveFolderId}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-400">Shares: {a._count.shares}</span>
                <Link
                  href={`/admin/client-albums/${a.id}`}
                  className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
                >
                  Manage
                </Link>
                <DeleteButton id={a.id} />
              </div>
            </li>
          ))}
          {albums.length === 0 && (
            <li className="py-10 text-center text-sm text-zinc-400">
              No albums yet. Create one to get started.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}