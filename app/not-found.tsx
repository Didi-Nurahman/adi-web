import Link from 'next/link'
import dynamic from 'next/dynamic'

// Lazy load MainLayout to reduce initial bundle size
const MainLayout = dynamic(() => import('@/components/layouts/MainLayout'), {
  loading: () => <div className="min-h-screen bg-gray-50" />
})

export default function NotFound() {
  return (
    <MainLayout>
      <div className="pt-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center contain-layout">
          <div className="mb-8 gpu-accelerated">
            <h1 className="text-9xl font-bold text-primary mb-4 animate-fade-in-down">404</h1>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Halaman Tidak Ditemukan</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
              Maaf, halaman yang Anda cari tidak ditemukan. Silakan periksa URL atau kembali ke halaman utama Adi Pragata.
            </p>
          </div>

          <div className="space-x-4 gpu-accelerated">
            <Link
              href="/"
              className="inline-block bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary transition-all duration-300 transform hover:scale-105 hover:shadow-lg will-change-transform"
            >
              Kembali ke Beranda
            </Link>
            <Link
              href="/contact"
              className="inline-block border-2 border-secondary text-secondary px-6 py-3 rounded-lg font-semibold hover:bg-secondary hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg will-change-transform"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
