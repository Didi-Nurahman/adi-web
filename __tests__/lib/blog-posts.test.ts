import { blogPosts, blogPostData, categories } from '@/lib/data/blog-posts'

describe('Blog Posts Data', () => {
  describe('blogPosts', () => {
    it('should have valid blog post structure', () => {
      expect(Array.isArray(blogPosts)).toBe(true)
      expect(blogPosts.length).toBeGreaterThan(0)

      const post = blogPosts[0]
      expect(post).toHaveProperty('id')
      expect(post).toHaveProperty('title')
      expect(post).toHaveProperty('excerpt')
      expect(post).toHaveProperty('date')
      expect(post).toHaveProperty('category')
      expect(post).toHaveProperty('image')
      expect(post).toHaveProperty('readTime')
    })

    it('should have unique IDs', () => {
      const ids = blogPosts.map(post => post.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(ids.length)
    })

    it('should have valid categories', () => {
      blogPosts.forEach(post => {
        expect(categories).toContain(post.category)
      })
    })

    it('should have valid image URLs', () => {
      blogPosts.forEach(post => {
        expect(typeof post.image).toBe('string')
        expect(post.image).toMatch(/^https?:\/\//)
      })
    })
  })

  describe('blogPostData', () => {
    it('should have content for all blog posts', () => {
      blogPosts.forEach(post => {
        expect(blogPostData).toHaveProperty(post.id)
        const fullPost = blogPostData[post.id]
        expect(fullPost).toHaveProperty('content')
        expect(typeof fullPost.content).toBe('string')
        expect(fullPost.content?.length).toBeGreaterThan(0)
      })
    })

    it('should have valid full post structure', () => {
      const postId = blogPosts[0].id
      const fullPost = blogPostData[postId]

      expect(fullPost).toHaveProperty('id')
      expect(fullPost).toHaveProperty('title')
      expect(fullPost).toHaveProperty('excerpt')
      expect(fullPost).toHaveProperty('date')
      expect(fullPost).toHaveProperty('category')
      expect(fullPost).toHaveProperty('image')
      expect(fullPost).toHaveProperty('readTime')
      expect(fullPost).toHaveProperty('content')
      expect(fullPost).toHaveProperty('author')
    })

    it('should have HTML content', () => {
      const postId = blogPosts[0].id
      const content = blogPostData[postId].content

      expect(content).toMatch(/<p>/)
      expect(content).toMatch(/<\/p>/)
    })

    it('should have consistent data between blogPosts and blogPostData', () => {
      blogPosts.forEach(post => {
        const fullPost = blogPostData[post.id]

        expect(fullPost.id).toBe(post.id)
        expect(fullPost.title).toBe(post.title)
        expect(fullPost.excerpt).toBe(post.excerpt)
        expect(fullPost.date).toBe(post.date)
        expect(fullPost.category).toBe(post.category)
        expect(fullPost.image).toBe(post.image)
        expect(fullPost.readTime).toBe(post.readTime)
      })
    })
  })

  describe('categories', () => {
    it('should include "All" category', () => {
      expect(categories).toContain('All')
    })

    it('should include all categories from blog posts', () => {
      const postCategories = Array.from(new Set(blogPosts.map(post => post.category)))
      postCategories.forEach(category => {
        expect(categories).toContain(category)
      })
    })

    it('should be an array of strings', () => {
      expect(Array.isArray(categories)).toBe(true)
      categories.forEach(category => {
        expect(typeof category).toBe('string')
      })
    })
  })

  describe('Data integrity', () => {
    it('should have valid date format', () => {
      blogPosts.forEach(post => {
        // Indonesian date format like "15 Desember 2024"
        const dateStr = post.date
        expect(typeof dateStr).toBe('string')
        expect(dateStr.length).toBeGreaterThan(0)
        // Check if it contains month names in Indonesian
        const indonesianMonths = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
        const hasMonth = indonesianMonths.some(month => dateStr.includes(month))
        expect(hasMonth).toBe(true)
      })
    })

    it('should have reasonable read times', () => {
      blogPosts.forEach(post => {
        expect(post.readTime).toMatch(/\d+ min read/)
        const minutes = parseInt(post.readTime)
        expect(minutes).toBeGreaterThan(0)
        expect(minutes).toBeLessThan(60) // Assuming no post takes more than 1 hour to read
      })
    })
  })
})