// src/services/ServicesHero.tsx
export default function ServicesHero() {
  return (
    <section aria-label="Services overview" className="mx-auto max-w-7xl px-6 sm:px-8">
      <header className="mb-8">
        <p className="text-xs tracking-[0.2em] text-zinc-400 uppercase">Services</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-semibold">What I offer</h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Portraits, products, editorial, and brand stories—fast, consistent, and camera-ready for web and print.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { t: "Portraits", d: "Clean, flattering, natural." },
          { t: "Product", d: "E-comm + lifestyle." },
          { t: "Editorial", d: "Candid, story-driven sets." },
          { t: "Brand", d: "Small campaigns, social kits." },
        ].map((x) => (
          <div key={x.t} className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
            <div className="font-medium">{x.t}</div>
            <div className="mt-1 text-sm text-zinc-400">{x.d}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
