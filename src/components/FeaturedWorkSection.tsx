// src/components/FeaturedWorkSection.tsx
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import SectionHeader from "@/components/SectionHeader";

const IMAGES: string[] = Array.from({ length: 9 }).map(
  (_, i) => `https://picsum.photos/seed/fw${i}/1200/1600`
);

export default function FeaturedWorkSection() {
  const [open, setOpen] = useState<number | null>(null);

  // Close on ESC for accessibility
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 sm:px-8 py-10 sm:py-12">
      <SectionHeader
        eyebrow="Featured"
        title="Selected Work"
        subtitle="A quick taste. Explore the full portfolio below."
      />

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {IMAGES.map((src, i) => (
          <li
            key={i}
            className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30"
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="block w-full text-left focus:outline-none"
              aria-label={`Open image ${i + 1}`}
            >
              <Image
                src={src}
                alt={`Featured ${i + 1}`}
                width={1200}
                height={1600}
                className="aspect-[3/4] w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                // first few eager so above-the-fold looks crisp
                loading={i > 2 ? "lazy" : "eager"}
                priority={i === 0}
              />
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/30 to-transparent" />
            </button>
          </li>
        ))}
      </ul>

      {/* Lightbox */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setOpen(null)}
        >
          <div
            className="max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={IMAGES[open]}
              alt={`Preview ${open + 1}`}
              width={1600}
              height={2000}
              className="w-full h-auto rounded-xl"
              sizes="100vw"
              priority
            />
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="rounded-lg border border-zinc-700 px-3 py-1.5 text-sm hover:bg-zinc-800/60"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}