import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import ServicesTeaser from "@/components/ServicesTeaser";
import Hero from "@/components/Hero";

export default function Page() {
  return (
   <main className="min-h-screen bg-[#0B0B0C] text-zinc-100 antialiased">
  <section id="hero"><Hero /></section>
  <section id="work" className="pt-24"><FeaturedWorkSection /></section>
  <section id="services" className="pt-24"><ServicesTeaser /></section>
  {/* later: <section id="studio" /> <section id="about" /> <section id="contact" /> */}
</main>
  )
}

