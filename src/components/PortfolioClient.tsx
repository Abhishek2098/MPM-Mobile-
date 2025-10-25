"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { normalizeImageUrl } from "@/lib/images";

type Item = {
  id: string;
  url: string;
  alt?: string | null;
  categoryName: string;   // e.g., "Weddings"
  categorySlug: string;   // e.g., "weddings"
};

type Category = {
  name: string;           // "Weddings"
  slug: string;           // "weddings"
  count?: number;         // optional; if omitted we'll compute from items
};

export default function PortfolioClient({
  categories,
  items,
}: {
  categories: Category[];
  items: Item[];
}) {
  const [active, setActive] = useState<string>("all"); // "all" | categorySlug

  // Build a stable list of tabs: "All" + categories (sorted by your incoming order)
  const tabs = useMemo(
    () => [{ name: "All", slug: "all" as const }, ...categories.map(c => ({ name: c.name, slug: c.slug }))],
    [categories]
  );

  // Derive counts if not provided
  const countsBySlug = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of categories) {
      if (typeof c.count === "number") map.set(c.slug, c.count);
    }
    // If some counts missing, compute from items
    if (map.size !== categories.length) {
      for (const it of items) {
        map.set(it.categorySlug, (map.get(it.categorySlug) ?? 0) + 1);
      }
    }
    return map;
  }, [categories, items]);

  const filtered = useMemo(
    () => (active === "all" ? items : items.filter(i => i.categorySlug === active)),
    [active, items]
  );

  return (
    <div>
      {/* Filter pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {tabs.map(({ name, slug }) => {
          const isActive = active === slug;
          const count = slug === "all"
            ? items.length
            : (countsBySlug.get(slug) ?? 0);

          return (
            <button
              key={slug}
              onClick={() => setActive(slug)}
              aria-pressed={isActive}
              className={
                "rounded-full px-3 py-1.5 text-sm transition-colors border " +
                (isActive
                  ? "bg-white/10 border-zinc-600 text-zinc-100"
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700")
              }
            >
              {name}
              <span className="ml-1 opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <ul className="mt-6 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, i) => {
          const src = normalizeImageUrl(item.url);
          return (
            <li
              key={item.id}
              className="group overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/30"
            >
              <Image
                src={src}
                alt={item.alt || item.categoryName}
                width={1200}
                height={1600}
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                priority={i < 3}
              />
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm text-zinc-300 truncate">{item.alt || item.categoryName}</span>
                <span className="text-xs text-zinc-400">{item.categoryName}</span>
              </div>
            </li>
          );
        })}

        {filtered.length === 0 && (
          <li className="col-span-full py-12 text-center text-sm text-zinc-400">
            No images in this category yet.
          </li>
        )}
      </ul>
    </div>
  );
}