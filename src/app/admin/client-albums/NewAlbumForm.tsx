"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStatusBanner } from "@/components/ui/status-banner";

export default function NewAlbumForm() {
  const [name, setName] = useState("");
  const [folder, setFolder] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { show } = useStatusBanner();

  const onAdd = async () => {
    const nameTrim = name.trim();
    const folderTrim = folder.trim();

    if (!nameTrim || !folderTrim) {
      show("Name and Drive folder URL/ID are required", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/albums", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: nameTrim, folder: folderTrim }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        show(data?.error || "Failed to create album", "error");
        return;
      }

      show("Album created", "success");
      setName("");
      setFolder("");
      router.refresh(); // pull the new list from server
    } catch (e: any) {
      show(e?.message || "Failed to create album", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Album name"
        className="h-9 w-56 rounded-md bg-zinc-900/40 border border-white/10 px-3 text-sm outline-none"
      />
      <input
        value={folder}
        onChange={(e) => setFolder(e.target.value)}
        placeholder="Drive folder URL or ID"
        className="h-9 min-w-0 flex-1 rounded-md bg-zinc-900/40 border border-white/10 px-3 text-sm outline-none"
      />
      <button
        onClick={onAdd}
        disabled={loading}
        className="h-9 rounded-md border border-white/10 px-3 text-sm hover:bg-white/10 disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </div>
  );
}