"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Item = { src: string; alt?: string };

export default function Lightbox({
  items,
  start = 0,
  onClose,
}: {
  items: Item[];
  start?: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(start);
  const wrap = (n: number) => (n + items.length) % items.length;

  // prevent background scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((v) => wrap(v + 1));
      if (e.key === "ArrowLeft") setI((v) => wrap(v - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // touch swipe
  const tStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    tStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!tStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - tStart.current.x;
    const dy = t.clientY - tStart.current.y;
    if (Math.abs(dx) > 40 && Math.abs(dy) < 60) {
      setI((v) => (dx < 0 ? wrap(v + 1) : wrap(v - 1)));
    }
    tStart.current = null;
  };

  const current = useMemo(() => items[i], [items, i]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* main image area (stop overlay close) */}
      <div
        className="absolute inset-0 flex items-center justify-center p-[max(16px,env(safe-area-inset-top))] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-full w-full">
          <Image
            src={current.src}
            alt={current.alt ?? ""}
            fill
            className="object-contain select-none"
            sizes="100vw"
            priority
            draggable={false}
          />
        </div>

        {/* --- Close: raised above next/prev hit areas --- */}
        <button
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          aria-label="Close"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-sm hover:bg-black/60"
        >
          Close
        </button>

        {/* Prev / Next hit areas (lower z so they don't cover Close) */}
        <button
          aria-label="Previous"
          onClick={() => setI((v) => wrap(v - 1))}
          className="absolute left-0 top-0 z-10 h-full w-[22%] max-w-[280px] text-left"
        >
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-md bg-black/40 px-2 py-1 text-xs opacity-70">
            ←
          </span>
        </button>
        <button
          aria-label="Next"
          onClick={() => setI((v) => wrap(v + 1))}
          className="absolute right-0 top-0 z-10 h-full w-[22%] max-w-[280px] text-right"
        >
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-black/40 px-2 py-1 text-xs opacity-70">
            →
          </span>
        </button>

        {/* caption */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-lg bg-black/35 px-3 py-1 text-xs text-white/90">
          {current.alt ?? "Image"} • {i + 1} / {items.length}
        </div>
      </div>
    </div>
  );
}