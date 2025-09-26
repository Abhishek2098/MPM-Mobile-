import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";


export default function FeaturedWorkSection() {
  const imgs = Array.from({ length: 6 }).map((_, i) => `https://picsum.photos/seed/fw${i}/800/1000`);

  return (

      <section id="work" className="max-w-6xl mx-auto px-6 py-16">
  <SectionHeader eyebrow="Featured" title="Selected Work" subtitle="A quick taste. Explore the full portfolio below." />
  <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
    {imgs.map((src, i) => (
  <Image
    key={i}
    src={src}
    alt={`Featured ${i + 1}`}
    width={1200}          // pick a sensible intrinsic size
    height={1600}
    className="aspect-[3/4] w-full rounded-lg object-cover"
    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
    priority={i < 3}      // optional: eager-load the first row
  />
))}
  </div>
</section>


 
  );
  


}
