// src/app/admin/client-albums/ClientAlbumActions.tsx
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStatusBanner } from "@/components/ui/status-banner";

export function AlbumForm() {
  const [name, setName] = useState("");
  const [driveInput, setDriveInput] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { show } = useStatusBanner();

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !driveInput.trim()) {
      show({ type: "error", message: "Please enter name and Drive folder URL/ID." });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/albums", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, driveUrlOrId: driveInput }),
      });
      const data = await res.json().catch(() => ({} as any));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Create failed");

      show({ type: "success", message: "Album created." });
      setName("");
      setDriveInput("");
      router.refresh();
    } catch (err: any) {
      show({ type: "error", message: err?.message || "Create failed" });
    } finally {
      setLoading(false);
    }
  }

  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setDriveInput(text.trim());
    } catch {
      show({ type: "info", message: "Clipboard is unavailable in this context." });
    }
  }

  return (
    <form onSubmit={onCreate} className="w-full">
      <div className="grid items-center gap-3 md:grid-cols-[minmax(220px,1fr)_minmax(420px,2fr)_auto_auto]">
        <input
          aria-label="Album name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Album name"
          className="h-10 rounded-lg bg-zinc-900/40 border border-white/10 px-3
                     placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-white/10 focus:border-white/20"
        />
        <input
          aria-label="Drive folder URL or ID"
          value={driveInput}
          onChange={(e) => setDriveInput(e.target.value)}
          placeholder="Drive folder URL or ID"
          className="h-10 rounded-lg bg-zinc-900/40 border border-white/10 px-3 font-mono text-[13px]
                     placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-white/10 focus:border-white/20"
        />
        <button
          type="button"
          onClick={pasteFromClipboard}
          className="h-10 rounded-lg border border-white/10 px-3 text-sm hover:bg-white/10"
          title="Paste from clipboard"
        >
          Paste
        </button>
        <button
          type="submit"
          disabled={loading}
          className="h-10 rounded-lg border border-white/10 px-4 text-sm hover:bg-white/10 disabled:opacity-50"
        >
          {loading ? "Creating…" : "Create"}
        </button>
      </div>
      <p className="mt-2 text-xs text-zinc-500">
        Tip: paste the full Drive folder link or just the folder ID.
      </p>
    </form>
  );
}

export function DeleteButton({ id }: { id: string }) {
  "use client";
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { show } = useStatusBanner();

  async function handleDelete() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/albums/${id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({} as any));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Delete failed");
      show({ type: "success", message: "Album deleted." });
      setConfirmOpen(false);
      router.refresh();
    } catch (err: any) {
      show({ type: "error", message: err?.message || "Delete failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setConfirmOpen(true)}
        className="rounded-md border border-red-500/30 text-red-300 px-3 py-1.5 text-sm hover:bg-red-500/10 disabled:opacity-50"
      >
        Delete
      </button>

      {confirmOpen && (
        <div className="fixed inset-0 z-[60]">
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => (loading ? null : setConfirmOpen(false))}
          />
          {/* dialog */}
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-[61] mx-auto mt-32 w-[min(92vw,420px)] rounded-xl border border-white/10 bg-[#0B0B0C]/95 p-5 shadow-2xl"
          >
            <h3 className="text-base font-semibold mb-1">Delete this album?</h3>
            <p className="text-sm text-zinc-400">
              This removes the album and its share links from your site. (Files in Google
              Drive are not touched.)
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setConfirmOpen(false)}
                disabled={loading}
                className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="rounded-md border border-red-500/30 bg-red-500/10 text-red-300 px-3 py-1.5 text-sm hover:bg-red-500/20 disabled:opacity-50"
              >
                {loading ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}