import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const service: ServiceContent = {
  key: 'international-freight-forward',
  title: 'International Freight Forward',
  summary: 'Pengiriman internasional via laut (FCL/LCL) dan udara dengan jaringan global.',
  heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
  highlights: ['Sea & Air Freight', 'Dokumen internasional', 'Konsolidasi kargo', 'Asuransi opsional'],
  sections: [
    { heading: 'Jalur Fleksibel', body: 'Pilih opsi pengiriman yang paling sesuai antara biaya dan kecepatan.' },
    { heading: 'Kepatuhan Global', body: 'Kepatuhan terhadap regulasi lintas negara untuk kelancaran clearance.' },
  ],
}

export const metadata: Metadata = {
  title: `${service.title} - Adi Pragata`,
  description: service.summary,
}

export default function InternationalFreightForwardPage() {
  return (
    <MainLayout>
      <ServiceDetail service={service} />
    </MainLayout>
  )
}