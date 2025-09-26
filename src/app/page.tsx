import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import ServicesTeaser from "@/components/ServicesTeaser";
import Hero from "@/components/Hero";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0B0B0C] text-zinc-100 antialiased">
      <Hero />

      <section id="work">
        <FeaturedWorkSection />
      </section>

      <ServicesTeaser />
    </main>
  );
}
