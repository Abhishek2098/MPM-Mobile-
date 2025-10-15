"use client";

import { useEffect } from "react";

type Props = {
  open: boolean;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  tone?: "danger" | "default";
  onConfirm: () => void;
  onClose: () => void; // fires on cancel/close
};

export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  tone = "default",
  onConfirm,
  onClose,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const confirmClasses =
    tone === "danger"
      ? "bg-red-500 text-white hover:bg-red-400"
      : "bg-white text-zinc-900 hover:bg-zinc-100";

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center"
      aria-modal="true"
      role="dialog"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* panel */}
      <div className="relative z-[61] w-[92vw] max-w-md rounded-2xl border border-white/10 bg-[#121214] p-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <div
            className={`mt-1 h-6 w-6 shrink-0 rounded-full ${
              tone === "danger" ? "bg-red-500/20" : "bg-emerald-500/20"
            } flex items-center justify-center`}
            aria-hidden
          >
            <svg width="14" height="14" viewBox="0 0 24 24" className={tone === "danger" ? "text-red-400" : "text-emerald-400"}>
              <path fill="currentColor" d="M12 2L1 21h22L12 2Zm0 5l7 12H5L12 7Zm-1 3v5h2v-5h-2Zm0 6v2h2v-2h-2Z"/>
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{message}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            className="h-9 rounded-lg border border-white/10 px-3 text-sm text-zinc-200 hover:bg-white/10"
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={`h-9 rounded-lg px-3 text-sm font-medium ${confirmClasses}`}
            onClick={onConfirm}
            autoFocus
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}