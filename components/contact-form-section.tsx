"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mic, Upload, HelpCircle } from "lucide-react"

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    budget: "",
    description: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Form */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Contacte a nossa equipa</h2>

            <p className="text-gray-600 mb-8">
              <span className="text-blue-600 underline cursor-pointer">Agende uma chamada</span> ou preencha o formulário
              abaixo e a nossa equipa entrará em contacto consigo rapidamente.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Company Row */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Input
                    placeholder="Nome completo*"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="border-0 border-b border-gray-300 rounded-none pb-2 focus:border-blue-600 focus:ring-0"
                    required
                  />
                </div>
                <div>
                  <Input
                    placeholder="Nome da empresa*"
                    value={formData.company}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                    className="border-0 border-b border-gray-300 rounded-none pb-2 focus:border-blue-600 focus:ring-0"
                    required
                  />
                </div>
              </div>

              {/* Email and Phone Row */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Input
                    type="email"
                    placeholder="Email da empresa*"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="border-0 border-b border-gray-300 rounded-none pb-2 focus:border-blue-600 focus:ring-0"
                    required
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    placeholder="+258 84 000 0000*"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="border-0 border-b border-gray-300 rounded-none pb-2 focus:border-blue-600 focus:ring-0"
                    required
                  />
                </div>
              </div>

              {/* Budget Dropdown */}
              <div>
                <Select onValueChange={(value) => handleInputChange("budget", value)}>
                  <SelectTrigger className="border-0 border-b border-gray-300 rounded-none pb-2 focus:border-blue-600 focus:ring-0">
                    <SelectValue placeholder="Selecione o orçamento do projeto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-10k">Menos de MZN 10.000</SelectItem>
                    <SelectItem value="10k-50k">MZN 10.000 - MZN 50.000</SelectItem>
                    <SelectItem value="50k-100k">MZN 50.000 - MZN 100.000</SelectItem>
                    <SelectItem value="100k-500k">MZN 100.000 - MZN 500.000</SelectItem>
                    <SelectItem value="over-500k">Mais de MZN 500.000</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description Textarea */}
              <div>
                <Textarea
                  placeholder="Descreva as necessidades do seu projeto*"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="border-0 border-b border-gray-300 rounded-none pb-2 focus:border-blue-600 focus:ring-0 min-h-[100px] resize-none"
                  required
                />
              </div>

              {/* Voice Message and File Upload */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border-2 border-dashed border-gray-300 p-8 text-center">
                  <p className="text-gray-600 mb-4">Envie-nos uma mensagem de voz</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
                  >
                    <Mic className="w-4 h-4" />
                  </Button>
                </div>
                <div className="border-2 border-dashed border-gray-300 p-8 text-center">
                  <p className="text-gray-600 mb-4">Anexe documentos ou ficheiros</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Enviar ficheiro
                  </Button>
                  <HelpCircle className="w-4 h-4 text-gray-400 inline-block ml-2" />
                </div>
              </div>

              {/* Privacy Policy Text */}
              <div className="text-sm text-gray-500 leading-relaxed">
                <p>
                  Ao clicar em Enviar, você autoriza a NeuraTech a processar os seus dados de acordo com a nossa{" "}
                  <span className="text-blue-600 underline cursor-pointer">Política de privacidade</span> e aceita ser
                  contactado através de chamadas, SMS ou apps de mensagens. Podem aplicar-se custos de comunicação.
                </p>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="bg-blue-600 h-10 rounded-none hover:bg-blue-700 text-white px-8 py-3 text-lg">
                Enviar pedido
              </Button>
            </form>

            {/* Alternative Contact */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-gray-600">
                Pode também enviar o seu pedido para{" "}
                <a href="mailto:contact@neuratech.com" className="text-blue-600 underline">
                  contact@neuratech.com
                </a> /
                <a href="tel:+258852879836" className="text-blue-600 underline">+258 85 287 9836</a>
              </p>
            </div>
          </div>

          {/* Right Column - Process Steps */}
          <div className="lg:pl-8">
            <div className="border border-gray-200 p-8 h-fit">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8">O que acontece a seguir?</h3>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center text-sm font-semibold">
                      1
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      Recebemos o seu pedido, analisamos e entraremos em contacto para discutir os detalhes.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center text-sm font-semibold">
                      2
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      A nossa equipa prepara uma proposta detalhada incluindo escopo do trabalho, equipa, prazos e custos.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center text-sm font-semibold">
                      3
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      Agendamos uma reunião para apresentar a proposta e ajustar os detalhes do projeto.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center text-sm font-semibold">
                      4
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      Por fim, assinamos o contrato e começamos a trabalhar no seu projeto imediatamente.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
