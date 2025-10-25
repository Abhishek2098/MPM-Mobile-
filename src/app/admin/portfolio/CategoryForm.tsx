"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStatusBanner } from "@/components/ui/status-banner";

export default function CategoryForm() {
  const [name, setName] = useState("");
  const [order, setOrder] = useState<number | "">("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const banner = useStatusBanner();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      banner.show({ type: "error", message: "Category name is required" });
      return;
    }
    try {
      setBusy(true);
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          order: typeof order === "number" ? order : undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json?.ok) throw new Error(json?.error || "Create failed");

      setName("");
      setOrder("");
      banner.show({ type: "success", message: "Category created" });
      router.refresh();
    } catch (e: any) {
      banner.show({ type: "error", message: e?.message || "Failed to create" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex items-end gap-3">
      <div>
        <label className="block text-xs text-zinc-400">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 h-9 w-56 rounded-md border border-white/10 bg-white/5 px-3 text-sm outline-none focus:border-white/20"
          placeholder="e.g. Weddings"
        />
      </div>
      <div>
        <label className="block text-xs text-zinc-400">Order</label>
        <input
          type="number"
          value={order}
          onChange={(e) => setOrder(e.target.value === "" ? "" : Number(e.target.value))}
          className="mt-1 h-9 w-28 rounded-md border border-white/10 bg-white/5 px-3 text-sm outline-none focus:border-white/20"
          placeholder="auto"
        />
      </div>
      <button
        type="submit"
        disabled={busy}
        className="h-9 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-60"
      >
        {busy ? "Adding…" : "Add"}
      </button>
    </form>
  );
}