import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import Services from '@/components/sections/Services'

export const metadata: Metadata = {
  title: 'Layanan Logistik Profesional - Adi Pragata',
  description: 'Temukan berbagai layanan logistik profesional Adi Pragata termasuk pengiriman domestik, internasional, warehouse management, dan door-to-door service dengan standar internasional.',
  keywords: 'layanan logistik, pengiriman domestik, pengiriman internasional, warehouse management, door to door service, Adi Pragata',
}

export default function ServicesPage() {
  return (
    <MainLayout>
      <div>
        {/* Hero Section */}
        <section className="bg-primary text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Layanan Kami
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Solusi logistik lengkap untuk semua kebutuhan bisnis Anda dengan standar internasional
            </p>
          </div>
        </section>

        {/* Services Section */}
        <Services />

        {/* Additional Services */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Layanan Tambahan
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Kami juga menyediakan layanan pendukung untuk memastikan kelancaran operasi bisnis Anda
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="bg-secondary text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Custom Clearance</h3>
                <p className="text-gray-600">Layanan bea cukai dan dokumen impor/ekspor yang lengkap dan profesional</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="bg-secondary text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Insurance</h3>
                <p className="text-gray-600">Perlindungan asuransi penuh untuk barang Anda selama proses pengiriman</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="bg-secondary text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Quality Control</h3>
                <p className="text-gray-600">Pemeriksaan kualitas barang sebelum dan sesudah pengiriman</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Butuh Konsultasi Layanan?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Tim ahli kami siap membantu Anda memilih layanan yang tepat sesuai kebutuhan bisnis
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300"
            >
              Hubungi Kami
            </a>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
