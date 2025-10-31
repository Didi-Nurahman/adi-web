import { Metadata } from 'next'
import { SEOMetadata, BlogPost, ServiceContent } from '../types'

export function generateBlogMetadata(post: BlogPost): SEOMetadata {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  return {
    title: `${post.title} - Adi Pragata`,
    description: post.excerpt,
    keywords: `${post.category}, blog logistik, artikel logistik, Adi Pragata`,
    authors: [{ name: post.author || 'Adi Pragata' }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${baseUrl}/blog/${post.id}`,
      siteName: 'Adi Pragata',
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: 'id_ID',
      type: 'article',
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author || 'Adi Pragata'],
      tags: [post.category],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
    alternates: {
      canonical: `${baseUrl}/blog/${post.id}`,
    },
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: post.image,
      datePublished: new Date(post.date).toISOString(),
      author: {
        '@type': 'Organization',
        name: post.author || 'Adi Pragata',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Adi Pragata',
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/logo.png`,
        },
      },
    },
  }
}

export function generateServiceMetadata(service: ServiceContent): SEOMetadata {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  return {
    title: `${service.title} - Adi Pragata`,
    description: service.summary,
    keywords: `${service.title.toLowerCase()}, logistik, jasa logistik, Adi Pragata`,
    openGraph: {
      title: service.title,
      description: service.summary,
      url: `${baseUrl}/services/${service.key}`,
      siteName: 'Adi Pragata',
      images: [
        {
          url: service.heroImage,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
      locale: 'id_ID',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: service.title,
      description: service.summary,
      images: [service.heroImage],
    },
    alternates: {
      canonical: `${baseUrl}/services/${service.key}`,
    },
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.summary,
      provider: {
        '@type': 'Organization',
        name: 'Adi Pragata',
      },
      image: service.heroImage,
    },
  }
}

export function generateDefaultMetadata(title: string, description: string, path: string = ''): SEOMetadata {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const url = path ? `${baseUrl}${path}` : baseUrl

  return {
    title,
    description,
    keywords: 'logistik Indonesia, pengiriman barang, freight forwarding, warehouse, Adi Pragata',
    authors: [{ name: 'Adi Pragata' }],
    creator: 'Adi Pragata',
    publisher: 'Adi Pragata',
    robots: 'index, follow',
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      url,
      siteName: 'Adi Pragata',
      title,
      description,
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
      title,
      description,
      images: ['/og-image.jpg'],
    },
    alternates: {
      canonical: url,
    },
  }
}