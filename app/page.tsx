import ClientLogosSection from "@/components/client-logos-section"
import ContactFormSection from "@/components/contact-form-section"
import CTASection from "@/components/cta-section"
import { Footer } from "@/components/footer"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import TechnologiesSection from "@/components/technologies-section"
import TechnologyDomainsSection from "@/components/technology-domains-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#10182b]">
      <Header />
      <HeroSection />
      <ServicesSection />
      <CTASection />
      <TechnologyDomainsSection />
      <TechnologiesSection />
      <ClientLogosSection />
      <ContactFormSection />
      <Footer />
    </div>
  )
}
