import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Blog & Artikel Logistik - Adi Pragata',
  description: 'Temukan artikel dan tips terbaru seputar logistik, supply chain, dan pengiriman dari Adi Pragata. Insight profesional untuk mengoptimalkan operasional logistik bisnis Anda.',
  keywords: 'blog logistik, tips supply chain, artikel pengiriman, insight logistik, Adi Pragata blog',
}

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: 'Tips Memilih Jasa Logistik yang Tepat untuk Bisnis Anda',
      excerpt: 'Panduan lengkap untuk memilih penyedia jasa logistik yang sesuai dengan kebutuhan bisnis Anda.',
      date: '15 Desember 2024',
      category: 'Tips & Tricks',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Mengenal Teknologi Tracking Real-time dalam Logistik',
      excerpt: 'Bagaimana teknologi GPS dan IoT mengubah cara kita melacak pengiriman barang secara real-time.',
      date: '10 Desember 2024',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Strategi Optimasi Supply Chain untuk Efisiensi Maksimal',
      excerpt: 'Langkah-langkah praktis untuk mengoptimalkan supply chain dan meningkatkan efisiensi operasional.',
      date: '5 Desember 2024',
      category: 'Business',
      image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Peran Asuransi dalam Pengiriman Internasional',
      excerpt: 'Pentingnya perlindungan asuransi untuk melindungi barang berharga selama proses pengiriman.',
      date: '1 Desember 2024',
      category: 'Insurance',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      readTime: '4 min read'
    },
    {
      id: 5,
      title: 'Tren Logistik 2024: Digitalisasi dan Otomasi',
      excerpt: 'Mengulas tren terbaru dalam industri logistik yang akan mendominasi tahun 2024.',
      date: '25 November 2024',
      category: 'Trends',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      readTime: '8 min read'
    },
    {
      id: 6,
      title: 'Cara Menghitung Biaya Logistik yang Akurat',
      excerpt: 'Panduan lengkap untuk menghitung total biaya logistik dan menghindari hidden costs.',
      date: '20 November 2024',
      category: 'Finance',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      readTime: '6 min read'
    }
  ]

  const categories = ['All', 'Tips & Tricks', 'Technology', 'Business', 'Insurance', 'Trends', 'Finance']

  return (
    <MainLayout>
      <div>
        {/* Hero Section */}
        <section className="bg-primary text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Blog & Artikel
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Temukan tips, panduan, dan insight terbaru seputar dunia logistik dan supply chain
            </p>
          </div>
        </section>

        {/* Blog Content */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Categories Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === 'All'
                      ? 'bg-secondary text-white'
                      : 'bg-white text-gray-700 hover:bg-secondary-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Featured Post */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-primary mb-8">Artikel Terbaru</h2>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <Image
                      src={blogPosts[0].image}
                      alt={blogPosts[0].title}
                      width={500}
                      height={400}
                      className="w-full h-64 md:h-full object-cover"
                      priority
                    />
                  </div>
                  <div className="md:w-1/2 p-8">
                    <div className="flex items-center mb-4">
                      <span className="bg-secondary-100 text-secondary text-xs font-semibold px-2.5 py-0.5 rounded">
                        {blogPosts[0].category}
                      </span>
                      <span className="text-gray-500 text-sm ml-4">{blogPosts[0].readTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-4">
                      {blogPosts[0].title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {blogPosts[0].excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{blogPosts[0].date}</span>
                      <Link
                        href={`/blog/${blogPosts[0].id}`}
                        className="text-secondary hover:text-primary font-semibold"
                      >
                        Baca Selengkapnya →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.slice(1).map((post) => (
                <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={192}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <span className="bg-secondary-100 text-secondary text-xs font-semibold px-2.5 py-0.5 rounded">
                        {post.category}
                      </span>
                      <span className="text-gray-500 text-sm ml-4">{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{post.date}</span>
                      <Link
                        href={`/blog/${post.id}`}
                        className="text-secondary hover:text-primary font-semibold text-sm"
                      >
                        Baca →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-12">
              <button className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary transition duration-300">
                Muat Lebih Banyak
              </button>
            </div>
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="py-16 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Berlangganan Newsletter
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Dapatkan artikel terbaru dan tips logistik langsung di inbox Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button className="bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary transition duration-300">
                Berlangganan
              </button>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
