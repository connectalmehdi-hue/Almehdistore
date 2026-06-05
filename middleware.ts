import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ADMIN_PATH = '/admin'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!pathname.startsWith(ADMIN_PATH)) {
    return NextResponse.next()
  }

  const adminSession = request.cookies.get('admin_session')?.value
  const adminSecret = process.env.ADMIN_SESSION_SECRET

  if (!adminSession || !adminSecret || adminSession !== adminSecret) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
