import ContactFormSection from "@/components/contact-form-section"
import { Footer } from "@/components/footer"
import Header from "@/components/header"
import { PorqueNos } from "@/components/porque-nos"
import { AboutUs } from "@/components/sobre-nos"

export default function About() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <AboutUs />
      <PorqueNos />
      <ContactFormSection />
      <Footer />

    </div>
  )
}
