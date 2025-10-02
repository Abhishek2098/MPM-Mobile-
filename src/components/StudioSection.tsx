import Image from "next/image";

export default function StudioSection() {
  return (
    <section id="studio" className="mx-auto max-w-7xl px-6 sm:px-8 py-10 sm:py-12">
      <header className="mb-8">
        <p className="text-xs tracking-[0.2em] text-zinc-400 uppercase">Studio</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-semibold">Behind the lens</h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Minimal gear, natural light, and an eye for timing. MPM Studios focuses on
          clean, story-driven imagery for brands and people.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Portrait / studio shot */}
        <div className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
          <Image
            src="https://picsum.photos/seed/studio/1200/1500"
            alt="Studio portrait"
            width={1200}
            height={1500}
            className="aspect-[4/5] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>

        {/* Copy / quick facts */}
        <div className="space-y-6">
          <p className="text-zinc-300 leading-relaxed">
            
            I keep sets small and nimble—whether on location or in-studio—so we can
            move fast and keep things real. From pre-production to final edits,
            the process is designed to be smooth and collaborative.
          </p>

          <dl className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
              <dt className="text-xs uppercase tracking-wider text-zinc-400">Turnaround</dt>
              <dd className="mt-1 text-lg">3–5 days</dd>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
              <dt className="text-xs uppercase tracking-wider text-zinc-400">Deliverables</dt>
              <dd className="mt-1 text-lg">Web + Print</dd>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
              <dt className="text-xs uppercase tracking-wider text-zinc-400">Location</dt>
              <dd className="mt-1 text-lg">Bengaluru • Travel</dd>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
              <dt className="text-xs uppercase tracking-wider text-zinc-400">Availability</dt>
              <dd className="mt-1 text-lg">Weekdays</dd>
            </div>
          </dl>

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
