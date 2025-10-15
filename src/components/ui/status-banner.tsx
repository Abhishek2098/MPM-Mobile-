"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type BannerKind = "success" | "error" | "info";
type Banner = { key: string; type: BannerKind; message: string };

type Ctx = {
  items: Banner[];
  show: (opts: { type: BannerKind; message: string; key?: string; timeoutMs?: number }) => void;
  hide: (key: string) => void;
};

const BannerCtx = createContext<Ctx | null>(null);

export function BannerProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Banner[]>([]);

  const show: Ctx["show"] = useCallback(({ type, message, key, timeoutMs = 2500 }) => {
    const k = key ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setItems((prev) => [...prev.filter((b) => b.key !== k), { key: k, type, message }]);
    if (timeoutMs > 0) {
      setTimeout(() => setItems((prev) => prev.filter((b) => b.key !== k)), timeoutMs);
    }
  }, []);

  const hide: Ctx["hide"] = useCallback((key: string) => {
    setItems((prev) => prev.filter((b) => b.key !== key));
  }, []);

  const value = useMemo<Ctx>(() => ({ items, show, hide }), [items, show, hide]);

  return <BannerCtx.Provider value={value}>{children}</BannerCtx.Provider>;
}

export function useStatusBanner() {
  const ctx = useContext(BannerCtx);
  if (!ctx) throw new Error("useStatusBanner must be used inside <BannerProvider>");
  return { show: ctx.show, hide: ctx.hide };
}

/** Visual renderer — place once (e.g., in layout) */
export function StatusBanner() {
  const ctx = useContext(BannerCtx);
  if (!ctx) return null;
  const { items, hide } = ctx;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[9999] flex justify-center px-3">
      <div className="flex w-full max-w-xl flex-col gap-2">
        {items.map((b) => (
          <div
            key={b.key}
            className={[
              "pointer-events-auto rounded-xl border px-4 py-3 shadow-lg ring-1 backdrop-blur-md",
              b.type === "success" &&
                "bg-emerald-500/10 border-emerald-400/30 ring-emerald-400/20 text-emerald-100",
              b.type === "error" &&
                "bg-red-500/10 border-red-400/30 ring-red-400/20 text-red-100",
              b.type === "info" && "bg-white/10 border-white/20 ring-white/10 text-white",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="flex items-center gap-3">
              <span
                className={[
                  "inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-white",
                  b.type === "success" ? "bg-emerald-500/80" : "",
                  b.type === "error" ? "bg-red-500/80" : "",
                  b.type === "info" ? "bg-white/30" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {b.type === "success" ? "✓" : b.type === "error" ? "!" : "i"}
              </span>
              <p className="text-sm">{b.message}</p>
              <button
                className="ml-auto text-xs text-zinc-300/80 hover:text-white"
                onClick={() => hide(b.key)}
              >
                Dismiss
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}