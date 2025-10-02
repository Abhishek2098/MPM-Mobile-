import Hero from "@/components/Hero";
import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import ServicesHero from "@/components/services/ServicesHero";
//import ServicesHero from "@/services/ServicesHero"; // or your services entry
import StudioSection from "@/components/StudioSection";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";

export default function Page() {
  return (
    <main className="min-h-screen">
      <section id="hero"><Hero /></section>

      <section id="work" className="pt-24 scroll-mt-24">
        <FeaturedWorkSection />
      </section>

      <section id="services" className="pt-24 scroll-mt-24">
        <ServicesHero />
      </section>

      <section id="studio" className="pt-24 scroll-mt-24">
        <StudioSection />
      </section>

      <section id="about" className="pt-24 scroll-mt-24">
        <AboutSection />
      </section>

      <section id="testimonials" className="pt-24 scroll-mt-24">
        <Testimonials />
      </section>

      <section id="contact" className="pt-24 scroll-mt-24">
        <ContactCTA />
      </section>
    </main>
  );
}
