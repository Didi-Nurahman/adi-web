import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import MainLayout from '@/components/layouts/MainLayout'

// Lazy load non-critical components
const Hero = dynamic(() => import('@/components/sections/Hero'), {
  loading: () => <div className="h-screen bg-gray-100 animate-pulse" />
})

const Statistics = dynamic(() => import('@/components/sections/Statistics'), {
  loading: () => <div className="h-32 bg-gray-50 animate-pulse" />
})

const AboutUs = dynamic(() => import('@/components/sections/AboutUs'), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
})

const Services = dynamic(() => import('@/components/sections/Services'), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
})

const HowItWorks = dynamic(() => import('@/components/sections/HowItWorks'), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
})

const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
})

export const metadata: Metadata = {
  title: 'Adi Pragata - Solusi Logistik Terpercaya & Profesional',
  description: 'Adi Pragata adalah perusahaan logistik terdepan yang menyediakan layanan pengiriman cepat, aman, dan terpercaya ke seluruh Indonesia. Warehouse, freight forwarding, dan door-to-door service dengan standar internasional.',
  keywords: 'logistik Indonesia, pengiriman barang, freight forwarding, warehouse, Adi Pragata, jasa logistik terpercaya, supply chain management',
  openGraph: {
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Adi Pragata - Solusi Logistik Terpercaya',
      },
    ],
  },
}

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <Statistics />
      <AboutUs />
      <Services />
      <HowItWorks />
      <Testimonials />
    </MainLayout>
  )
}
