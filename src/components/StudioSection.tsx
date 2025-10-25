// StudioSection.tsx
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";

export default function StudioSection() {
  return (
    // no outer container/padding here
    <div className="space-y-6 md:space-y-8">
      <SectionHeader
        eyebrow="Studio"
        title="Behind the lens"
        subtitle="Minimal gear, natural light, and an eye for timing. MPM Studios focuses on clean, story-driven imagery for brands and people."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
        {/* Big image */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="relative aspect-[4/5]">
            <Image
              src="https://picsum.photos/seed/studio/1600/2000"
              alt="Studio preview"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              priority={false}
            />
          </div>
        </div>

        {/* Copy + facts */}
        <div className="space-y-6 md:space-y-8">
          <p className="text-sm md:text-base leading-relaxed text-zinc-300">
            I keep sets small and nimble—whether on location or in-studio—so we can
            move fast and keep things real. From pre-production to final edits, the
            process is designed to be smooth and collaborative.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Turnaround</p>
              <p className="mt-1 text-sm">3–5 days</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Deliverables</p>
              <p className="mt-1 text-sm">Web + Print</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Location</p>
              <p className="mt-1 text-sm">Bengaluru · Travel</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">Availability</p>
              <p className="mt-1 text-sm">Weekdays</p>
            </div>
          </div>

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