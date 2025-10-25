import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function AlbumPublicPage({ params }: { params: { id: string } }) {
  const album = await prisma.album.findUnique({ where: { id: params.id } });
  if (!album) return notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-semibold mb-2">{album.name}</h1>
      <p className="text-zinc-400 mb-6">Album is being prepared.</p>
      <div className="rounded-2xl border border-zinc-800 p-6 text-zinc-400">
        Coming soon: render from Drive folder <code>{album.driveFolderId}</code>
      </div>
    </div>
  );
}