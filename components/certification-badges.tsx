
export default function CertificationBadges() {
  return (
    <div className="flex gap-5 ">
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 bg-gray-800 rounded border border-gray-600 flex items-center justify-center mb-2">
          <div className="text-center">
            <div className="text-orange-400 text-xs font-bold mb-1">ZAMBA</div>
            <div className="text-white text-xs">ecommerce</div>
          </div>
        </div>
      </div>
            <div className="flex flex-col items-center">
        <div className="w-20 h-20 bg-gray-800 rounded border border-gray-600 flex items-center justify-center mb-2">
          <div className="text-center">
            <div className="text-blue-400 text-xs font-bold mb-1">PAYMOZ</div>
            <div className="text-white text-xs">Gateway</div>
          </div>
        </div>
      </div>
    </div>
  )
}
