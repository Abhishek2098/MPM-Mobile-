export default function Hero() {
  return (
    <section id="hero" className="section overflow-x-clip">
      <div className="max-w-2xl">
        <h1 className="display display-title text-4xl md:text-6xl leading-tight">
          Timeless photography{" "}
          <br className="hidden md:block" />
          with a cinematic touch
        </h1>

        <p className="mt-3 text-sm md:text-base text-zinc-400">
          Weddings • Portraits • Editorial
        </p>

        <div className="mt-6 flex items-center gap-3">
          <a
            href="#portfolio"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 text-sm hover:bg-white/10"
          >
            See portfolio
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
          >
            Book a shoot
          </a>
        </div>
      </div>
    </section>
  );
}