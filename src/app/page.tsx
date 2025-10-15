import Hero from "@/components/Hero";
import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import ServicesHero from "@/components/services/ServicesHero";
import StudioSection from "@/components/StudioSection";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import PortfolioSection  from "@/components/PortfolioSection";

export default function Page() {
  return (
    <>
      <Hero />
      <FeaturedWorkSection />



      <section id="portfolio" className="section">
        <PortfolioSection />
      </section>

      <section id="services" className="section">
        <ServicesHero />
      </section>

      <section id="studio" className="section">
        <StudioSection />
      </section>
      
      <section id="about" className="section">
        <AboutSection />
      </section>

      <section id="testimonials" className="section">
        <Testimonials />
      </section>
      
      <section id="contact" className="section">
        <ContactCTA />
      </section>
    
      

    </>
  );
}