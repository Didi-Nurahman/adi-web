'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts, categories } from '@/lib/data/blog-posts'

export default function BlogClient() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Handle scroll effect for navbar color change
  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('[data-section="hero"]') as HTMLElement
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight
        setIsScrolled(window.scrollY > heroBottom - 100) // Small offset for smooth transition
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial state

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section data-section="hero" className="bg-primary text-white py-20 h-[75vh] flex items-center justify-center">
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
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-secondary text-white'
                    : isScrolled
                    ? 'bg-white text-gray-700 hover:bg-secondary-100 border border-gray-200'
                    : 'bg-white text-gray-700 hover:bg-secondary-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Post */}
          {selectedCategory === 'All' && (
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
          )}

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => selectedCategory === 'All' || post.category === selectedCategory).slice(selectedCategory === 'All' ? 1 : 0).map((post) => (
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
  )
}