import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './auth'

export function middleware(request: NextRequest) {
  // Get the pathname of the request (e.g. /dashboard, /api/protected)
  const path = request.nextUrl.pathname

  // Define public paths that don't require authentication
  const publicPaths = ['/login', '/api/auth/login', '/api/auth/register']
  const isPublicPath = publicPaths.includes(path)

  if (isPublicPath) {
    return NextResponse.next()
  }

  // For protected routes, check for JWT token
  const token = request.cookies.get('token')?.value ||
                request.headers.get('authorization')?.replace('Bearer ', '')

  if (!token) {
    // Redirect to login for page routes
    if (!path.startsWith('/api/')) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    // Return 401 for API routes
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Verify the token
  const payload = verifyToken(token)
  if (!payload) {
    // Token is invalid
    if (!path.startsWith('/api/')) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }

  // Token is valid, proceed
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|login).*)',
  ],
}