import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { blogPostData } from '@/lib/data/blog-posts'

interface BlogPostPageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = blogPostData[params.id as keyof typeof blogPostData]

  if (!post) {
    return {
      title: 'Artikel Tidak Ditemukan - Global Transindo Logistics'
    }
  }

  return {
    title: `${post.title} - Global Transindo Logistics`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPostData[params.id as keyof typeof blogPostData]

  if (!post) {
    notFound()
  }

  // Additional safety check - this should never happen due to notFound() above
  if (!post.category) {
    notFound()
  }

  return (
    <MainLayout>
      <div>
        {/* Hero Section */}
        <section className="bg-primary text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <span className="bg-secondary-100 text-secondary text-sm font-semibold px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-blue-200 text-sm ml-4">{post.readTime}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {post.title}
              </h1>
              <div className="flex items-center justify-center text-blue-200 text-sm">
                <span>Oleh {post.author}</span>
                <span className="mx-2">•</span>
                <span>{post.date}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <Image
                src={post.image}
                alt={post.title}
                width={800}
                height={600}
                className="w-full h-64 md:h-96 object-cover rounded-lg"
                priority
              />
            </div>
            
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content || '' }}
            />
          </div>
        </article>

        {/* Related Articles */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary mb-8 text-center">
              Artikel Terkait
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                  alt="Related article"
                  width={500}
                  height={192}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Mengenal Teknologi Tracking Real-time
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Bagaimana teknologi GPS dan IoT mengubah cara kita melacak pengiriman...
                  </p>
                  <Link
                    href="/blog/2"
                    className="text-secondary hover:text-primary font-semibold text-sm"
                  >
                    Baca Selengkapnya →
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                  alt="Related article"
                  width={500}
                  height={192}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Strategi Optimasi Supply Chain
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Langkah-langkah praktis untuk mengoptimalkan supply chain...
                  </p>
                  <Link
                    href="/blog/3"
                    className="text-secondary hover:text-primary font-semibold text-sm"
                  >
                    Baca Selengkapnya →
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                  alt="Related article"
                  width={500}
                  height={192}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Peran Asuransi dalam Pengiriman
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Pentingnya perlindungan asuransi untuk melindungi barang...
                  </p>
                  <Link
                    href="/blog/4"
                    className="text-secondary hover:text-primary font-semibold text-sm"
                  >
                    Baca Selengkapnya →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Back to Blog */}
        <section className="py-8 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center text-orange-500 hover:text-orange-600 font-semibold"
            >
              ← Kembali ke Blog
            </Link>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
