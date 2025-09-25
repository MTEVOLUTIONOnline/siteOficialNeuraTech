export default function GeometricPattern() {
  return (
    <div className="absolute left-0 top-1/2 -translate-y-1/2 -z-10">
      <div className="relative">
        {/* Main large circle */}
        <div className="w-96 h-96 lg:w-[600px] lg:h-[600px] rounded-full border-4 border-gray-700/30"></div>

        {/* Concentric circles */}
        <div className="absolute inset-4 rounded-full border-2 border-gray-700/20"></div>
        <div className="absolute inset-8 rounded-full border-2 border-gray-700/15"></div>
        <div className="absolute inset-12 rounded-full border-2 border-gray-700/10"></div>
        <div className="absolute inset-16 rounded-full border-2 border-gray-700/5"></div>

        {/* Curved lines pattern */}
        <div className="absolute inset-0">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-full border border-gray-700/10 rounded-full"
              style={{
                transform: `rotate(${i * 15}deg) scale(${0.8 + i * 0.05})`,
                transformOrigin: "center",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
