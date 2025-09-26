import SectionHeader from "@/components/SectionHeader";


export default function FeaturedWorkSection() {
  const imgs = Array.from({ length: 6 }).map((_, i) => `https://picsum.photos/seed/fw${i}/800/1000`);

  return (

      <section id="work" className="max-w-6xl mx-auto px-6 py-16">
  <SectionHeader eyebrow="Featured" title="Selected Work" subtitle="A quick taste. Explore the full portfolio below." />
  <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
    {imgs.map((src, i) => (
      <img key={i} src={src} alt={`Featured ${i + 1}`} className="rounded-xl w-full aspect-[4/5] object-cover" />
    ))}
  </div>
</section>
 
  );


}
