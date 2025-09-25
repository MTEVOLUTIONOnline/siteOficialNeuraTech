"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const technologyTabs = [
  { id: "ai", label: "Inteligência Artificial (IA)" },
  { id: "automation", label: "Automatização de Processos" },
  { id: "cybersecurity", label: "Segurança Cibernética" },
]

const aiServices = [
  {
    icon: "🧠",
    title: "Aprendizagem de máquina",
    description:
      "Algoritmos que aprendem com os dados para fazer previsões precisas e ajudar na tomada de decisões complexas.",
  },
  {
    icon: "🔗",
    title: "Aprendizagem profunda",
    description:
      "Redes neurais que processam grandes quantidades de dados para reconhecer padrões e gerar soluções inteligentes.",
  },
  {
    icon: "👁️",
    title: "Visão computacional",
    description: "Tecnologia que permite aos computadores entender e analisar imagens e vídeos do mundo real.",
  },
  {
    icon: "📄",
    title: "Processamento de linguagem",
    description: "Sistemas que compreendem e geram linguagem humana de forma natural e contextual.",
  },
  {
    icon: "💬",
    title: "Compreensão da linguagem",
    description: "Máquinas que entendem o significado e o contexto da comunicação humana.",
  },
  {
    icon: "⚡",
    title: "IA Generativa",
    description:
      "Inteligência artificial que cria conteúdo original, incluindo textos, imagens, códigos e ideias criativas.",
  },
]

const automationServices = [
  {
    icon: "🤖",
    title: "Robôs de processos",
    description:
      "Bots inteligentes que executam tarefas repetitivas com precisão, deixando a sua equipa concentrar-se em atividades estratégicas.",
  },
  {
    icon: "😊",
    title: "Automação inteligente",
    description: "Combinação de RPA com IA para automatizar processos complexos do dia a dia da empresa.",
  },
  {
    icon: "⚙️",
    title: "Fluxos de trabalho empresariais",
    description: "Otimização de processos para tornar o trabalho mais rápido e reduzir custos operacionais.",
  },
  {
    icon: "📋",
    title: "Gestão de documentos",
    description: "Processamento automático de documentos para organizar e extrair informações importantes.",
  },
  {
    icon: "🔄",
    title: "Orquestração de tarefas",
    description: "Coordenação inteligente de processos e sistemas para criar fluxos de trabalho eficientes.",
  },
  {
    icon: "💬",
    title: "Assistentes virtuais",
    description: "Bots e assistentes virtuais que prestam apoio 24/7 e melhoram a experiência dos clientes.",
  },
]

const cybersecurityServices = [
  {
    icon: "🛡️",
    title: "Proteção de sistemas",
    description: "Implementamos medidas de segurança para proteger os seus sistemas contra ameaças digitais.",
  },
  {
    icon: "🔒",
    title: "Monitoramento contínuo",
    description: "Acompanhamos constantemente suas plataformas para detetar e prevenir ataques cibernéticos.",
  },
  {
    icon: "⚠️",
    title: "Análise de vulnerabilidades",
    description: "Identificamos pontos fracos nos sistemas para corrigi-los antes que causem problemas.",
  },
  {
    icon: "💻",
    title: "Consultoria em cibersegurança",
    description: "Orientamos empresas sobre melhores práticas para manter dados e sistemas seguros.",
  },
  {
    icon: "📊",
    title: "Relatórios e auditorias",
    description: "Geramos relatórios detalhados para garantir conformidade e segurança em todos os processos.",
  },
]

export default function TechnologyDomainsSection() {
  const [activeTab, setActiveTab] = useState("ai")

  let currentServices = []
  if (activeTab === "ai") currentServices = aiServices
  else if (activeTab === "automation") currentServices = automationServices
  else if (activeTab === "cybersecurity") currentServices = cybersecurityServices

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center md:text-left">
          Domínios tecnológicos
        </h2>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-8 overflow-x-auto">
            {technologyTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-red-500 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-4">
            <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentServices.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
