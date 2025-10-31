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
  }
}

export const categories = ['All', 'Tips & Tricks', 'Technology', 'Business', 'Insurance', 'Trends', 'Finance']