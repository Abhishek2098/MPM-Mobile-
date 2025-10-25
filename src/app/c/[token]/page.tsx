// src/app/c/[token]/page.tsx
import { prisma } from "@/lib/prisma";
import { requireCustomerForToken } from "@/lib/requireCustomerServer";
import { listDriveImages } from "@/lib/drive-server";
import AlbumGallery from "./AlbumGallery";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function ClientAlbumPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  await requireCustomerForToken(token);

  const share = await prisma.share.findFirst({
    where: { token },
    select: { album: { select: { name: true, driveFolderId: true } } },
  });

  const albumName = share?.album?.name ?? "Album";
  const driveId = share?.album?.driveFolderId ?? null;

  let images: { id: string; name?: string; mimeType?: string }[] = [];
  if (driveId) {
    try {
      const files = await listDriveImages(driveId);
      images = (files ?? [])
      .map((f: any) => ({
        id: f.id,
        name: f.name,
        mimeType: f.mimeType, // ⬅️ important
      }));
    } catch {}
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{albumName}</h1>
        <form action="/api/customer/logout" method="post">
          <button className="text-sm text-zinc-400 hover:text-white">Sign out</button>
        </form>
      </div>

      <InviteBar token={token} />

      {images.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-zinc-400">
          No images found in the Drive folder (or Drive not configured).
        </div>
      ) : (
        <AlbumGallery token={token} images={images} />
      )}
    </div>
  );
}

// helper (unchanged)
function InviteBar({ token }: { token: string }) {
  return (
    <form
      action={`/api/c/${token}/invite`}
      method="post"
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2"
    >
      <div className="text-sm font-medium">Invite others to view</div>
      <input type="hidden" name="token" value={token} />
      <input
        name="emails"
        placeholder="Invite by email (comma separated)"
        className="w-full rounded-md bg-black/20 border border-white/10 px-3 py-2 outline-none"
      />
      <div className="text-xs text-zinc-400">
        We’ll email them a link to this album. They’ll use their own email + OTP to access.
      </div>
      <button className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10">
        Send invites
      </button>
    </form>
  );
}