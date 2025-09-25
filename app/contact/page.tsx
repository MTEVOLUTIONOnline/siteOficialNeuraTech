import ContactFormSection from "@/components/contact-form-section"
import { Footer } from "@/components/footer"
import Header from "@/components/header"

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <ContactFormSection />
      <Footer />

    </div>
  )
}
