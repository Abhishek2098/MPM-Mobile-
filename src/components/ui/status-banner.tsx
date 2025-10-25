"use client";

import { createContext, useContext, useRef, useState } from "react";

type Variant = "info" | "success" | "error";

type ShowArg =
  | string
  | {
      message: string;
      type?: Variant;
    };

type ShowOpts = {
  /** ms; default 2500 for success, 3500 otherwise */
  duration?: number;
};

type Ctx = {
  show: (arg: ShowArg, opts?: ShowOpts) => void;
  hide: () => void;
};

const BannerCtx = createContext<Ctx | null>(null);

/** Hook */
export function useStatusBanner() {
  const ctx = useContext(BannerCtx);
  if (!ctx) throw new Error("useStatusBanner must be used inside <BannerProvider>");
  return ctx;
}

/** Provider (renders the banner internally) */
export function BannerProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [variant, setVariant] = useState<Variant>("info");
  const timerRef = useRef<number | null>(null);

  function hide() {
    setOpen(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function show(arg: ShowArg, opts?: ShowOpts) {
    const msg = typeof arg === "string" ? arg : arg.message;
    const v: Variant = typeof arg === "string" ? "info" : arg.type ?? "info";
    const dur =
      typeof opts?.duration === "number" ? opts.duration : v === "success" ? 2500 : 3500;

    setMessage(msg);
    setVariant(v);
    setOpen(true);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpen(false), dur) as unknown as number;
  }

  return (
    <BannerCtx.Provider value={{ show, hide }}>
      {children}
      <StatusBanner open={open} message={message} variant={variant} onClose={hide} />
    </BannerCtx.Provider>
  );
}

/** Presentational component (string props only) */
export function StatusBanner({
  open,
  message,
  variant,
  onClose,
}: {
  open: boolean;
  message: string;
  variant: Variant;
  onClose?: () => void;
}) {
  return (
    <div
      aria-live="polite"
      className={[
        "fixed left-1/2 top-3 z-[100] -translate-x-1/2",
        "transition-all duration-200",
        open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3 pointer-events-none",
      ].join(" ")}
    >
      <div
        className={[
          "flex items-center gap-3 rounded-xl px-4 py-2 shadow-lg border",
          "bg-zinc-900/95 backdrop-blur",
          variant === "success" ? "border-emerald-500/40" : "",
          variant === "error" ? "border-red-500/40" : "",
          variant === "info" ? "border-zinc-700/60" : "",
        ].join(" ")}
      >
        <span>
          {variant === "success" ? "✅" : variant === "error" ? "⚠️" : "ℹ️"}
        </span>
        <span className="text-sm">{message}</span>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-2 text-xs rounded-md border border-white/10 px-2 py-1 hover:bg-white/10"
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}