import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const service: ServiceContent = {
  key: 'logistic',
  title: 'Logistic',
  summary: 'Distribusi FCL/LCL andal dengan pengemasan yang aman serta jadwal yang tepat waktu.',
  heroImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
  highlights: ['FCL & LCL', 'Packaging & loading', 'Tracking pengiriman', 'SLA jelas'],
  sections: [
    { heading: 'Pengiriman Efisien', body: 'Kami mengoptimalkan rute dan moda transportasi untuk biaya dan waktu terbaik.' },
    { heading: 'Visibilitas Penuh', body: 'Monitoring real-time dan notifikasi status untuk setiap tahapan.' },
  ],
}

export const metadata: Metadata = {
  title: `${service.title} - Adi Pragata`,
  description: service.summary,
}

export default function LogisticPage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}