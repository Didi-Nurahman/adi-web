'use client'

import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userInfo, setUserInfo] = useState<{name?: string; email: string} | null>(null)

  // Check if we're on login page or tracking page
  const isLoginPage = pathname === '/login'
  const isTrackingPage = pathname === '/tracking'

  // Fix hydration issues and ensure navbar is centered immediately
  useEffect(() => {
    setIsHydrated(true)

    // Check authentication status on all pages except login
    if (!isLoginPage) {
      const checkAuth = async () => {
        try {
          const response = await fetch('/api/auth/verify', {
            method: 'GET',
            credentials: 'include'
          })
          if (response.ok) {
            const data = await response.json()
            setIsAuthenticated(true)
            setUserInfo(data.user)
          } else {
            setIsAuthenticated(false)
            setUserInfo(null)
          }
        } catch (error) {
          setIsAuthenticated(false)
        }
      }
      checkAuth()
    }
  }, [isLoginPage])

  // Remove imperative DOM style hacks; centering handled by CSS class

  // Handle scroll effect for navbar color change (only on non-login and non-tracking pages)
  useEffect(() => {
    if (!isHydrated || isLoginPage || isTrackingPage) return

    const handleScroll = () => {
      const heroSection = document.querySelector('[data-section="hero"]') as HTMLElement
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight
        setIsScrolled(window.scrollY > heroBottom - 100) // Small offset for smooth transition
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial state

    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHydrated, isLoginPage])

  // Close dropdown when clicking outside
  const handleServicesClick = () => {
    if (isHydrated) {
      setIsServicesDropdownOpen(!isServicesDropdownOpen)
    }
  }

  // Handle logout
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      })
      window.location.href = '/login'
    } catch (error) {
      console.error('Logout error:', error)
      window.location.href = '/login'
    }
  }

  // Render static version during SSR to prevent hydration mismatch
  if (!isHydrated) {
    return (
      <header className="navbar-centered will-change-transform">
        <div className="bg-white/10 text-white shadow-2xl rounded-full px-8 py-4 backdrop-blur-md border border-white/20">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-white">
                Adi Pragata
              </Link>
            </div>

            {/* Desktop Navigation - Static */}
            <nav className="hidden md:block">
              <div className="flex items-center space-x-6">
                <Link href="/" className="text-white px-4 py-2 rounded-full text-sm font-medium">
                  Beranda
                </Link>

                <button className="text-gray-300 px-4 py-2 rounded-full text-sm font-medium flex items-center">
                  Layanan Kami
                  <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <Link href="/contact" className="text-gray-300 px-4 py-2 rounded-full text-sm font-medium">
                  Hubungi Kami
                </Link>
                <Link href="/blog" className="text-gray-300 px-4 py-2 rounded-full text-sm font-medium">
                  Blog
                </Link>
                <Link href="/login" className="bg-gradient-to-r from-secondary to-red-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                Login
                </Link>
              </div>
            </nav>

            {/* Mobile menu button - Static */}
            <div className="md:hidden">
              <button className="text-white p-2 rounded-full">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="navbar-centered opacity-100 transition-opacity duration-300 will-change-transform">
      <div className={`transition-all duration-500 ease-in-out ${(isLoginPage || isTrackingPage) ? 'bg-white/95 text-secondary shadow-2xl border border-gray-200' : isScrolled ? 'bg-white/95 text-secondary shadow-2xl border border-gray-200' : 'bg-white/10 text-white shadow-2xl border border-white/20'} rounded-full px-8 py-4 backdrop-blur-md hover:shadow-3xl hover:scale-[1.02] ${(isLoginPage || isTrackingPage) ? 'hover:border-gray-300' : isScrolled ? 'hover:border-gray-300' : 'hover:bg-white/15 hover:border-white/30'}`}>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className={`text-xl font-bold transition-all duration-300 hover:scale-105 hover:drop-shadow-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : isScrolled ? 'text-secondary hover:text-primary' : 'text-white hover:text-secondary'}`}>
              Adi Pragata
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="flex items-center space-x-6">
              <Link href="/" className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : isScrolled ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-gray-300 hover:text-secondary hover:bg-white/20'}`}>
                Beranda
              </Link>

              {/* Services Dropdown */}
              <div className="relative">
                <button
                  onMouseEnter={() => isHydrated && setIsServicesDropdownOpen(true)}
                  onClick={handleServicesClick}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : isScrolled ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-gray-300 hover:text-secondary hover:bg-white/20'}`}
                >
                  Layanan Kami
                  <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Desktop Dropdown Menu */}
                {isServicesDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl py-2 z-50 border border-white/20 animate-fade-in-down"
                    onMouseEnter={() => isHydrated && setIsServicesDropdownOpen(true)}
                    onMouseLeave={() => isHydrated && setIsServicesDropdownOpen(false)}
                  >
                    <Link href="/services/product-source" className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 text-sm hover:translate-x-1">
                      Product Source
                    </Link>
                    <Link href="/services/logistic" className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 text-sm hover:translate-x-1">
                      Logistic
                    </Link>
                    <Link href="/services/international-freight-forward" className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 text-sm hover:translate-x-1">
                      International Freight Forward
                    </Link>
                    <Link href="/services/warehouse" className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 text-sm hover:translate-x-1">
                      Warehouse
                    </Link>
                    <Link href="/services/custom-clear" className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 text-sm hover:translate-x-1">
                      Custom Clear
                    </Link>
                    <Link href="/services/door-to-door" className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 text-sm hover:translate-x-1">
                      Door to Door Service
                    </Link>
                    <Link href="/services/lartas-fasilitas" className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 text-sm hover:translate-x-1">
                      Lartas & Fasilitas
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/contact" className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : isScrolled ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-gray-300 hover:text-secondary hover:bg-white/20'}`}>
                Hubungi Kami
              </Link>
              <Link href="/blog" className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : isScrolled ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-gray-300 hover:text-secondary hover:bg-white/20'}`}>
                Blog
              </Link>
              {isAuthenticated && (
                <Link href="/tracking" className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : isScrolled ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-gray-300 hover:text-secondary hover:bg-white/20'}`}>
                  Tracking
                </Link>
              )}
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:from-red-700 hover:to-red-800 hover:shadow-lg hover:scale-105 hover:shadow-red-500/50"
                >
                  Logout
                </button>
              ) : (
               <Link
                 href="/login"
                 className="bg-gradient-to-r from-secondary to-red-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:from-red-600 hover:to-secondary hover:shadow-lg hover:scale-105 hover:shadow-secondary/50"
               >
                 Login
               </Link>
              )}
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => isHydrated && setIsMenuOpen(!isMenuOpen)}
              className={`focus:outline-none p-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-110 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : isScrolled ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-white hover:text-secondary hover:bg-white/20'}`}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-4 animate-fade-in-down">
            <div className={`backdrop-blur-md rounded-2xl px-6 py-4 shadow-2xl transition-all duration-300 ${(isLoginPage || isTrackingPage) ? 'bg-white/95 border border-gray-200' : 'bg-white/95 border border-gray-200'}`}>
              <div className="space-y-2">
                <Link href="/" className={`block px-4 py-3 rounded-full text-base font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-secondary hover:text-primary hover:bg-gray-50'}`}>
                  Beranda
                </Link>

                {/* Mobile Services Dropdown */}
                <div>
                  <button
                    onClick={() => isHydrated && setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                    className={`block w-full text-left px-4 py-3 rounded-full text-base font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-between ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-secondary hover:text-primary hover:bg-gray-50'}`}
                  >
                    Layanan Kami
                    <svg className={`w-4 h-4 transition-transform ${isServicesDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isServicesDropdownOpen && (
                    <div className="ml-4 mt-2 space-y-1">
                      <Link href="/services/product-source" className={`block px-4 py-2 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 rounded-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`}>
                        Product Source
                      </Link>
                      <Link href="/services/logistic" className={`block px-4 py-2 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 rounded-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`}>
                        Logistic
                      </Link>
                      <Link href="/services/international-freight-forward" className={`block px-4 py-2 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 rounded-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`}>
                        International Freight Forward
                      </Link>
                      <Link href="/services/warehouse" className={`block px-4 py-2 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 rounded-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`}>
                        Warehouse
                      </Link>
                      <Link href="/services/custom-clear" className={`block px-4 py-2 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 rounded-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`}>
                        Custom Clear
                      </Link>
                      <Link href="/services/door-to-door" className={`block px-4 py-2 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 rounded-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`}>
                        Door to Door Service
                      </Link>
                      <Link href="/services/lartas-fasilitas" className={`block px-4 py-2 text-sm transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 rounded-lg ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`}>
                        Lartas & Fasilitas
                      </Link>
                    </div>
                  )}
                </div>

                <Link href="/contact" className={`block px-4 py-3 rounded-full text-base font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-secondary hover:text-primary hover:bg-gray-50'}`}>
                  Hubungi Kami
                </Link>
                <Link href="/blog" className={`block px-4 py-3 rounded-full text-base font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-secondary hover:text-primary hover:bg-gray-50'}`}>
                  Blog
                </Link>
                {isAuthenticated && (
                  <Link href="/tracking" className={`block px-4 py-3 rounded-full text-base font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 ${(isLoginPage || isTrackingPage) ? 'text-secondary hover:text-primary hover:bg-gray-50' : 'text-secondary hover:text-primary hover:bg-gray-50'}`}>
                    Tracking
                  </Link>
                )}
                {isAuthenticated ? (
                  <button
                    onClick={handleLogout}
                    className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:from-red-700 hover:to-red-800 hover:shadow-lg hover:scale-105 hover:shadow-red-500/50"
                  >
                    Logout
                  </button>
                ) : (
                <Link
                  href="/login"
                  className="bg-gradient-to-r from-secondary to-red-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:from-red-600 hover:to-secondary hover:shadow-lg hover:scale-105 hover:shadow-secondary/50"
                >
                  Login
                </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
