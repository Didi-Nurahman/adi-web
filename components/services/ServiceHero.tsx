'use client'

import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import { ServiceContent } from '@/lib/types'

interface ServiceHeroProps {
  service: ServiceContent
}

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section data-section="hero" className="relative h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          style={{
            transform: `translateY(${typeof window !== 'undefined' ? window.scrollY * 0.5 : 0}px) scale(${1 + (typeof window !== 'undefined' ? window.scrollY * 0.0002 : 0)})`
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
  )
}