import { ArrowRight } from "lucide-react"

export default function ServicesSection() {
  const serviceCards = [
    {
      title: "Desenvolvimento Front-end",
      description:
        "Criamos interfaces modernas e responsivas usando React.js, Next.js e Flutter, garantindo a melhor experiência para os seus utilizadores em qualquer dispositivo.",
    },
    {
      title: "Desenvolvimento Back-end",
      description:
        "Construímos sistemas seguros e escaláveis com Node.js, Python, Django e TypeScript, preparados para lidar com grandes volumes de dados e operações complexas.",
    },
    {
      title: "Mobile Apps",
      description:
        "Desenvolvemos aplicações móveis nativas e híbridas com React Native e Flutter, oferecendo soluções rápidas, intuitivas e adaptadas às necessidades do seu negócio.",
    },
    {
      title: "Segurança Cibernética",
      description:
        "Protegemos os seus sistemas e dados contra ameaças digitais, implementando práticas de segurança avançadas e monitoramento contínuo.",
    },
    {
      title: "Robôs de processos",
      description:
        "Bots inteligentes que executam tarefas repetitivas com precisão, deixando a sua equipa concentrar-se em atividades estratégicas.",
    },
    {
      title: "Sistemas de Atendimento com IA",
      description:
        "Criamos bots inteligentes, chatbots e sistemas automatizados de atendimento que melhoram a experiência do cliente e agilizam processos internos.",
    },
  ]

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className=" max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Services List */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Serviços</h2>
              <a
                href="/servicos"
                className="hidden lg:flex items-center text-gray-600 hover:text-gray-900 transition-colors underline decoration-2 underline-offset-4"
              >
                Todos os serviços
              </a>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl lg:text-2xl font-semibold text-gray-900">Aumento de equipe de TI</h3>
                <h3 className="text-xl lg:text-2xl font-semibold text-gray-600">
                  Desenvolvimento de software personalizado
                </h3>
                <h3 className="text-xl lg:text-2xl font-semibold text-gray-600">Consultoria e transformação digital</h3>
                <h3 className="text-xl lg:text-2xl font-semibold text-gray-600">Sistemas de atendimento com IA</h3>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                Conte com a NeuraTech para aumentar sua equipe de forma rápida e flexível, implementar soluções digitais e criar sistemas inteligentes de atendimento.
              </p>

              <a
                href="/servicos"
                className="inline-flex items-center gap-2 text-gray-900 hover:text-gray-700 transition-colors font-medium"
              >
                Ver mais
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile "Todos os serviços" link */}
            <a
              href="#"
              className="lg:hidden flex items-center text-gray-600 hover:text-gray-900 transition-colors underline decoration-2 underline-offset-4"
            >
              Todos os serviços
            </a>
          </div>

          {/* Right Column - Service Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {serviceCards.map((card, index) => (
              <div key={index} className="bg-gray-50 p-6 lg:p-8 rounded-lg hover:bg-gray-100 transition-colors">
                <h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4 leading-tight">{card.title}</h4>
                <p className="text-gray-600 text-sm lg:text-base leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
