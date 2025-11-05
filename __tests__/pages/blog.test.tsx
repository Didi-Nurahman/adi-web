import { render, screen } from '@testing-library/react'
import BlogPostPage from '@/app/blog/[id]/page'

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    const { priority, ...rest } = props
    return <img {...rest} />
  }
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
  usePathname: jest.fn(() => '/'),
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn()
  }))
}))

describe('BlogPostPage', () => {

  it('renders blog post content correctly', () => {
    const mockParams = { id: '1' }

    render(<BlogPostPage params={mockParams} />)

    // Check if title is rendered
    expect(screen.getByText('Tips Memilih Jasa Logistik yang Tepat untuk Bisnis Anda')).toBeInTheDocument()

    // Check if category is rendered
    expect(screen.getByText('Tips & Tricks')).toBeInTheDocument()

    // Check if author is rendered
    expect(screen.getByText('Oleh Admin Global Transindo')).toBeInTheDocument()

    // Check if content is rendered
    expect(screen.getByText(/Memilih jasa logistik yang tepat/)).toBeInTheDocument()
  })

  it('renders related articles section', () => {
    const mockParams = { id: '1' }

    render(<BlogPostPage params={mockParams} />)

    // Check if related articles section exists
    expect(screen.getByText('Artikel Terkait')).toBeInTheDocument()

    // Check if related article titles are rendered
    expect(screen.getByText('Mengenal Teknologi Tracking Real-time')).toBeInTheDocument()
    expect(screen.getByText('Strategi Optimasi Supply Chain')).toBeInTheDocument()
    expect(screen.getByText('Peran Asuransi dalam Pengiriman')).toBeInTheDocument()
  })

  it('renders back to blog link', () => {
    const mockParams = { id: '1' }

    render(<BlogPostPage params={mockParams} />)

    // Check if back to blog link exists
    expect(screen.getByText('← Kembali ke Blog')).toBeInTheDocument()
  })

  it('handles non-existent blog post', () => {
    const mockParams = { id: '999' }
    const mockNotFound = jest.fn()

    // Mock notFound to throw an error
    require('next/navigation').notFound.mockImplementation(() => {
      throw new Error('NEXT_NOT_FOUND')
    })

    expect(() => render(<BlogPostPage params={mockParams} />)).toThrow('NEXT_NOT_FOUND')
  })

  it('renders different blog posts based on id', () => {
    const mockParams1 = { id: '1' }
    const mockParams2 = { id: '2' }

    const { rerender } = render(<BlogPostPage params={mockParams1} />)
    expect(screen.getByText('Tips Memilih Jasa Logistik yang Tepat untuk Bisnis Anda')).toBeInTheDocument()

    rerender(<BlogPostPage params={mockParams2} />)
    expect(screen.getByText('Mengenal Teknologi Tracking Real-time dalam Logistik')).toBeInTheDocument()
  })
})