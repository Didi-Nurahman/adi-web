import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import dynamic from 'next/dynamic'
import { services } from '@/lib/data/services'
import { generateServiceMetadata } from '@/lib/utils/seo'

// Lazy load service detail component
const ServiceDetail = dynamic(() => import('@/components/services/ServiceDetail'), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-secondary/20 border-t-secondary mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Memuat layanan...</p>
      </div>
    </div>
  )
})

const service = services['international-freight-forward']

export const metadata: Metadata = generateServiceMetadata(service)

export default function InternationalFreightForwardPage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}