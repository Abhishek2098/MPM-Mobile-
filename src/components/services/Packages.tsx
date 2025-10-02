// src/components/services/Packages.tsx
import Image from "next/image";

const cards = [
  {
    title: "Portraits",
    blurb:
      "Headshots, lifestyle, and editorial portraits—on location or in-studio.",
    bullets: ["Individuals", "Teams", "Actors / Models"],
    img: "https://picsum.photos/seed/portraits/800/600",
  },
  {
    title: "Product & Brand",
    blurb:
      "Clean, consistent imagery for campaigns, catalogs, and e-commerce.",
    bullets: ["Studio product", "Lookbooks", "Social campaigns"],
    img: "https://picsum.photos/seed/product/800/600",
  },
  {
    title: "Events",
    blurb:
      "Coverage that feels present without getting in the way—so moments lead.",
    bullets: ["Corporate", "Launches", "Private / weddings"],
    img: "https://picsum.photos/seed/events/800/600",
  },
];

export default function Packages() {
  return (
    <section aria-labelledby="packages-title">
      <div className="mb-4">
        <h2 id="packages-title" className="text-2xl sm:text-3xl font-semibold">
          What I offer
        </h2>
        <p className="mt-2 text-zinc-400">
          Simple packages and day-rates. Travel worldwide.
        </p>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => (
          <li
            key={i}
            className="group rounded-2xl border border-zinc-800 bg-zinc-900/30 overflow-hidden shadow-[0_1px_0_rgba(255,255,255,0.05)_inset] hover:shadow-lg transition-shadow"
          >
            <div className="overflow-hidden">
              <Image
                src={c.img}
                alt={c.title}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              />
            </div>

            <div className="p-5">
              <h3 className="text-lg font-medium">{c.title}</h3>
              <p className="mt-1 text-sm text-zinc-400">{c.blurb}</p>
              <ul className="mt-3 space-y-1 text-sm text-zinc-400">
                {c.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-[7px] size-[6px] rounded-full bg-zinc-600/70" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4">
                <a
                  href="/#contact"
                  className="inline-flex items-center rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200 transition"
                >
                  Get a quote →
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
