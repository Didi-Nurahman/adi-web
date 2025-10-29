import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const service: ServiceContent = {
  key: 'product-source',
  title: 'Product Source',
  summary: 'Layanan pencarian dan pengadaan barang dari supplier terpercaya di China sesuai kebutuhan Anda.',
  heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
  highlights: [
    'Kurasi supplier terpercaya',
    'Negosiasi harga optimal',
    'Quality control di tempat',
    'Reporting transparan',
  ],
  sections: [
    {
      heading: 'Proses Terstruktur',
      body: 'Tim kami melakukan analisis kebutuhan, kurasi supplier, negosiasi, dan validasi kualitas agar Anda mendapatkan barang yang tepat dengan harga terbaik.'
    },
    {
      heading: 'Dukungan End-to-End',
      body: 'Mulai dari pencarian, pemesanan, pembayaran, hingga pengiriman—semua dikelola dalam satu alur yang rapi.'
    },
  ],
}

export const metadata: Metadata = {
  title: `${service.title} - Adi Pragata`,
  description: service.summary,
}

export default function ProductSourcePage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}