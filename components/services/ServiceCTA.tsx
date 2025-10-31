import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import { ServiceContent } from '@/lib/types'

interface ServiceCTAProps {
  service: ServiceContent
}

export default function ServiceCTA({ service }: ServiceCTAProps) {
  return (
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
  )
}