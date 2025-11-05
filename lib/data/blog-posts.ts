import { BlogPost, BlogPostData } from '../types'

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Tips Memilih Jasa Logistik yang Tepat untuk Bisnis Anda',
    excerpt: 'Panduan lengkap untuk memilih penyedia jasa logistik yang sesuai dengan kebutuhan bisnis Anda.',
    date: '15 Desember 2024',
    category: 'Tips & Tricks',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Mengenal Teknologi Tracking Real-time dalam Logistik',
    excerpt: 'Bagaimana teknologi GPS dan IoT mengubah cara kita melacak pengiriman barang secara real-time.',
    date: '10 Desember 2024',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '7 min read'
  },
  {
    id: '3',
    title: 'Strategi Optimasi Supply Chain untuk Efisiensi Maksimal',
    excerpt: 'Langkah-langkah praktis untuk mengoptimalkan supply chain dan meningkatkan efisiensi operasional.',
    date: '5 Desember 2024',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '6 min read'
  },
  {
    id: '4',
    title: 'Peran Asuransi dalam Pengiriman Internasional',
    excerpt: 'Pentingnya perlindungan asuransi untuk melindungi barang berharga selama proses pengiriman.',
    date: '1 Desember 2024',
    category: 'Insurance',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '4 min read'
  },
  {
    id: '5',
    title: 'Tren Logistik 2024: Digitalisasi dan Otomasi',
    excerpt: 'Mengulas tren terbaru dalam industri logistik yang akan mendominasi tahun 2024.',
    date: '25 November 2024',
    category: 'Trends',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '8 min read'
  },
  {
    id: '6',
    title: 'Cara Menghitung Biaya Logistik yang Akurat',
    excerpt: 'Panduan lengkap untuk menghitung total biaya logistik dan menghindari hidden costs.',
    date: '20 November 2024',
    category: 'Finance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '6 min read'
  },
  {
    id: '7',
    title: 'Panduan Lengkap Pengiriman Door-to-Door Service',
    excerpt: 'Pelajari cara kerja layanan door-to-door dan manfaatnya untuk bisnis Anda.',
    date: '15 November 2024',
    category: 'Logistics',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '5 min read'
  },
  {
    id: '8',
    title: 'Teknologi Warehouse Management System Modern',
    excerpt: 'Bagaimana WMS dapat meningkatkan efisiensi operasional gudang Anda.',
    date: '10 November 2024',
    category: 'Warehouse',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '7 min read'
  },
  {
    id: '9',
    title: 'Strategi Pengiriman Internasional yang Efektif',
    excerpt: 'Tips dan trik untuk mengoptimalkan pengiriman barang ke luar negeri.',
    date: '5 November 2024',
    category: 'Shipping',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '6 min read'
  },
  {
    id: '10',
    title: 'Manajemen Risiko dalam Logistik Modern',
    excerpt: 'Cara mengidentifikasi dan mengelola risiko dalam rantai pasokan.',
    date: '1 November 2024',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '8 min read'
  },
  {
    id: '11',
    title: 'Custom Clearance: Panduan Lengkap untuk Importir',
    excerpt: 'Memahami proses dan persyaratan bea cukai untuk pengiriman internasional.',
    date: '28 Oktober 2024',
    category: 'Shipping',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '6 min read'
  },
  {
    id: '12',
    title: 'Product Sourcing dari China: Strategi dan Tips',
    excerpt: 'Panduan praktis mencari dan mengelola supplier di pasar China.',
    date: '25 Oktober 2024',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    readTime: '7 min read'
  }
]

export const blogPostData: BlogPostData = {
  '1': {
    ...blogPosts[0],
    content: `
      <p>Memilih jasa logistik yang tepat adalah kunci sukses dalam menjalankan bisnis. Dengan begitu banyak pilihan penyedia jasa logistik di pasaran, bagaimana cara memilih yang terbaik untuk kebutuhan bisnis Anda?</p>

      <h2>1. Identifikasi Kebutuhan Bisnis Anda</h2>
      <p>Sebelum memilih jasa logistik, penting untuk memahami kebutuhan spesifik bisnis Anda. Apakah Anda memerlukan pengiriman domestik atau internasional? Berapa volume pengiriman per bulan? Apakah ada persyaratan khusus untuk handling barang?</p>

      <h2>2. Evaluasi Jaringan dan Coverage</h2>
      <p>Pastikan penyedia jasa logistik memiliki jaringan yang luas dan dapat menjangkau area tujuan pengiriman Anda. Jaringan yang kuat akan memastikan pengiriman yang lebih cepat dan efisien.</p>

      <h2>3. Teknologi dan Tracking</h2>
      <p>Di era digital ini, teknologi tracking real-time menjadi kebutuhan wajib. Pilih penyedia yang menawarkan sistem tracking yang akurat dan mudah diakses.</p>

      <h2>4. Reputasi dan Pengalaman</h2>
      <p>Periksa track record dan pengalaman penyedia jasa logistik. Baca review dari klien lain dan pastikan mereka memiliki reputasi yang baik di industri.</p>

      <h2>5. Harga dan Nilai Tambah</h2>
      <p>Harga bukan satu-satunya faktor yang harus dipertimbangkan. Lihat juga nilai tambah yang ditawarkan seperti asuransi, customer service, dan layanan tambahan lainnya.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '2': {
    ...blogPosts[1],
    content: `
      <p>Teknologi tracking real-time telah merevolusi industri logistik. Dengan bantuan GPS dan Internet of Things (IoT), kita sekarang dapat melacak posisi barang secara akurat dan real-time.</p>

      <h2>Bagaimana Teknologi Tracking Bekerja?</h2>
      <p>Sistem tracking menggunakan kombinasi GPS, sensor IoT, dan konektivitas seluler untuk memberikan informasi lokasi yang akurat. Data ini kemudian diproses dan ditampilkan melalui aplikasi mobile atau dashboard web.</p>

      <h2>Manfaat Tracking Real-time</h2>
      <ul>
        <li>Transparansi penuh dalam proses pengiriman</li>
        <li>Prediksi waktu kedatangan yang lebih akurat</li>
        <li>Deteksi dini masalah dalam perjalanan</li>
        <li>Peningkatan kepercayaan pelanggan</li>
      </ul>

      <h2>Tren Masa Depan</h2>
      <p>Dengan perkembangan AI dan machine learning, sistem tracking akan menjadi lebih cerdas dalam memprediksi dan mencegah masalah sebelum terjadi.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '3': {
    ...blogPosts[2],
    content: `
      <p>Optimasi supply chain adalah kunci untuk meningkatkan efisiensi operasional dan mengurangi biaya. Berikut adalah strategi praktis yang dapat diterapkan.</p>

      <h2>1. Analisis Supply Chain Saat Ini</h2>
      <p>Lakukan audit menyeluruh terhadap proses supply chain Anda. Identifikasi bottleneck dan area yang dapat diperbaiki.</p>

      <h2>2. Implementasi Teknologi</h2>
      <p>Gunakan software ERP dan sistem otomasi untuk mengintegrasikan semua aspek supply chain Anda.</p>

      <h2>3. Kolaborasi dengan Supplier</h2>
      <p>Bangun hubungan yang kuat dengan supplier untuk memastikan ketersediaan bahan baku yang konsisten.</p>

      <h2>4. Optimasi Inventory</h2>
      <p>Implementasikan sistem just-in-time untuk mengurangi biaya penyimpanan sambil memastikan ketersediaan produk.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '4': {
    ...blogPosts[3],
    content: `
      <p>Asuransi pengiriman sangat penting untuk melindungi barang berharga selama proses pengiriman internasional.</p>

      <h2>Jenis Asuransi Pengiriman</h2>
      <ul>
        <li>Asuransi dasar (basic coverage)</li>
        <li>Asuransi all risk</li>
        <li>Asuransi khusus untuk barang tertentu</li>
      </ul>

      <h2>Kapan Asuransi Diperlukan?</h2>
      <p>Asuransi sangat direkomendasikan untuk pengiriman barang bernilai tinggi, barang mudah rusak, atau pengiriman internasional.</p>

      <h2>Tips Memilih Asuransi</h2>
      <p>Pilih penyedia asuransi yang memiliki reputasi baik dan proses klaim yang mudah. Pastikan coverage sesuai dengan nilai barang Anda.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '5': {
    ...blogPosts[4],
    content: `
      <p>Tahun 2024 menandai era baru dalam industri logistik dengan fokus pada digitalisasi dan otomasi.</p>

      <h2>Digitalisasi Proses</h2>
      <p>Transformasi digital meliputi penggunaan AI untuk optimasi rute, blockchain untuk transparansi, dan IoT untuk monitoring real-time.</p>

      <h2>Otomasi Gudang</h2>
      <p>Robot dan sistem otomasi gudang mengurangi kesalahan manusia dan meningkatkan efisiensi operasional.</p>

      <h2>Sustainability</h2>
      <p>Logistik hijau menjadi prioritas dengan penggunaan kendaraan listrik dan optimasi rute untuk mengurangi emisi karbon.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '6': {
    ...blogPosts[5],
    content: `
      <p>Menghitung biaya logistik yang akurat sangat penting untuk menentukan harga jual dan profitabilitas bisnis.</p>

      <h2>Komponen Biaya Logistik</h2>
      <ul>
        <li>Biaya transportasi</li>
        <li>Biaya penyimpanan</li>
        <li>Biaya handling</li>
        <li>Biaya administrasi</li>
        <li>Biaya asuransi</li>
      </ul>

      <h2>Cara Menghitung Biaya Total</h2>
      <p>Gunakan rumus: Total Biaya Logistik = (Biaya Transportasi + Biaya Penyimpanan + Biaya Handling + Biaya Lainnya) / Total Unit</p>

      <h2>Tips Mengurangi Biaya</h2>
      <p>Optimasi rute, konsolidasi pengiriman, dan negosiasi dengan supplier dapat membantu mengurangi biaya logistik.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '7': {
    ...blogPosts[6],
    content: `
      <p>Layanan door-to-door service telah menjadi pilihan populer untuk bisnis yang membutuhkan kemudahan dan efisiensi dalam pengiriman barang.</p>

      <h2>Apa itu Door-to-Door Service?</h2>
      <p>Door-to-door service adalah layanan pengiriman lengkap dimana penyedia logistik menangani seluruh proses dari pengambilan barang di lokasi pengirim hingga sampai ke alamat tujuan penerima.</p>

      <h2>Keunggulan Door-to-Door Service</h2>
      <ul>
        <li>Kemudahan tanpa repot untuk pengirim</li>
        <li>Tracking real-time dari awal hingga akhir</li>
        <li>Tanggung jawab penuh dari penyedia logistik</li>
        <li>Biaya yang lebih transparan</li>
        <li>Waktu pengiriman yang dapat diprediksi</li>
      </ul>

      <h2>Proses Kerja Door-to-Door</h2>
      <p>Mulai dari pickup di warehouse pengirim, handling di gudang transit, transportasi ke tujuan, hingga delivery ke alamat akhir penerima.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '8': {
    ...blogPosts[7],
    content: `
      <p>Warehouse Management System (WMS) modern telah mengubah cara perusahaan mengelola operasional gudang mereka.</p>

      <h2>Fungsi Utama WMS</h2>
      <ul>
        <li>Inventory tracking real-time</li>
        <li>Optimasi space utilization</li>
        <li>Order picking automation</li>
        <li>Reporting dan analytics</li>
        <li>Integration dengan ERP system</li>
      </ul>

      <h2>Manfaat Implementasi WMS</h2>
      <p>Meningkatkan akurasi inventory, mengurangi waktu picking, meminimalkan error, dan memberikan insights untuk optimasi operasional.</p>

      <h2>Teknologi WMS Modern</h2>
      <p>Menggunakan barcode scanning, RFID, IoT sensors, dan AI untuk predictive maintenance dan demand forecasting.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '9': {
    ...blogPosts[8],
    content: `
      <p>Pengiriman internasional membutuhkan strategi yang matang untuk memastikan barang sampai dengan aman dan efisien.</p>

      <h2>Faktor Penting dalam Pengiriman Internasional</h2>
      <ul>
        <li>Pemilihan moda transportasi yang tepat</li>
        <li>Dokumentasi yang lengkap dan akurat</li>
        <li>Compliance dengan regulasi internasional</li>
        <li>Manajemen risiko dan asuransi</li>
        <li>Optimasi biaya dan waktu</li>
      </ul>

      <h2>Strategi Efektif</h2>
      <p>Konsolidasi kargo, pemilihan freight forwarder terpercaya, dan penggunaan teknologi tracking untuk visibility penuh.</p>

      <h2>Tantangan dan Solusi</h2>
      <p>Mengatasi hambatan bea cukai, perbedaan regulasi, dan risiko kerusakan dengan mitra yang berpengalaman.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '10': {
    ...blogPosts[9],
    content: `
      <p>Risiko dalam logistik dapat berdampak besar pada bisnis. Manajemen risiko yang baik adalah kunci keberhasilan.</p>

      <h2>Jenis Risiko dalam Logistik</h2>
      <ul>
        <li>Risiko operasional (delay, damage)</li>
        <li>Risiko keuangan (fluktuasi biaya)</li>
        <li>Risiko regulasi (perubahan kebijakan)</li>
        <li>Risiko supply chain disruption</li>
        <li>Risiko keamanan (pencurian, fraud)</li>
      </ul>

      <h2>Strategi Mitigasi Risiko</h2>
      <p>Diversifikasi supplier, asuransi komprehensif, contingency planning, dan teknologi monitoring real-time.</p>

      <h2>Business Continuity Planning</h2>
      <p>Mempersiapkan rencana darurat untuk berbagai skenario risiko dan memastikan kelangsungan bisnis.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '11': {
    ...blogPosts[10],
    content: `
      <p>Custom clearance adalah proses krusial dalam pengiriman internasional yang memerlukan pemahaman mendalam tentang regulasi bea cukai.</p>

      <h2>Dokumen yang Diperlukan</h2>
      <ul>
        <li>Commercial Invoice</li>
        <li>Bill of Lading/Airway Bill</li>
        <li>Certificate of Origin</li>
        <li>Packing List</li>
        <li>Import/Export Declaration</li>
      </ul>

      <h2>Proses Custom Clearance</h2>
      <p>Dari pemberitahuan kedatangan hingga pembayaran bea dan release barang oleh otoritas kepabeanan.</p>

      <h2>Tips Sukses Custom Clearance</h2>
      <p>Gunakan jasa custom broker berpengalaman, pastikan dokumentasi lengkap, dan pahami klasifikasi HS code yang benar.</p>
    `,
    author: 'Admin Global Transindo'
  },
  '12': {
    ...blogPosts[11],
    content: `
      <p>Product sourcing dari China telah menjadi strategi penting bagi banyak bisnis untuk mendapatkan produk berkualitas dengan harga kompetitif.</p>

      <h2>Langkah-Langkah Product Sourcing</h2>
      <ol>
        <li>Identifikasi kebutuhan produk spesifik</li>
        <li>Research platform dan marketplace China</li>
        <li>Evaluasi dan seleksi supplier potensial</li>
        <li>Quality control dan sampling</li>
        <li>Negosiasi harga dan terms</li>
        <li>Order placement dan production monitoring</li>
      </ol>

      <h2>Platform Sourcing Terpopuler</h2>
      <p>Alibaba, Made-in-China, Global Sources, dan 1688.com sebagai platform utama untuk mencari supplier China.</p>

      <h2>Risiko dan Mitigasi</h2>
      <p>Mengatasi risiko quality control, IP protection, dan payment security dengan due diligence yang thorough.</p>
    `,
    author: 'Admin Global Transindo'
  }
}

export const categories = ['All', 'Tips & Tricks', 'Technology', 'Business', 'Insurance', 'Trends', 'Finance', 'Logistics', 'Shipping', 'Warehouse']