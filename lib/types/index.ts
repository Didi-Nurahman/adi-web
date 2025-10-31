import { Metadata } from 'next'

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content?: string
  date: string
  category: string
  image: string
  readTime: string
  author?: string
}

export interface ServiceContent {
  key: string
  title: string
  summary: string
  heroImage: string
  highlights: string[]
  sections: Array<{ heading: string; body: string }>
  whyChooseUsTitle?: string
  whyChooseUsDescription?: string
}

export interface ServiceData {
  [key: string]: ServiceContent
}

export interface BlogPostData {
  [key: string]: BlogPost
}

export interface SEOMetadata extends Metadata {
  structuredData?: object
}

export interface DesignTokens {
  colors: {
    primary: string
    secondary: string
    accent: string
    neutral: {
      50: string
      100: string
      200: string
      300: string
      400: string
      500: string
      600: string
      700: string
      800: string
      900: string
    }
  }
  spacing: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
    '2xl': string
  }
  typography: {
    fontFamily: {
      sans: string
      serif: string
      mono: string
    }
    fontSize: {
      xs: string
      sm: string
      base: string
      lg: string
      xl: string
      '2xl': string
      '3xl': string
      '4xl': string
    }
  }
}