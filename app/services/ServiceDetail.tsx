'use client'

import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import { useState, useEffect } from 'react'

export interface ServiceContent {
  key: string
  title: string
  summary: string
  heroImage: string
  highlights: string[]
  sections: Array<{ heading: string; body: string }>
  whyChooseUsTitle?: string
  whyChooseUsDescription?: string
}

interface ServiceDetailProps {
  service: ServiceContent
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section - 3/4 height of homepage */}
      <section data-section="hero" className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src={service.heroImage}
            alt={service.title}
            fill
            style={{
              transform: `translateY(${scrollY * 0.5}px) scale(${1 + scrollY * 0.0002})`
            }}
            priority
            sizes="100vw"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/70"></div>
        </div>

        {/* Content with Smooth Animations */}
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <Reveal>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
              {service.title}
            </h1>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="text-sm sm:text-md md:text-lg lg:text-xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
              {service.summary}
            </p>
          </Reveal>
          <Reveal delayMs={220}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="inline-block bg-secondary hover:bg-primary text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Hubungi Kami
              </Link>
              <Link
                href="tel:+622155558888"
                className="inline-block border-2 border-white text-white hover:bg-white hover:text-primary font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Telepon Sekarang
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Explanation Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 animate-fade-in-down">
                  {service.whyChooseUsTitle || ''}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-fade-in-down animation-delay-150">
                  {service.whyChooseUsDescription || ''}
                </p>
              </div>
            </Reveal>

            {/* Highlights with Centered Layout */}
            <Reveal>
              <div className={`grid gap-6 mb-20 ${
                service.highlights.length === 4
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto'
                  : service.highlights.length === 5
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}>
                {service.highlights.map((h, i) => (
                  <div
                    key={i}
                    className={`group bg-white p-6 rounded-2xl border border-gray-100 hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 animate-fade-in-down ${
                      service.highlights.length === 4 && i === 3
                        ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2'
                        : service.highlights.length === 5 && i === 4
                        ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2'
                        : ''
                    }`}
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="flex items-start">
                      <div className="bg-gradient-to-r from-secondary to-primary text-white w-12 h-12 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 group-hover:animate-bounce shadow-lg">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="text-primary font-bold text-lg mb-2 group-hover:text-secondary transition-colors duration-300">
                          {h}
                        </div>
                        <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-secondary to-primary transition-all duration-500"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Detailed Sections with Interactive Elements */}
            <div className="space-y-16">
              {service.sections.map((s, i) => (
                <Reveal key={i} delayMs={i * 150}>
                  <div className="group bg-white rounded-3xl p-8 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 hover:border-primary/20 animate-fade-in-down relative overflow-hidden">
                    {/* Background Gradient on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center mb-6">
                        <div className="bg-gradient-to-r from-primary to-secondary text-white w-16 h-16 rounded-2xl flex items-center justify-center mr-6 group-hover:animate-pulse shadow-lg">
                          <span className="text-2xl font-bold">{i + 1}</span>
                        </div>
                        <div className="flex-1">
                          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2 leading-tight group-hover:text-secondary transition-colors duration-300">
                            {s.heading}
                          </h2>
                          <div className="w-0 group-hover:w-24 h-1 bg-gradient-to-r from-primary to-secondary transition-all duration-500 rounded-full"></div>
                        </div>
                      </div>
                      <p className="text-gray-700 text-lg leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                        {s.body}
                      </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bounce-slow"></div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Enhanced Professional CTA */}
            <Reveal delayMs={400}>
              <div className="mt-20 text-center relative">
                {/* Background with Animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl animate-gradient-x"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary rounded-3xl animate-gradient-x animation-delay-1000 opacity-80"></div>

                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-12 md:p-16 text-white border border-white/20 shadow-2xl">
                  {/* Floating Icons */}
                  <div className="absolute top-6 left-6 animate-float">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 animate-float animation-delay-500">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6 animate-float animation-delay-1000">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-bold mb-6 animate-fade-in-down">
                    Siap Memulai Proyek Anda?
                  </h3>
                  <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-3xl mx-auto animate-fade-in-down animation-delay-200 leading-relaxed">
                    Tim profesional kami siap membantu Anda dengan layanan <span className="font-semibold text-white">{service.title.toLowerCase()}</span> yang sesuai kebutuhan bisnis Anda.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-down animation-delay-400">
                    <Link
                      href="/contact"
                      className="group relative inline-block bg-white text-primary px-10 py-5 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all duration-500 transform hover:scale-110 shadow-xl hover:shadow-2xl overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        <svg className="w-6 h-6 group-hover:animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        Konsultasi Gratis
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </Link>
                    <Link
                      href="tel:+622155558888"
                      className="group inline-block border-3 border-white text-white hover:bg-white hover:text-primary px-10 py-5 rounded-xl font-bold text-xl transition-all duration-500 transform hover:scale-110 backdrop-blur-sm shadow-xl hover:shadow-2xl"
                    >
                      <span className="flex items-center gap-3">
                        <svg className="w-6 h-6 group-hover:animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        Telepon Sekarang
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}


