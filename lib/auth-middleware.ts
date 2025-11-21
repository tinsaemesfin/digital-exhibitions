import { NextResponse, type NextRequest } from 'next/server'
import { DUMMY_USERS } from './dummy-data'

const AUTH_COOKIE_NAME = 'auth_user_id'

export async function updateSession(request: NextRequest) {
  const userId = request.cookies.get(AUTH_COOKIE_NAME)?.value
  const user = userId ? DUMMY_USERS.find((u) => u.id === userId) : null

  // Protected routes
  const protectedPaths = ['/dashboard', '/events/create', '/booth', '/admin']
  const isProtectedPath = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  )

  if (isProtectedPath && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('redirect', request.nextUrl.pathname)
    return NextResponse.redirect(url)
  }

  // Admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!user || user.role !== 'SUPER_ADMIN') {
      const url = request.nextUrl.clone()
      url.pathname = '/dashboard'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

