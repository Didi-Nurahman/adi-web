import Reveal from '@/components/ui/Reveal'
import { ServiceContent } from '@/lib/types'

interface ServiceHighlightsProps {
  service: ServiceContent
}

export default function ServiceHighlights({ service }: ServiceHighlightsProps) {
  return (
    <Reveal>
      <div className={`grid gap-6 mb-20 ${
        service.highlights.length === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto'
          : service.highlights.length === 5
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      }`}>
        {service.highlights.map((highlight, i) => (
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
                  {highlight}
                </div>
                <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-secondary to-primary transition-all duration-500"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}