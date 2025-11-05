import { generateToken, verifyToken, hashPassword, verifyPassword } from '@/lib/auth'

describe('Auth Functions', () => {
  describe('generateToken', () => {
    it('should generate a valid JWT token', () => {
      const payload = { userId: 1, email: 'test@example.com' }
      const token = generateToken(payload)

      expect(typeof token).toBe('string')
      expect(token.split('.')).toHaveLength(3) // JWT has 3 parts separated by dots
    })

    it('should include correct payload in token', () => {
      const payload = { userId: 123, email: 'test@example.com' }
      const token = generateToken(payload)
      const decoded = verifyToken(token)

      expect(decoded).toBeTruthy()
      expect(decoded?.userId).toBe(123)
      expect(decoded?.email).toBe('test@example.com')
    })
  })

  describe('verifyToken', () => {
    it('should verify a valid token and return payload', () => {
      const payload = { userId: 1, email: 'test@example.com' }
      const token = generateToken(payload)
      const decoded = verifyToken(token)

      expect(decoded?.userId).toBe(payload.userId)
      expect(decoded?.email).toBe(payload.email)
    })

    it('should return null for invalid token', () => {
      const invalidToken = 'invalid.jwt.token'
      const decoded = verifyToken(invalidToken)

      expect(decoded).toBeNull()
    })

    it('should return null for expired token', () => {
      // Create a token with very short expiration (1 second)
      const payload = { userId: 1, email: 'test@example.com' }
      const expiredToken = generateToken(payload)

      // Wait for token to expire by advancing time
      jest.useFakeTimers()
      jest.advanceTimersByTime(7 * 24 * 60 * 60 * 1000 + 1000) // 7 days + 1 second

      const decoded = verifyToken(expiredToken)
      expect(decoded).toBeNull()

      jest.useRealTimers()
    })
  })

  describe('hashPassword', () => {
    it('should hash a password', async () => {
      const password = 'testpassword123'
      const hashed = await hashPassword(password)

      expect(typeof hashed).toBe('string')
      expect(hashed).not.toBe(password)
      expect(hashed.length).toBeGreaterThan(0)
    })

    it('should generate different hashes for same password', async () => {
      const password = 'testpassword123'
      const hash1 = await hashPassword(password)
      const hash2 = await hashPassword(password)

      expect(hash1).not.toBe(hash2) // bcrypt generates different salts
    })
  })

  describe('verifyPassword', () => {
    it('should verify correct password', async () => {
      const password = 'testpassword123'
      const hashed = await hashPassword(password)
      const isValid = await verifyPassword(password, hashed)

      expect(isValid).toBe(true)
    })

    it('should reject incorrect password', async () => {
      const password = 'testpassword123'
      const wrongPassword = 'wrongpassword'
      const hashed = await hashPassword(password)
      const isValid = await verifyPassword(wrongPassword, hashed)

      expect(isValid).toBe(false)
    })
  })
})