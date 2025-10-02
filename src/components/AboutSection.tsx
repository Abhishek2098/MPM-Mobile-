import Image from "next/image";

export default function AboutSection() {
  return (
<section id="about" className="mx-auto max-w-7xl px-6 sm:px-8 py-10 sm:py-12">
      <header className="mb-8">
        <p className="text-xs tracking-[0.2em] text-zinc-400 uppercase">About</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-semibold">
          Modern, story-driven photography for brands & people.
        </h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Clean, editorial images that feel natural—built for web, social, and print.
          Calm sets, real expression, and crisp finishing.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[200px_1fr] items-start">
        {/* Tiny portrait (stock) */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
          <Image
            src="https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=800&auto=format&fit=crop"
            alt="Portrait"
            width={800}
            height={1000}
            className="aspect-[4/5] w-full object-cover"
            sizes="200px"
            priority
          />
        </div>

        {/* Story + approach + clients */}
        <div className="space-y-8">
          <p className="text-zinc-300 leading-relaxed">
            MPM Studios works with founders, teams, and editors to create images that
            read fast and feel true. We favor simple setups, thoughtful timing, and a
            light footprint—so subjects relax and the story leads.
          </p>

          {/* Approach: 3 steps */}
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { t: "Pre-production", d: "Call, mood, schedule, and shotlist aligned." },
              { t: "Shoot day", d: "Small crew, precise light, real direction." },
              { t: "Delivery", d: "Selects in 24h, finals in 3–5 days." },
            ].map((s) => (
              <div key={s.t} className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5">
                <h3 className="text-sm font-medium">{s.t}</h3>
                <p className="mt-2 text-sm text-zinc-400">{s.d}</p>
              </div>
            ))}
          </div>

          {/* Clients/press placeholders */}
          <div>
            <p className="text-xs tracking-[0.2em] text-zinc-500 uppercase">Trusted by</p>
            <ul className="mt-3 flex flex-wrap gap-3 text-sm text-zinc-400">
              <li>Acme Foods</li>
              <li>Northline</li>
              <li>Daily Journal</li>
              <li>Studio 9</li>
              <li>Orbit Tech</li>
            </ul>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200 transition-colors"
          >
            Book a shoot →
          </a>

        </div>
      </div>
    </section>
  );
}
