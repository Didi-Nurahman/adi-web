import { Metadata } from 'next'
import MainLayout from '@/components/layouts/MainLayout'
import AboutUs from '@/components/sections/AboutUs'

export const metadata: Metadata = {
  title: 'Tentang Adi Pragata - Perusahaan Logistik Terpercaya',
  description: 'Pelajari lebih lanjut tentang Adi Pragata, perusahaan logistik terpercaya dengan pengalaman lebih dari 10 tahun di industri. Tim profesional dan layanan berkualitas tinggi.',
  keywords: 'tentang Adi Pragata, perusahaan logistik, tim profesional, pengalaman logistik, nilai perusahaan',
}

export default function AboutPage() {
  return (
    <MainLayout>
      <div>
        {/* Hero Section */}
        <section className="bg-primary text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Tentang Kami
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Mengenal lebih dekat Global Transindo Logistics dan komitmen kami dalam memberikan layanan logistik terbaik
            </p>
          </div>
        </section>

        {/* About Us Section */}
        <AboutUs />

        {/* Company Values */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Nilai-Nilai Perusahaan
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Prinsip-prinsip yang menjadi fondasi dalam setiap layanan yang kami berikan
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Kualitas</h3>
                <p className="text-gray-600">Kami berkomitmen memberikan layanan berkualitas tinggi dengan standar internasional</p>
              </div>

              <div className="text-center">
                <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Inovasi</h3>
                <p className="text-gray-600">Terus berinovasi dengan teknologi terdepan untuk meningkatkan efisiensi layanan</p>
              </div>

              <div className="text-center">
                <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Keandalan</h3>
                <p className="text-gray-600">Dapat diandalkan dalam setiap pengiriman dengan sistem tracking yang akurat</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Tim Profesional Kami
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Didukung oleh tim ahli yang berpengalaman di bidang logistik dan supply chain
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">CEO & Founder</h3>
                <p className="text-gray-600">15+ tahun pengalaman di industri logistik internasional</p>
              </div>

              <div className="text-center">
                <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">Operations Director</h3>
                <p className="text-gray-600">Spesialis dalam optimasi supply chain dan warehouse management</p>
              </div>

              <div className="text-center">
                <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">Customer Success Manager</h3>
                <p className="text-gray-600">Berpengalaman dalam memberikan solusi terbaik untuk setiap klien</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
