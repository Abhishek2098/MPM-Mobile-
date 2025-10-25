"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useBanner } from "@/components/ui/GlobalBanner"; // already added earlier

type Props = {
  id: string;                 // image id
  className?: string;         // optional styling for the trigger button
  onDeleted?: () => void;     // optional callback after delete
};

export default function DeleteImageButton({ id, className, onDeleted }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const banner = useBanner();

  async function handleDelete() {
    try {
      setBusy(true);
      const res = await fetch(`/api/admin/images/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Delete failed");

      banner.success("Image deleted");
      onDeleted?.();
      router.refresh();
    } catch (e: any) {
      banner.error(e?.message || "Delete failed");
    } finally {
      setBusy(false);
      setOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          "rounded-md border border-white/10 px-2 py-1 text-xs text-red-300 hover:bg-red-500/10"
        }
      >
        Delete
      </button>

      <ConfirmDialog
        open={open}
        tone="danger"
        title="Delete this image?"
        message="This will permanently remove the image from this category."
        confirmText={busy ? "Deleting…" : "Delete"}
        cancelText="Cancel"
        onConfirm={handleDelete}
        onClose={() => !busy && setOpen(false)}
      />
    </>
  );
}