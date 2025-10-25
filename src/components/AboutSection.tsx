// AboutSection.tsx
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";

export default function AboutSection() {
  return (
    // no outer container/padding; page.tsx provides <section className="section">
    <div className="space-y-6 md:space-y-8">
      <SectionHeader
        eyebrow="About"
        title="Modern, story-driven photography for brands & people."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
        {/* IMAGE */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            <div className="relative aspect-[4/3] md:aspect-[3/2]">
              {/* Replace the src with your real image path if you have one */}
              <Image
                src="https://picsum.photos/seed/about/1600/1200"
                alt="About MPM Studios"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 58vw"
                priority={false}
              />
            </div>
          </div>
        </div>

        {/* COPY / FACTS */}
        <div className="lg:col-span-5 space-y-6 md:space-y-8">
          <p className="text-sm md:text-base leading-relaxed text-zinc-300">
            Clean, editorial images that feel natural—built for web, social, and print.
            Calm sets, real expression, and crisp finishing.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            <li className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Focus</p>
              <p className="mt-1 text-sm">Portraits · Product · Editorial</p>
            </li>
            <li className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Tools</p>
              <p className="mt-1 text-sm">Mirrorless · Primes · Natural light</p>
            </li>
          </ul>

          <a
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 text-sm hover:bg-white/10"
          >
            Book a shoot →
          </a>
        </div>
      </div>
    </div>
  );
}