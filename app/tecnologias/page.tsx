import ContactFormSection from "@/components/contact-form-section"
import { Footer } from "@/components/footer"
import Header from "@/components/header"
import { HeaderTecnologias } from "@/components/headerTecnologias"
import TechnologiesSection from "@/components/technologies-section"

export default function Tecnologias() {
    return (
        <div className="min-h-screen bg-slate-900">
            <Header />
            <HeaderTecnologias />
            <TechnologiesSection />
            <ContactFormSection />
            <Footer />

        </div>
    )
}
