// src/components/services/ServicesHero.tsx
import SectionHeader from "@/components/SectionHeader";

type Service = { title: string; blurb: string };

const SERVICES: Service[] = [
  { title: "Portraits", blurb: "Clean, flattering, natural." },
  { title: "Product", blurb: "E-comm + lifestyle." },
  { title: "Editorial", blurb: "Candid, story-driven sets." },
  { title: "Brand", blurb: "Small campaigns, social kits." },
];

export default function ServicesHero() {
  return (
    // IMPORTANT: no container/padding here; the page’s <section id="services" className="section"> wraps this.
    <div className="space-y-6 md:space-y-8">
      <SectionHeader
        eyebrow="Services"
        title="What I offer"
        subtitle="Portraits, products, editorial, and brand stories—fast, consistent, and camera-ready for web and print."
      />

      {/* Cards */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {SERVICES.map((s) => (
          <li
            key={s.title}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:p-5"
          >
            <h3 className="text-sm font-medium">{s.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{s.blurb}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}