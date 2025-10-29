import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const service: ServiceContent = {
  key: 'custom-clear',
  title: 'Custom Clear',
  summary: 'Pengurusan bea cukai dan dokumen impor/ekspor secara profesional dan cepat.',
  heroImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
  highlights: ['Dokumen lengkap', 'Kalkulasi pajak', 'Regulasi terbaru', 'Minim hambatan'],
  sections: [
    { heading: 'Dokumentasi Tepat', body: 'Kami memastikan dokumen sesuai regulasi untuk mencegah hold di pelabuhan.' },
    { heading: 'Konsultasi Pajak', body: 'Pendampingan perhitungan kewajiban pajak dan fasilitas yang tersedia.' },
  ],
}

export const metadata: Metadata = {
  title: `${service.title} - Adi Pragata`,
  description: service.summary,
}

export default function CustomClearPage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}