import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'

export default function Hero() {
  return (
    <section data-section="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero-backgroud.mp4" type="video/mp4" />
          {/* Fallback image jika video tidak support */}
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
            }}
          />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Reveal>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            ONE STOP <span className="text-secondary">SOLUTION</span>
            <div className='block'> FOR EXPORT IMPORT</div>
          </h1>
        </Reveal>
        <Reveal delayMs={120}>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            KARENA BELI BARANG IMPORT SEMUDAH BELI BARANG LOKAL
          </p>
        </Reveal>
        <Reveal delayMs={220}>
          <Link
            href="/services"
            className="inline-block bg-secondary hover:bg-primary text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Layanan Kami
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
