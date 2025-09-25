"use client"

import { useRouter } from "next/navigation"
import { Button } from "./ui/button"

export default function CTASection() {
  const route = useRouter()
  return (
    <section className="bg-slate-900 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-light mb-8 leading-tight">
          {"Elevamos a tecnologia em Moçambique e África com soluções digitais inteligentes"}
        </h2>
        <Button
          onClick={() => route.push("/contact")}
          className="bg-blue-600 h-14 rounded-none hover:bg-blue-700 text-white px-8 py-4 text-lg font-medium transition-colors duration-200">
          Entre em contato
        </Button>
      </div>
    </section>
  )
}
