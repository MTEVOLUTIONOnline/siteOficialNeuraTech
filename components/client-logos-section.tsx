export default function ClientLogosSection() {
  const clientLogos = [
    // Top row
    { name: "NeuraTech", logo: "/logo/neuratech.jpg" },
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-items-center">
          {clientLogos.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center h-16 w-full opacity-60 hover:opacity-100 transition-opacity duration-300"
            >
              <img
                src={client.logo || "/placeholder.svg"}
                alt={`${client.name} logo`}
                className="max-h-24 max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
