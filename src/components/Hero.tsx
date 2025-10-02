export default function Hero() {
  return (
    <section id="hero" className="mx-auto max-w-7xl px-6 pt-10 sm:px-8">
      <h1 className="text-left text-balance max-w-[22ch] text-5xl font-semibold leading-[1.06] tracking-tight sm:text-7xl">
        Timeless photography with a cinematic eye.
      </h1>

      <p className="mt-4 text-zinc-400">
        Weddings • Portraits • Editorial • Product
      </p>

      <div className="mt-8 flex gap-3">
        <a
          href="#contact"
          className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200 transition-colors"
        >
          Book a shoot
        </a>
        <a
          href="#work"
          className="inline-flex items-center rounded-lg border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors"
        >
          View Work
        </a>
      </div>

      <p className="mt-6 text-xs text-zinc-500">Mumbai • 85mm • 2024</p>
    </section>
  );
}
