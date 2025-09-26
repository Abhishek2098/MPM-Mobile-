export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <p className="text-xs tracking-[0.2em] text-zinc-400">MPM STUDIOS</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
        Story-driven photography for brands & people.
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-300">
        Portraits, products, and places—captured with intention. Editorial, commercial, and events.
      </p>

      <div className="mt-8 flex gap-3">
        <a href="#contact" className="rounded-lg bg-white/10 px-4 py-2 text-white hover:bg-white/20">Book a shoot</a>
        <a href="#work" className="rounded-lg border border-white/15 px-4 py-2 text-white hover:bg-white/25">View portfolio</a>
      </div>
    </section>
  );
}
