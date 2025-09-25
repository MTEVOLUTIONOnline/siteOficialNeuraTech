
export function AboutUs() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="absolute inset-0 opacity-60">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-pink-600/30 to-purple-600/30 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-br from-pink-600/30 to-indigo-600/30 rounded-full blur-3xl animate-float-reverse"></div>
          <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-br from-pink-600/30 to-pink-600/30 rounded-full blur-3xl animate-float-diagonal"></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Sobre nós</h2>
            <div className="w-24 h-1 bg-blue-500"></div>
          </div>

          {/* Section Content */}
          <div className="text-lg text-gray-700 leading-relaxed max-w-3xl space-y-4">
            <p>
              A <strong>NeuraTech</strong> é uma empresa de tecnologia e desenvolvimento de software fundada para transformar ideias em soluções digitais inovadoras.
            </p>
            <p>
              Atuamos em diversos setores, ajudando organizações a atingir objetivos estratégicos com soluções sob medida e tecnologias de ponta, como Web, Mobile, Cloud e Inteligência Artificial.
            </p>
            <p>
              Nossa missão é entregar valor real, confiável e escalável, garantindo excelência técnica e apoio completo durante todas as etapas de um projeto.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
