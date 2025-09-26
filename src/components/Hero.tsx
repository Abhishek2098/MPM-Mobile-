 // src/components/Hero.tsx
export default function Hero() {
  return (
    <section id="hero" className="mx-auto max-w-7xl px-6 py-20">
      <p className="text-xs tracking-[0.2em] text-zinc-400">MPM STUDIOS</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
        Story-driven photography for brands & people.
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-300">
        Portraits, products, and places—captured with intention. Available for
        editorial, commercial, and events.
      </p>
      <div className="mt-8 flex gap-3">
        <a href="#contact" className="rounded-lg bg-white/10 px-4 py-2 text-sm hover:bg-white/20">
          Book a shoot
        </a>
        <a href="#work" className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/10">
          View portfolio
        </a>
      </div>
    </section>
  );
}
