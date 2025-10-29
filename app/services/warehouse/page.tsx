import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const service: ServiceContent = {
  key: 'warehouse',
  title: 'Warehouse',
  summary: 'Layanan gudang strategis untuk penyimpanan, konsolidasi, dan value-added services.',
  heroImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
  highlights: ['Lokasi strategis', 'Inventory control', 'Value-added services', 'Keamanan 24/7'],
  sections: [
    { heading: 'Manajemen Stok', body: 'Sistem pencatatan akurat untuk meminimalkan selisih dan out-of-stock.' },
    { heading: 'Operasional Andal', body: 'Proses inbound-outbound rapi dengan standar keselamatan kerja.' },
  ],
}

export const metadata: Metadata = {
  title: `${service.title} - Adi Pragata`,
  description: service.summary,
}

export default function WarehousePage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}