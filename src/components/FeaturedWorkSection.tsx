"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import Lightbox from "@/components/ui/Lightbox";

const IMGS = Array.from({ length: 9 }).map((_, i) => ({
  src: `https://picsum.photos/seed/fw${i}/1200/1600`,
  alt: `Featured ${i + 1}`,
}));

export default function FeaturedWorkSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="work" className="section overflow-x-clip">
      <SectionHeader
        eyebrow="Featured"
        title="Selected Work"
        subtitle="A quick taste. Explore the full portfolio below."
      />

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {IMGS.map((img, i) => (
          <li key={i} className="group relative overflow-hidden card-chrome">
            <span className="card-shine" aria-hidden="true" />
            <button
              onClick={() => setOpen(i)}
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={i === 0}
                />
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox items={IMGS} start={open} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}