import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Adi Pragata</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
            PT ADI PRAGATA LOGISTIK
            adalah perusahaan Freight Forwarder yang memberikan service dibidang Export dan Import barang baik melalui Laut maupun Udara.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  beranda
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Layanan Kami
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Hubungi Kami
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Layanan Kami</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/domestic" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Product Sourcing
                </Link>
              </li>
              <li>
                <Link href="/services/logistics" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Logistic
                </Link>
              </li>
              <li>
                <Link href="/services/international" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  International Freight Forward
                </Link>
              </li>
              <li>
                <Link href="/services/warehouse" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Warehouse
                </Link>
              </li>
              <li>
                <Link href="/services/customs" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Custom Clear
                </Link>
              </li>
              <li>
                <Link href="/services/door-to-door" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Door to Door Service
                </Link>
              </li>
              <li>
                <Link href="/services/latras-facility" className="text-gray-300 hover:text-secondary transition-colors text-sm">
                  Lartas & Fasilitas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-secondary mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <p className="text-gray-300 text-sm">
                  Ruko Soho Aerobiz, Jl. Raya Citra Garden 8<br />
                  Kel. Pegadungan, Kec. Kalideres<br />
                  West Jakarta, Jakarta 11830
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-secondary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <p className="text-gray-300 text-sm">+62 21 - 50112196</p>
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-secondary mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 15a1 1 0 110-2 1 1 0 010 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-gray-300 text-sm">+62 851 6260 5797</p>
                </div>

                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-secondary mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 15a1 1 0 110-2 1 1 0 010 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-gray-300 text-sm">+62 811 8383 818</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-secondary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <p className="text-gray-300 text-sm">info@adipragata.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 Adi Pragata. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
