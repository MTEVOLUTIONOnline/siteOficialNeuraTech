

export function Headservicos() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="absolute inset-0 opacity-60">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-pink-600/30 to-purple-600/30 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-br from-pink-600/30 to-indigo-600/30 rounded-full blur-3xl animate-float-reverse"></div>
          <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-br from-pink-600/30 to-pink-600/30 rounded-full blur-3xl animate-float-diagonal"></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 max-w-3xl">Serviços de soluções de TI oferecidos pelo Innovise</h2>
            <div className="w-24 h-1 bg-blue-500"></div>
          </div>

          <div className="text-lg text-gray-700 leading-relaxed max-w-3xl">
            <p>
                 Innovise pode cobrir todo o processo de desenvolvimento de software, desde a discussão da visão do produto
              até o design de aplicativos e o aprimoramento do software. A nossa equipa experiente e polivalente facilita
              a transformação digital das empresas em todo o mundo e ajuda-as a tirar o máximo partido das inovações
              informáticas. Quer necessite de uma solução de TI personalizada ou de um aumento do pessoal, estamos prontos
              para o ajudar em qualquer fase do projecto.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
