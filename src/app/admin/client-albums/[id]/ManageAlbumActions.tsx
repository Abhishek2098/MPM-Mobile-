// src/app/admin/client-albums/[id]/ManageAlbumActions.tsx
"use client";

import { useState } from "react";
import { useStatusBanner } from "@/components/ui/status-banner";

type EditAlbumProps = {
  id: string;
  initialName: string;
  initialDriveId: string;
};

export function EditAlbum({ id, initialName, initialDriveId }: EditAlbumProps) {
  const [name, setName] = useState(initialName);
  const [driveId, setDriveId] = useState(initialDriveId);
  const { show } = useStatusBanner();

  async function onSave() {
    if (!name.trim() || !driveId.trim()) {
      show({ type: "error", message: "Name and Drive folder ID are required" });
      return;
    }
    const res = await fetch(`/api/admin/albums/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, driveFolderId: driveId }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      show({ type: "error", message: data?.error || "Update failed" });
    } else {
      show({ type: "success", message: "Album updated" });
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-zinc-400 mb-1">Name</label>
          <input
            className="w-full rounded-md bg-black/30 border border-white/10 px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Album name"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-400 mb-1">Drive folder ID</label>
          <input
            className="w-full rounded-md bg-black/30 border border-white/10 px-3 py-2"
            value={driveId}
            onChange={(e) => setDriveId(e.target.value)}
            placeholder="1AbcDEF..."
          />
        </div>
      </div>
      <div>
        <button
          onClick={onSave}
          className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
        >
          Save
        </button>
      </div>
    </div>
  );
}

type NewShareProps = { albumId: string };

export function NewShare({ albumId }: NewShareProps) {
  const { show } = useStatusBanner();
  const [days, setDays] = useState(30);

  async function onCreate() {
    const res = await fetch(`/api/admin/albums/${albumId}/shares`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ days }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      show({ type: "error", message: data?.error || "Failed to create share" });
    } else {
      show({ type: "success", message: "Share link created" });
      // Soft refresh list
      location.reload();
    }
  }

  return (
    <div className="flex items-center gap-3">
      <input
        type="number"
        min={1}
        className="w-24 rounded-md bg-black/30 border border-white/10 px-3 py-2"
        value={days}
        onChange={(e) => setDays(parseInt(e.target.value || "1", 10))}
      />
      <span className="text-sm text-zinc-400">days</span>
      <button
        onClick={onCreate}
        className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10"
      >
        Create share
      </button>
    </div>
  );
}

type Share = { id: string; token: string; expiresAt: string | null };
type ShareListProps = { albumId: string; shares: Share[] };

export function ShareList({ albumId, shares }: ShareListProps) {
  const { show } = useStatusBanner();

  async function remove(id: string) {
    const res = await fetch(`/api/admin/albums/${albumId}/shares/${id}`, {
      method: "DELETE",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      show({ type: "error", message: data?.error || "Failed to delete share" });
    } else {
      show({ type: "success", message: "Share removed" });
      location.reload();
    }
  }

  if (shares.length === 0) {
    return <div className="text-sm text-zinc-400">No share links yet.</div>;
  }

  return (
    <ul className="space-y-2">
      {shares.map((s) => (
        <li key={s.id} className="flex items-center justify-between rounded-md border border-white/10 p-2">
          <div className="text-xs text-zinc-300 truncate">
            <div>Token: <code className="text-zinc-400">{s.token}</code></div>
            {s.expiresAt && <div>Expires: {new Date(s.expiresAt).toLocaleString()}</div>}
          </div>
          <button
            onClick={() => remove(s.id)}
            className="rounded-md border border-red-500/30 text-red-300 px-3 py-1.5 text-xs hover:bg-red-500/10"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}