"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type Props = {
  id: string;
  url: string;
  alt?: string | null;
};

export default function AdminImageItem({ id, url, alt: initialAlt }: Props) {
  const router = useRouter();
  const [alt, setAlt] = useState(initialAlt ?? "");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const save = async () => {
    setErr(null);
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/images/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _action: "update", alt }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Save failed");
      router.refresh();
    } catch (e: any) {
      setErr(e?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!confirm("Delete this image?")) return;
    setErr(null);
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/images/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _action: "delete" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Delete failed");
      router.refresh();
    } catch (e: any) {
      setErr(e?.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <li className="rounded-lg overflow-hidden border border-white/10 bg-black/20">
      <div className="relative aspect-[3/4]">
        <Image src={url} alt={alt || ""} fill className="object-cover" />
      </div>

      <div className="px-3 py-2 space-y-2">
        <div className="flex gap-2">
          <input
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder="Caption"
            className="h-9 flex-1 rounded border border-white/10 bg-white/5 px-2 text-sm"
          />
          <button
            onClick={save}
            disabled={saving || deleting}
            className="inline-flex h-9 items-center rounded bg-white px-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>

        <button
          onClick={remove}
          disabled={saving || deleting}
          className="inline-flex h-8 items-center rounded border border-red-500/30 px-3 text-xs text-red-300 hover:bg-red-500/10 disabled:opacity-60"
        >
          {deleting ? "Deleting…" : "Delete"}
        </button>

        {err && <p className="text-sm text-red-300">{err}</p>}
      </div>
    </li>
  );
}