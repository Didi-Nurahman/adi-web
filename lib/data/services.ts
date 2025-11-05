import { ServiceContent, ServiceData } from '../types'

export const services: ServiceData = {
  logistic: {
    key: 'logistic',
    title: 'Logistic',
    summary: 'Kami berkomitmen untuk mendistribusikan barang Anda baik barang FCL maupun LCL. Anda dapat mempercayakan kepada kami untuk proses pengemasan / loading barang baik barang dengan peralatan khusus seperti forklift / liftruck / crane ataupun yang tanpa menggunakan peralatan. Untuk barang tertentu yang membutuh treatment / packing khusus juga dapat kami layani dan staff kami akan memastikan barang dapat dikemas dengan baik dan sampai di tujuan dengan aman dan cepat.',
    heroImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Trucking Origin di negara asal (dari supplier ke pelabuhan pengirim)',
      'Trucking Domestik di seluruh Jawa, Sumatera atau daerah perjalanan darat lainnya (dari pelabuhan tujuan sampai ke gudang pembeli)',
      'Transhipment Domestik untuk Kalimantan, Sulawesi atau daerah pelabuhan lainnya (perpindahan pelabuhan tujuan ke pelabuhan domestik tujuan)',
    ],
    sections: [
      { heading: 'Pengiriman Efisien', body: 'Kami mengoptimalkan rute dan moda transportasi untuk biaya dan waktu terbaik.' },
      { heading: 'Visibilitas Penuh', body: 'Monitoring real-time dan notifikasi status untuk setiap tahapan.' },
    ],
    whyChooseUsTitle: 'Rute logistik kami meliputi :',
  },
  warehouse: {
    key: 'warehouse',
    title: 'Warehouse',
    summary: 'Sebagai perusahaan logistik yang berintegritas, kami menyediakan gudang penyimpanan dengan lokasi strategis untuk mendukung sistem operasional baik di Indonesia (Tangerang) maupun China (Yiwu). Kami juga menerima layanan packing yang aman dan labelling rapi.',
    heroImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Lokasi strategis',
      'Inventory control',
      'Value-added services',
      'Keamanan 24/7'
    ],
    sections: [
      { heading: 'Manajemen Stok', body: 'Sistem pencatatan akurat untuk meminimalkan selisih dan out-of-stock.' },
      { heading: 'Operasional Andal', body: 'Proses inbound-outbound rapi dengan standar keselamatan kerja.' },
    ]
  },
  'international-freight-forward': {
    key: 'international-freight-forward',
    title: 'International Freight Forwarding',
    summary: 'Kami menyediakan semua jalur pengiriman yaitu melalui laut FCL (Full Container Load), LCL (Less Container Load) dan Air Freight (Udara), dapat dipilih sesuai dengan kebutuhan anda. Pengiriman untuk barang dalam kuantitas banyak per kontainer dapat menggunakan FCL yang paling hemat dari segi biaya akan tetapi jika kuantitas tidak banyak dapat menggunakan layanan LCL atau jika anda memerlukan dengan cepat dapat menggunakan Air Freight yang memastikan barang anda tiba dalam waktu yang singkat.',
    heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Sea & Air Freight',
      'Dokumen internasional',
      'Konsolidasi kargo',
      'Asuransi opsional'
    ],
    sections: [
      { heading: 'Jalur Fleksibel', body: 'Pilih opsi pengiriman yang paling sesuai antara biaya dan kecepatan.' },
      { heading: 'Kepatuhan Global', body: 'Kepatuhan terhadap regulasi lintas negara untuk kelancaran clearance.' },
    ]
  },
  'custom-clear': {
    key: 'custom-clear',
    title: 'Custom Clearance',
    summary: 'Kami akan membantu pengurusan shipment atau kargo Anda baik untuk kebutuhan ekspor maupun impor seperti pajak, kepabeanan, dan dokumen terkait supaya barang dapat di distribusikan dari atau ke negara tujuan.',
    heroImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Dokumen lengkap',
      'Kalkulasi pajak',
      'Regulasi terbaru',
      'Minim hambatan'
    ],
    sections: [
      { heading: 'Dokumentasi Tepat', body: 'Kami memastikan dokumen sesuai regulasi untuk mencegah hold di pelabuhan.' },
      { heading: 'Konsultasi Pajak', body: 'Pendampingan perhitungan kewajiban pajak dan fasilitas yang tersedia.' },
    ]
  },
  'door-to-door': {
    key: 'door-to-door',
    title: 'Door to Door Service',
    summary: 'Kami menyediakan layanan pengiriman dengan menjemput barang dari gudang atau tempat yang sudah Anda tentukan. Pengiriman dengan metode ini akan menghemat waktu pengeluaran dan proses pengiriman barang logistik Anda pun menjadi lebih cepat.',
    heroImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Penjemputan fleksibel',
      'Lead time jelas',
      'Satu kontak layanan',
      'Pelacakan real-time'
    ],
    sections: [
      { heading: 'Tanpa Repot', body: 'Kami tangani seluruh proses sehingga Anda fokus pada bisnis.' },
      { heading: 'Komunikasi Tunggal', body: 'Satu jalur komunikasi untuk update dan eskalasi.' },
    ]
  },
  'lartas-fasilitas': {
    key: 'lartas-fasilitas',
    title: 'Lartas & Fasilitas',
    summary: 'Pada tahapan ini kami akan membantu pengurusan perijinan lartas dan fasilitas seperti LS/ Laporan Surveyor (Import/Export), SNI/ Standar Nasional Indonesia (Import/Export), Certificate of Origin (Import/Export), EN71/CE (Export), SASO (Export).',
    heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'LS/ Laporan Surveyor (Import/Export)',
      'SNI/ Standar Nasional Indonesia (Import/Export)',
      'Certificate of Origin (Import/Export)',
      'EN71/CE (Export)',
      'SASO (Export)'
    ],
    sections: [
      { heading: 'Navigasi Regulasi', body: 'Bantuan menyeluruh mengurus izin dan fasilitas sesuai komoditas.' },
      { heading: 'Mitigasi Risiko', body: 'Mengurangi potensi denda/hold akibat ketidakpatuhan.' },
    ],
    whyChooseUsTitle: 'Kami menyediakan jasa pengurusan perijinan lartas dan fasilitas seperti :'
  },
  'product-source': {
    key: 'product-source',
    title: 'Product Sourcing',
    summary: 'Anda tidak perlu repot mencari supplier untuk barang yang Anda butuhkan, sebab kami berkomitmen melayani proses pengadaan barang di China. Dengan staff handal kami di China, layanan yang kami sediakan antara lain :',
    heroImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Pencarian Barang',
      'Penawaran harga beserta spesifikasi barang',
      'Payment',
      'Quality Control (QC)'
    ],
    sections: [
      {
        heading: 'Proses Terstruktur',
        body: 'Tim kami melakukan analisis kebutuhan, kurasi supplier, negosiasi, dan validasi kualitas agar Anda mendapatkan barang yang tepat dengan harga terbaik.'
      },
      {
        heading: 'Dukungan End-to-End',
        body: 'Mulai dari pencarian, pemesanan, pembayaran, hingga pengiriman—semua dikelola dalam satu alur yang rapi.'
      }
    ],
    whyChooseUsTitle: 'Layanan yang kami sediakan antara lain :'
  }
}