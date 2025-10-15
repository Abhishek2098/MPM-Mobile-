"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminImageUploader({ categoryId }: { categoryId: string }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const file = fileRef.current?.files?.[0] ?? null;
    const urlTrimmed = url.trim();
    const altTrimmed = alt.trim();

    // --- client-side validation ---
    if (!file && !urlTrimmed) {
      setError("Pick a file or paste an image URL.");
      return;
    }
    if (urlTrimmed && !/^https?:\/\//i.test(urlTrimmed)) {
      setError("URL must start with http:// or https://");
      return;
    }

    // (Optional) size guard ~15MB
    if (file && file.size > 15 * 1024 * 1024) {
      setError("File too large. Max 15MB.");
      return;
    }

    const fd = new FormData();
    fd.append("categoryId", categoryId);
    if (file) fd.append("file", file);
    if (urlTrimmed) fd.append("url", urlTrimmed);
    if (altTrimmed) fd.append("alt", altTrimmed);

    setBusy(true);
    try {
      const res = await fetch("/api/admin/images", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({} as any));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `Upload failed (HTTP ${res.status})`);
      }

      // success: clear inputs and refresh list without leaving page
      if (fileRef.current) fileRef.current.value = "";
      setUrl("");
      setAlt("");
      router.refresh();
    } catch (err: any) {
      setError(err?.message || "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-6 space-y-3"
      noValidate
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5">
          <label className="text-xs text-zinc-400">Upload file</label>
          <input
            ref={fileRef}
            name="file"
            type="file"
            accept="image/*"
            className="block w-full text-sm"
            disabled={busy}
          />
        </div>

        <div className="md:col-span-5">
          <label className="text-xs text-zinc-400">…or Remote URL (Drive/Cloudinary)</label>
          <input
            name="url"
            placeholder="https://…"
            className="h-10 w-full rounded border border-white/10 bg-white/5 px-3"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={busy}
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs text-zinc-400">Alt/Caption (optional)</label>
          <input
            name="alt"
            placeholder="Caption"
            className="h-10 w-full rounded border border-white/10 bg-white/5 px-3"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            disabled={busy}
          />
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-10 items-center rounded-lg bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-60"
      >
        {busy ? "Uploading…" : "Add image"}
      </button>
    </form>
  );
}