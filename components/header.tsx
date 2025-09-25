"use client"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Header() {
  const router = useRouter()
  return (
    <header className="w-full px-6 py-4">
      <nav className="flex items-center justify-between max-w-7xl mx-auto ">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <span className="text-white text-2xl font-bold">NeuraTech</span>
            <div className="w-2 h-2 bg-blue-500 rounded-full ml-1"></div>
          </Link>
        </div>

        {/* Navigation Menu */}


        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-8">
            <a href="/about" className="text-white hover:text-gray-300 transition-colors">
              Sobre nós
            </a>
            <a href="/servicos" className="text-white hover:text-gray-300 transition-colors">
              Serviços
            </a>


            <a href="/tecnologias" className="text-white hover:text-gray-300 transition-colors flex items-center">
              <span className="text-blue-500 mr-1">🚀</span>
              Tecnologias
            </a>
          </div>
          <Button
            onClick={() => router.push("/contact")}
            variant="default" className="bg-blue-600 border-none rounded-none h-10 hover:bg-blue-700 text-white px-6 py-2">
            Contatar-nos
          </Button>
          <button className="text-white hover:text-gray-300">
            <Search className="w-5 h-5" />
          </button>
          <span className="text-white text-sm">PT</span>
        </div>
      </nav>
    </header>
  )
}
