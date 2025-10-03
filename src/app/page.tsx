import Hero from "@/components/Hero";
import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import ServicesTeaser from "@/components/ServicesTeaser";
import StudioSection from "@/components/StudioSection";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";

export default function Page() {
  return (
    <>
      <section id="hero" className="py-24">
        <div className="container-x">
          <Hero />
        </div>
      </section>

      <section id="work" className="pt-24 scroll-mt-24">
        <div className="container-x">
          <FeaturedWorkSection />
        </div>
      </section>

      <section id="services" className="pt-24 scroll-mt-24">
        <div className="container-x">
          <ServicesTeaser />
        </div>
      </section>

      <section id="studio" className="pt-24 scroll-mt-24">
        <div className="container-x">
          <StudioSection />
        </div>
      </section>

      <section id="about" className="pt-24 scroll-mt-24">
        <div className="container-x">
          <AboutSection />
        </div>
      </section>

      <section id="testimonials" className="pt-24 scroll-mt-24">
        <div className="container-x">
          <Testimonials />
        </div>
      </section>

      <section id="contact" className="pt-24 scroll-mt-24">
        <div className="container-x">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}