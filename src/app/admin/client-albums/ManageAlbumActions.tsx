"use client";

import { useState } from "react";

/** Edit album */
export function EditAlbum({
  id,
  initialName,
  initialDriveId,
}: { id: string; initialName: string; initialDriveId: string }) {
  const [name, setName] = useState(initialName);
  const [driveId, setDriveId] = useState(initialDriveId);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg(null); setErr(null);
    try {
      const res = await fetch(`/api/admin/albums/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, driveFolderId: driveId }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.ok === false) throw new Error(json?.error || "Update failed");
      setMsg("Saved"); setTimeout(() => setMsg(null), 2500);
    } catch (e: any) {
      setErr(e?.message || "Failed"); setTimeout(() => setErr(null), 3500);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSave} className="grid grid-cols-1 md:grid-cols-12 gap-3">
      <div className="md:col-span-4">
        <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">Album name</label>
        <input className="h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 outline-none focus:border-white/20"
          value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="md:col-span-6">
        <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">Drive folder URL or ID</label>
        <input className="h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 outline-none focus:border-white/20"
          value={driveId} onChange={(e) => setDriveId(e.target.value)} />
      </div>
      <div className="md:col-span-2 flex items-end">
        <button type="submit" disabled={busy}
          className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-50">
          {busy ? "Saving…" : "Save"}
        </button>
      </div>
      {(msg || err) && (
        <div className="md:col-span-12">
          <div className={`mt-1 inline-flex items-center rounded-md px-3 py-1.5 text-sm ${err ? "bg-red-500/10 text-red-300" : "bg-emerald-500/10 text-emerald-300"}`}>
            {err || msg}
          </div>
        </div>
      )}
    </form>
  );
}

/** Create share */
export function NewShare({ albumId }: { albumId: string }) {
  const [days, setDays] = useState(30);
  const [busy, setBusy] = useState(false);
  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`/api/admin/albums/${albumId}/shares`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ days }),
    });
    if (res.ok) window.location.reload();
  }
  return (
    <form onSubmit={onCreate} className="flex items-end gap-3">
      <div>
        <label className="text-[11px] uppercase tracking-[.18em] text-zinc-400">Expires in</label>
        <input type="number" min={1}
          className="h-10 w-28 rounded-lg border border-white/10 bg-white/5 px-3 outline-none focus:border-white/20"
          value={days} onChange={(e) => setDays(Math.max(1, Number(e.target.value || 1)))} />
      </div>
      <button type="submit" disabled={busy}
        className="inline-flex h-10 items-center rounded-lg bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-50">
        {busy ? "Creating…" : "Create link"}
      </button>
    </form>
  );
}

/** Share list */
export function ShareList({
  albumId,
  shares,
}: {
  albumId: string;
  shares: Array<{ id: string; token: string; expiresAt: string | null; createdAt: string }>;
}) {
  async function onCopy(token: string) {
    const url = `${window.location.origin}/c/${token}`;
    await navigator.clipboard.writeText(url);
    alert("Link copied");
  }
  async function onDelete(shareId: string) {
    if (!confirm("Delete this share?")) return;
    const res = await fetch(`/api/admin/albums/${albumId}/shares/${shareId}`, { method: "DELETE" });
    if (res.ok) window.location.reload();
  }
  if (!shares?.length) return <div className="text-sm text-zinc-400">No share links yet.</div>;
  return (
    <ul className="divide-y divide-white/10">
      {shares.map((s) => {
        const exp = s.expiresAt ? new Date(s.expiresAt) : null;
        const expTxt = exp ? exp.toLocaleDateString() : "Never";
        const short = s.token.slice(0, 8) + "…";
        return (
          <li key={s.id} className="py-3 flex items-center justify-between">
            <div className="text-sm">
              <div className="text-zinc-200">/c/{short}</div>
              <div className="text-xs text-zinc-400">Expires: {expTxt}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => onCopy(s.token)}
                className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10">
                Copy link
              </button>
              <button onClick={() => onDelete(s.id)}
                className="rounded-md border border-white/10 px-3 py-1.5 text-sm hover:bg-white/10">
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Default bundle so `import Actions from "./ManageAlbumActions"` also works */
const ManageAlbumActions = { EditAlbum, NewShare, ShareList };
export default ManageAlbumActions;