import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const service: ServiceContent = {
  key: 'lartas-fasilitas',
  title: 'Lartas & Fasilitas',
  summary: 'Pendampingan perizinan lartas dan fasilitas kepabeanan yang relevan.',
  heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80',
  highlights: ['Izin lartas', 'Fasilitas kepabeanan', 'Audit dokumen', 'Kepatuhan'],
  sections: [
    { heading: 'Navigasi Regulasi', body: 'Bantuan menyeluruh mengurus izin dan fasilitas sesuai komoditas.' },
    { heading: 'Mitigasi Risiko', body: 'Mengurangi potensi denda/hold akibat ketidakpatuhan.' },
  ],
}

export const metadata: Metadata = {
  title: `${service.title} - Adi Pragata`,
  description: service.summary,
}

export default function LartasFasilitasPage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}