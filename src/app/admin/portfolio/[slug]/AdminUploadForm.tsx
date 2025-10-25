"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";

export default function AdminUploadForm({ categoryId, slug }: { categoryId: string; slug: string }) {
  const r = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [order, setOrder] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !url.trim()) {
      notify("Please select a file or paste an image URL.", "error");
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("categoryId", categoryId);
      fd.append("slug", slug);
      if (file) fd.append("file", file);
      if (url.trim()) fd.append("url", url.trim());
      if (alt.trim()) fd.append("alt", alt.trim());
      if (order !== "") fd.append("order", String(order));

      const res = await fetch("/api/admin/images", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Upload failed");

      notify("Image uploaded.", "success");
      // reset only on success
      setFile(null);
      setUrl("");
      setAlt("");
      setOrder("");
      r.refresh();
    } catch (err: any) {
      notify(err?.message || "Upload failed.", "error", 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3">
      <div className="md:col-span-4">
        <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">Image file</label>
        <input
          type="file"
          accept="image/*,.heic,.HEIC"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="mt-1 block w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm"
        />
      </div>

      <div className="md:col-span-4">
        <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">OR image URL</label>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://…"
          className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm"
        />
      </div>

      <div className="md:col-span-2">
        <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">Caption</label>
        <input
          value={alt}
          onChange={(e) => setAlt(e.target.value)}
          className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm"
          placeholder="Optional"
        />
      </div>

      <div className="md:col-span-1">
        <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">Order</label>
        <input
          type="number"
          value={order}
          onChange={(e) => setOrder(e.target.value === "" ? "" : Number(e.target.value))}
          className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm"
          placeholder="0"
        />
      </div>

      <div className="md:col-span-1 flex items-end">
        <button
          type="submit"
          disabled={loading}
          className="h-10 w-full rounded-lg bg-white px-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-50"
        >
          {loading ? "Uploading…" : "Upload"}
        </button>
      </div>
    </form>
  );
}