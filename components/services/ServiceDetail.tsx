'use client'

import React, { useMemo } from 'react'
import dynamic from 'next/dynamic'
import Reveal from '@/components/ui/Reveal'
import { ServiceContent } from '@/lib/types'

// Lazy load components for better performance
const ServiceHero = dynamic(() => import('./ServiceHero'), {
  loading: () => <div className="h-screen bg-gray-100 animate-pulse" />
})

const ServiceHighlights = dynamic(() => import('./ServiceHighlights'), {
  loading: () => <div className="h-64 bg-gray-50 animate-pulse" />
})

const ServiceSections = dynamic(() => import('./ServiceSections'), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
})

const ServiceCTA = dynamic(() => import('./ServiceCTA'), {
  loading: () => <div className="h-64 bg-gray-50 animate-pulse" />
})

interface ServiceDetailProps {
  service: ServiceContent
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  // Memoize expensive computations
  const memoizedHighlights = useMemo(() =>
    service.highlights.map((highlight, index) => ({ highlight, index })),
    [service.highlights]
  )

  return (
    <div className="min-h-screen">
      <ServiceHero service={service} />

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

            <ServiceHighlights service={service} />
            <ServiceSections service={service} />
            <ServiceCTA service={service} />
          </div>
        </div>
      </section>
    </div>
  )
}


