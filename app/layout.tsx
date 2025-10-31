import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ErrorBoundary from '@/components/ui/ErrorBoundary'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter'
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Adi Pragata - Solusi Logistik Terpercaya & Profesional',
  description: 'Adi Pragata adalah perusahaan logistik terdepan yang menyediakan layanan pengiriman cepat, aman, dan terpercaya ke seluruh Indonesia. Warehouse, freight forwarding, dan door-to-door service dengan standar internasional.',
  keywords: 'logistik Indonesia, pengiriman barang, freight forwarding, warehouse, Adi Pragata, jasa logistik terpercaya, supply chain management',
  authors: [{ name: 'Adi Pragata' }],
  creator: 'Adi Pragata',
  publisher: 'Adi Pragata',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://adipragata.com',
    siteName: 'Adi Pragata',
    title: 'Adi Pragata - Solusi Logistik Terpercaya & Profesional',
    description: 'Perusahaan logistik terdepan dengan layanan pengiriman cepat, aman, dan terpercaya ke seluruh Indonesia.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Adi Pragata - Solusi Logistik Terpercaya',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adi Pragata - Solusi Logistik Terpercaya & Profesional',
    description: 'Perusahaan logistik terdepan dengan layanan pengiriman cepat, aman, dan terpercaya ke seluruh Indonesia.',
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#1a3f4a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <head>
        <link
          rel="preconnect"
          href="https://images.unsplash.com"
          crossOrigin=""
        />
        <link
          rel="dns-prefetch"
          href="//fonts.googleapis.com"
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  )
}
