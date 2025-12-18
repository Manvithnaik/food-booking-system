"use client"

import { useEffect, useState } from "react"

export default function Navbar({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("userId")
    window.location.reload()
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-cream/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-saffron to-maroon flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-white">स</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">
              Swaad Express
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="px-6 py-2.5 bg-gradient-to-r from-saffron to-maroon text-white font-medium rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
