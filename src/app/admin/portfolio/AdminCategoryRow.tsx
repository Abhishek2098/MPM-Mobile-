"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStatusBanner } from "@/components/ui/status-banner";

export default function AdminCategoryRow({
  id,
  name: initialName,
  order: initialOrder,
  slug,
  imagesCount,
}: {
  id: string;
  name: string;
  order: number;
  slug: string;
  imagesCount: number;
}) {
  const [name, setName] = useState(initialName);
  const [order, setOrder] = useState<number>(initialOrder ?? 0);
  const [busy, setBusy] = useState<"save" | "del" | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const router = useRouter();
  const banner = useStatusBanner();

  async function save() {
    try {
      setBusy("save");
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, order }),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) throw new Error(json?.error || "Update failed");
      banner.show({ type: "success", message: "Category updated" });
      router.refresh();
    } catch (e: any) {
      banner.show({ type: "error", message: e?.message || "Failed to update" });
    } finally {
      setBusy(null);
    }
  }

  async function remove() {
    try {
      setBusy("del");
      const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok || !json?.ok) throw new Error(json?.error || "Delete failed");
      banner.show({ type: "success", message: "Category deleted" });
      setConfirmOpen(false);
      router.refresh();
    } catch (e: any) {
      banner.show({ type: "error", message: e?.message || "Failed to delete" });
    } finally {
      setBusy(null);
    }
  }

  return (
    <li className="py-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div>
            <label className="block text-xs text-zinc-400">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 h-9 w-64 rounded-md border border-white/10 bg-white/5 px-3 text-sm outline-none focus:border-white/20"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-400">Order</label>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="mt-1 h-9 w-24 rounded-md border border-white/10 bg-white/5 px-3 text-sm outline-none focus:border-white/20"
            />
          </div>
          <div className="text-xs text-zinc-400 sm:ml-2">{imagesCount} images</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href={`/admin/portfolio/${slug}`}
          className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
        >
          Manage
        </Link>
        <button
          onClick={save}
          disabled={busy === "save"}
          className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-60"
        >
          {busy === "save" ? "Saving…" : "Save"}
        </button>
        <button
          onClick={() => setConfirmOpen(true)}
          disabled={busy === "del"}
          className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-sm text-red-300 hover:bg-red-500/20 disabled:opacity-60"
        >
          Delete
        </button>
      </div>

      {/* tiny confirm */}
      {confirmOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setConfirmOpen(false)} />
          <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#111] p-5 shadow-xl">
            <h3 className="text-lg font-semibold">Delete “{initialName}”?</h3>
            <p className="mt-1 text-sm text-zinc-400">
              All images in this category will be removed.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setConfirmOpen(false)}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={remove}
                disabled={busy === "del"}
                className="rounded-md border border-red-500/30 bg-red-500/20 px-3 py-1.5 text-sm text-red-200 hover:bg-red-500/30 disabled:opacity-60"
              >
                {busy === "del" ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}