import Reveal from '@/components/ui/Reveal'
import { ServiceContent } from '@/lib/types'

interface ServiceSectionsProps {
  service: ServiceContent
}

export default function ServiceSections({ service }: ServiceSectionsProps) {
  return (
    <div className="space-y-16">
      {service.sections.map((section, i) => (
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
                    {section.heading}
                  </h2>
                  <div className="w-0 group-hover:w-24 h-1 bg-gradient-to-r from-primary to-secondary transition-all duration-500 rounded-full"></div>
                </div>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                {section.body}
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bounce-slow"></div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}