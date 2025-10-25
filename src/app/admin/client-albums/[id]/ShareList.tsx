"use client";

import { useRouter } from "next/navigation";
import { useStatusBanner } from "@/components/ui/status-banner";

type Share = {
  id: string;
  token: string;
  expiresAt: string | null;
  createdAt?: string | Date;
};

export default function ShareList({
  albumId,
  shares,
}: {
  albumId: string;
  shares: Share[];
}) {
  const router = useRouter();
  const { show } = useStatusBanner();

  async function copyLink(token: string) {
    const url = `${location.origin}/c/${token}`;
    try {
      await navigator.clipboard.writeText(url);
      show({ type: "success", message: "Link copied" });
    } catch {
      show({ type: "error", message: "Copy failed" });
    }
  }

  async function delShare(shareId: string) {
    if (!confirm("Delete this share link?")) return;
    try {
      const res = await fetch(
        `/api/admin/albums/${albumId}/shares/${shareId}`,
        { method: "DELETE" }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Delete failed");
      show({ type: "success", message: "Share deleted" });
      router.refresh();
    } catch (e: any) {
      show({ type: "error", message: e?.message || "Delete failed" });
    }
  }

  if (!shares?.length) {
    return (
      <p className="text-sm text-zinc-400">
        No share links yet. Create one to generate a customer URL.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-white/10">
      {shares.map((s) => (
        <li key={s.id} className="py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="font-medium truncate">/c/{s.token}</div>
            <div className="text-xs text-zinc-400">
              {s.expiresAt ? `Expires: ${new Date(s.expiresAt).toLocaleString()}` : "No expiry"}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => copyLink(s.token)}
              className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
            >
              Copy link
            </button>
            <button
              onClick={() => delShare(s.id)}
              className="rounded-md border border-red-500/30 text-red-300 px-3 py-1.5 text-sm hover:bg-red-500/10"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}