import ContactFormSection from "@/components/contact-form-section"
import { Footer } from "@/components/footer"
import Header from "@/components/header"
import { Headservicos } from "@/components/Headservicos"
import ServicesSection from "@/components/services-section"

export default function Servicos() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <Headservicos />
      <ServicesSection />
      <ContactFormSection />
            <Footer />
      
    </div>
  )
}
