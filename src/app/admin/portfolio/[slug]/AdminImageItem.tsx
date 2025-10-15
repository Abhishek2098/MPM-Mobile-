// src/app/admin/portfolio/[slug]/AdminImageItem.tsx
"use client";

import { useState } from "react";
import { useStatusBanner } from "@/components/ui/status-banner";

type Props = {
  id: string;
  slug: string;
  initialAlt: string;
  initialOrder: number;
};

/* lightweight confirm dialog */
function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-[101] w-[92vw] max-w-sm rounded-2xl border border-white/10 bg-[#0b0b0c] p-5 shadow-2xl">
        <h3 className="text-base font-semibold mb-2">{title}</h3>
        <p className="text-sm text-zinc-300 mb-4">{message}</p>
        <div className="flex justify-end gap-2">
          <button
            className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="rounded-md bg-red-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminImageItem({ id, slug, initialAlt, initialOrder }: Props) {
  const [alt, setAlt] = useState(initialAlt);
  const [order, setOrder] = useState<number>(initialOrder ?? 0);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [askDelete, setAskDelete] = useState(false);

  const banner = useStatusBanner(); // << restore banner

  async function handleSave() {
    try {
      setSaving(true);
      const res = await fetch(`/api/admin/images/${id}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ alt, order, slug }), // slug helps revalidate the page
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Save failed");
      }
      banner.show({
        type: "success",
        message: "Caption saved.",
        key: `img-${id}-saved`,
      });
    } catch (e: any) {
      banner.show({
        type: "error",
        message: e?.message || "Could not save caption.",
        key: `img-${id}-save-error`,
      });
    } finally {
      setSaving(false);
    }
  }

  async function doDelete() {
    try {
      setDeleting(true);
      const res = await fetch(`/api/admin/images/${id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Delete failed");
      }
      banner.show({
        type: "success",
        message: "Image deleted.",
        key: `img-${id}-deleted`,
      });
      // Optimistic remove: refresh the page
      window.location.reload();
    } catch (e: any) {
      banner.show({
        type: "error",
        message: e?.message || "Could not delete image.",
        key: `img-${id}-delete-error`,
      });
    } finally {
      setDeleting(false);
      setAskDelete(false);
    }
  }

  return (
    <div className="p-3 border-t border-white/10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <label className="block text-xs text-zinc-400 mb-1">Caption / Alt</label>
          <input
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            className="h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 outline-none focus:border-white/20"
            placeholder="Describe the image…"
          />
        </div>

        <div className="flex items-end gap-2">
          <div>
            <label className="block text-xs text-zinc-400 mb-1">Order</label>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="h-10 w-[100px] rounded-lg border border-white/10 bg-white/5 px-3 outline-none focus:border-white/20"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="h-10 rounded-lg bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save"}
          </button>

          <button
            onClick={() => setAskDelete(true)}
            disabled={deleting}
            className="h-10 rounded-lg border border-red-500/40 bg-red-500/10 px-4 text-sm text-red-300 hover:bg-red-500/20 disabled:opacity-60"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Custom warning modal */}
      <ConfirmDialog
        open={askDelete}
        title="Delete image"
        message="This will permanently remove the image from this category."
        onCancel={() => setAskDelete(false)}
        onConfirm={doDelete}
      />
    </div>
  );
}