import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import ServiceDetail, { ServiceContent } from '@/components/sections/ServiceDetail'

const servicesMap: Record<string, ServiceContent> = {
  'product-source': {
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
  },
  'logistic': {
    key: 'logistic',
    title: 'Logistic',
    summary: 'Distribusi FCL/LCL andal dengan pengemasan yang aman serta jadwal yang tepat waktu.',
    heroImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    highlights: ['FCL & LCL', 'Packaging & loading', 'Tracking pengiriman', 'SLA jelas'],
    sections: [
      { heading: 'Pengiriman Efisien', body: 'Kami mengoptimalkan rute dan moda transportasi untuk biaya dan waktu terbaik.' },
      { heading: 'Visibilitas Penuh', body: 'Monitoring real-time dan notifikasi status untuk setiap tahapan.' },
    ],
  },
  'international-freight-forward': {
    key: 'international-freight-forward',
    title: 'International Freight Forward',
    summary: 'Pengiriman internasional via laut (FCL/LCL) dan udara dengan jaringan global.',
    heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Sea & Air Freight', 'Dokumen internasional', 'Konsolidasi kargo', 'Asuransi opsional'],
    sections: [
      { heading: 'Jalur Fleksibel', body: 'Pilih opsi pengiriman yang paling sesuai antara biaya dan kecepatan.' },
      { heading: 'Kepatuhan Global', body: 'Kepatuhan terhadap regulasi lintas negara untuk kelancaran clearance.' },
    ],
  },
  'warehouse': {
    key: 'warehouse',
    title: 'Warehouse',
    summary: 'Layanan gudang strategis untuk penyimpanan, konsolidasi, dan value-added services.',
    heroImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Lokasi strategis', 'Inventory control', 'Value-added services', 'Keamanan 24/7'],
    sections: [
      { heading: 'Manajemen Stok', body: 'Sistem pencatatan akurat untuk meminimalkan selisih dan out-of-stock.' },
      { heading: 'Operasional Andal', body: 'Proses inbound-outbound rapi dengan standar keselamatan kerja.' },
    ],
  },
  'custom-clear': {
    key: 'custom-clear',
    title: 'Custom Clear',
    summary: 'Pengurusan bea cukai dan dokumen impor/ekspor secara profesional dan cepat.',
    heroImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Dokumen lengkap', 'Kalkulasi pajak', 'Regulasi terbaru', 'Minim hambatan'],
    sections: [
      { heading: 'Dokumentasi Tepat', body: 'Kami memastikan dokumen sesuai regulasi untuk mencegah hold di pelabuhan.' },
      { heading: 'Konsultasi Pajak', body: 'Pendampingan perhitungan kewajiban pajak dan fasilitas yang tersedia.' },
    ],
  },
  'door-to-door': {
    key: 'door-to-door',
    title: 'Door to Door Service',
    summary: 'Layanan pengiriman end-to-end dari titik penjemputan ke tujuan akhir.',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Penjemputan fleksibel', 'Lead time jelas', 'Satu kontak layanan', 'Pelacakan real-time'],
    sections: [
      { heading: 'Tanpa Repot', body: 'Kami tangani seluruh proses sehingga Anda fokus pada bisnis.' },
      { heading: 'Komunikasi Tunggal', body: 'Satu jalur komunikasi untuk update dan eskalasi.' },
    ],
  },
  'lartas-fasilitas': {
    key: 'lartas-fasilitas',
    title: 'Lartas & Fasilitas',
    summary: 'Pendampingan perizinan lartas dan fasilitas kepabeanan yang relevan.',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Izin lartas', 'Fasilitas kepabeanan', 'Audit dokumen', 'Kepatuhan'],
    sections: [
      { heading: 'Navigasi Regulasi', body: 'Bantuan menyeluruh mengurus izin dan fasilitas sesuai komoditas.' },
      { heading: 'Mitigasi Risiko', body: 'Mengurangi potensi denda/hold akibat ketidakpatuhan.' },
    ],
  },
}

type PageProps = { params: { slug: string } }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const item = servicesMap[params.slug]
  if (!item) {
    return { title: 'Service Not Found' }
  }
  return { title: `${item.title} - Adi Pragata`, description: item.summary }
}

export default function ServiceDetailPage({ params }: PageProps) {
  const item = servicesMap[params.slug]
  if (!item) {
    return (
      <MainLayout>
        <div className="py-24 text-center">
          <h1 className="text-2xl font-bold text-primary">Layanan tidak ditemukan</h1>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <ServiceDetail service={item} />
    </MainLayout>
  )
}


