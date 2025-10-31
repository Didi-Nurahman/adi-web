import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import dynamic from 'next/dynamic'
import { generateDefaultMetadata } from '@/lib/utils/seo'

// Lazy load client component
const BlogClient = dynamic(() => import('./BlogClient'), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-secondary/20 border-t-secondary mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Memuat artikel...</p>
      </div>
    </div>
  )
})

export const metadata: Metadata = generateDefaultMetadata(
  'Blog & Artikel Logistik - Adi Pragata',
  'Temukan artikel dan tips terbaru seputar logistik, supply chain, dan pengiriman dari Adi Pragata. Insight profesional untuk mengoptimalkan operasional logistik bisnis Anda.',
  '/blog'
)

export default function BlogPage() {
  return (
    <MainLayout>
      <BlogClient />
    </MainLayout>
  )
}
