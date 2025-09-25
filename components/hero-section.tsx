"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import CertificationBadges from "@/components/certification-badges"
import GeometricPattern from "@/components/geometric-pattern"

export default function HeroSection() {
  const route = useRouter()
  return (
    <section className="relative min-h-screen flex items-center px-6">
      <div className="max-w-7xl mx-auto w-full">

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <CertificationBadges />

            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Elevando a Tecnologia em Moçambique e África com <span className="text-white">Software de Ponta & Equipes Expert</span>
            </h1>

            <Button
            onClick={() => route.push("/contact")}
            className="bg-blue-600 rounded-none h-15 hover:bg-blue-700 text-white px-8 py-4 text-lg font-medium flex items-center gap-2">
              Contratar Agora
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </div>

          {/* Right side - Certifications */}
          <div>
            <video
              src="/video/page.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />

          </div>
        </div>
      </div>

      {/* Background geometric pattern */}
      <GeometricPattern />
    </section>
  )
}
