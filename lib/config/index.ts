export const config = {
  site: {
    name: 'Adi Pragata',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    description: 'Adi Pragata adalah perusahaan logistik terdepan yang menyediakan layanan pengiriman cepat, aman, dan terpercaya ke seluruh Indonesia.',
    keywords: 'logistik Indonesia, pengiriman barang, freight forwarding, warehouse, Adi Pragata, jasa logistik terpercaya, supply chain management',
  },
  contact: {
    phone: '+62 21 5555 8888',
    email: 'info@adipragata.com',
    address: 'Jl. Gatot Subroto No. 88, Jakarta Selatan 12950, Indonesia',
  },
  social: {
    linkedin: 'https://linkedin.com/company/adi-pragata',
    twitter: 'https://twitter.com/adipragata',
    facebook: 'https://facebook.com/adipragata',
  },
  api: {
    timeout: 10000,
    retries: 3,
  },
  features: {
    enableAnalytics: process.env.NODE_ENV === 'production',
    enableErrorReporting: process.env.NODE_ENV === 'production',
    enableServiceWorker: true,
  },
}