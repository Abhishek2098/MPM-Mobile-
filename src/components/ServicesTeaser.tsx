// src/components/ServicesTeaser.tsx
import SectionHeader from "./SectionHeader";

// src/components/services/ServicesTeaser.tsx
type Service = {
  title: string;
  blurb: string;
  bullets?: string[];
  cta?: { label: string; href: string };
};

const services: Service[] = [
  {
    title: "Portraits",
    blurb: "Headshots, lifestyle, editorial—on location or in studio.",
    bullets: ["Individuals", "Teams", "Actors / Models"],
    cta: { label: "Get a quote →", href: "/contact?service=portraits" },
  },
  {
    title: "Product & Brand",
    blurb:
      "Clean, consistent imagery for campaigns, catalogs, and e-commerce.",
    bullets: ["Studio product", "Lookbook", "Social campaigns"],
    cta: { label: "Get a quote →", href: "/contact?service=brand" },
  },
  {
    title: "Events",
    blurb: "Coverage that feels present without getting in the way.",
    bullets: ["Corporate", "Launches", "Weddings & private events"],
    cta: { label: "Get a quote →", href: "/contact?service=events" },
  },
];

export default function ServicesTeaser() {
  return (
   <section id="services" className="mx-auto max-w-7xl px-6 sm:px-8 py-10 sm:py-12">
      <p className="text-xs tracking-[0.3em] text-zinc-400">SERVICES</p>
      <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">What I offer</h2>
      <p className="mt-2 max-w-xl text-zinc-400">
        Flexible packages and day-rates. Travel worldwide.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article
            key={s.title}
            className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 shadow-sm ring-1 ring-white/5"
          >
            <h3 className="text-lg font-medium">{s.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{s.blurb}</p>

            {s.bullets?.length ? (
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {s.bullets.map((b) => (
                  <li key={b} className="list-disc pl-4 marker:text-zinc-500">
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}

            {s.cta ? (
              <a
                href={s.cta.href}
                className="mt-6 inline-block text-sm text-zinc-200 hover:text-white"
              >
                {s.cta.label}
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
