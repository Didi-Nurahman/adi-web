import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const service: ServiceContent = {
  key: 'door-to-door',
  title: 'Door to Door Service',
  summary: 'Layanan pengiriman end-to-end dari titik penjemputan ke tujuan akhir.',
  heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
  highlights: ['Penjemputan fleksibel', 'Lead time jelas', 'Satu kontak layanan', 'Pelacakan real-time'],
  sections: [
    { heading: 'Tanpa Repot', body: 'Kami tangani seluruh proses sehingga Anda fokus pada bisnis.' },
    { heading: 'Komunikasi Tunggal', body: 'Satu jalur komunikasi untuk update dan eskalasi.' },
  ],
}

export const metadata: Metadata = {
  title: `${service.title} - Adi Pragata`,
  description: service.summary,
}

export default function DoorToDoorPage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}