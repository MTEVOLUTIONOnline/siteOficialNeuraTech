export function PorqueNos() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-16">Porquê escolher a <br /> NeuraTech?</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Foco em Resultados */}
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Foco em Resultados</h3>
            <p className="text-gray-600 leading-relaxed">
              Na NeuraTech, medimos o sucesso pelo impacto real que nossas soluções têm nos objetivos do cliente. 
              Garantimos entregas rápidas e eficientes, apoiadas por gestão de projetos profissional e uma equipa de especialistas.
            </p>
          </div>

          {/* Flexível */}
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Flexível</h3>
            <p className="text-gray-600 leading-relaxed">
              Nossa equipa altamente qualificada adapta-se rapidamente às necessidades do cliente, escalando a equipe conforme a evolução do projeto para garantir eficiência e qualidade.
            </p>
          </div>

          {/* Transparente */}
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Transparência</h3>
            <p className="text-gray-600 leading-relaxed">
              Mantemos uma comunicação aberta e constante, fornecendo relatórios regulares e ferramentas de acompanhamento, garantindo que os clientes tenham total visibilidade sobre cada etapa do projeto.
            </p>
          </div>

          {/* Experiência */}
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Experiência Comprovada</h3>
            <p className="text-gray-600 leading-relaxed">
              Aplicamos processos eficientes de desenvolvimento de software, baseados nas melhores práticas do setor, garantindo alinhamento perfeito com as necessidades específicas de cada cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
