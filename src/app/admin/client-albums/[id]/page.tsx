// src/app/admin/client-albums/[id]/page.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditAlbum, NewShare } from "./ManageAlbumActions";
import ShareList from "./ShareList";
import { requireAdmin } from "@/lib/requireAdminServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminAlbumDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin("/admin/client-albums");

  const { id } = await params;

  const album = await prisma.album.findUnique({
    where: { id },
    include: { shares: { orderBy: { createdAt: "desc" } } },
  });
  if (!album) return notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{album.name}</h1>
        <Link href="/admin/client-albums" className="text-sm text-zinc-400 hover:text-white">
          ← Back to albums
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Details / edit */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
          <h2 className="text-lg font-medium mb-3">Details</h2>
          <EditAlbum
            id={album.id}
            initialName={album.name}
            initialDriveId={album.driveFolderId || ""}
          />
        </div>

        {/* Shares */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-medium">Share links</h2>
            <NewShare albumId={album.id} />
          </div>
          <ShareList albumId={album.id} shares={album.shares} />
        </div>
      </div>
    </div>
  );
}