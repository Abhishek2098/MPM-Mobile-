// src/components/FeaturedWorkSection.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import SectionHeader from "@/components/SectionHeader";

const imgs = Array.from({ length: 9 }).map(
  (_, i) => `https://picsum.photos/seed/fw${i}/1200/1600`
);

export default function FeaturedWorkSection() {
  const [open, setOpen] = useState<number | null>(null);

  // ESC to close (kept)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="work"
      className="py-12 md:py-16 overflow-x-clip scroll-mt-[56px] md:scroll-mt-[64px]"
    >
      <SectionHeader
        eyebrow="Featured"
        title="Selected Work"
        subtitle="A quick taste. Explore the full portfolio below."
      />

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {imgs.map((src, i) => (
          <li
            key={i}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30"
          >
            <button
              onClick={() => setOpen(i)}
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={src}
                  alt={`Featured ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={i === 0}
                  loading={i > 2 ? "lazy" : undefined}
                />
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </button>
          </li>
        ))}
      </ul>

      {/* Lightbox (no body/html scroll lock) */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop click closes */}
          <button
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute inset-0 h-full w-full"
          />

          <div className="absolute inset-0 flex items-center justify-center p-[max(16px,env(safe-area-inset-top))] sm:p-6">
            <div className="relative h-full w-full">
              <Image
                src={imgs[open]}
                alt={`Preview ${open + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>

            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}