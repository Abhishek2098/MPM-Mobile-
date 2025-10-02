"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";

const CATEGORIES = ["All", "Weddings", "Portraits", "Fashion", "Product", "Studio"] as const;
type Category = (typeof CATEGORIES)[number];

const ITEMS: Array<{ id: string; cat: Category; src: string; alt: string }> = [
  { id: "w1", cat: "Weddings", src: "https://picsum.photos/seed/w1/800/1000", alt: "Weddings 1" },
  { id: "p1", cat: "Portraits", src: "https://picsum.photos/seed/p1/800/1000", alt: "Portraits 2" },
  { id: "f1", cat: "Fashion", src: "https://picsum.photos/seed/f1/800/1000", alt: "Fashion 3" },
  { id: "pr1", cat: "Product", src: "https://picsum.photos/seed/pr1/800/1000", alt: "Product 4" },
  { id: "s1", cat: "Studio", src: "https://picsum.photos/seed/s1/800/1000", alt: "Studio 5" },
  { id: "w2", cat: "Weddings", src: "https://picsum.photos/seed/w2/800/1000", alt: "Weddings 6" },
  { id: "p2", cat: "Portraits", src: "https://picsum.photos/seed/p2/800/1000", alt: "Portraits 7" },
  { id: "f2", cat: "Fashion", src: "https://picsum.photos/seed/f2/800/1000", alt: "Fashion 8" },
  { id: "pr2", cat: "Product", src: "https://picsum.photos/seed/pr2/800/1000", alt: "Product 9" },
  { id: "s2", cat: "Studio", src: "https://picsum.photos/seed/s2/800/1000", alt: "Studio 10" },
  { id: "w3", cat: "Weddings", src: "https://picsum.photos/seed/w3/800/1000", alt: "Weddings 11" },
  { id: "p3", cat: "Portraits", src: "https://picsum.photos/seed/p3/800/1000", alt: "Portraits 12" },
];

export default function PortfolioSection() {
  const [active, setActive] = useState<Category>("All");
  const data = active === "All" ? ITEMS : ITEMS.filter(i => i.cat === active);

  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-6 sm:px-8 py-24">
      <SectionHeader
        eyebrow="Portfolio"
        title="Browse by category"
        subtitle=""
      />

      {/* Filter pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {CATEGORIES.map(cat => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={isActive}
              className={
                "rounded-full px-3 py-1.5 text-sm transition-colors border " +
                (isActive
                  ? "bg-white/10 border-zinc-600 text-zinc-100"
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700")
              }
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <ul className="mt-6 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((item, i) => (
          <li key={item.id} className="group overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/30">
            <Image
              src={item.src}
              alt={item.alt}
              width={1200}
              height={1600}
              className="aspect-[3/4] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              priority={i < 3}
            />
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm text-zinc-300">{item.alt}</span>
              <span className="text-xs text-zinc-400">{item.cat}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
