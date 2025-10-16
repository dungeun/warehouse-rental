import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const isAuth = !!token
    const isAuthPage =
      req.nextUrl.pathname.startsWith('/auth/signin') ||
      req.nextUrl.pathname.startsWith('/auth/signup')
    const isAdminPage = req.nextUrl.pathname.startsWith('/admin')
    const isReservationPage = req.nextUrl.pathname.startsWith('/reservation')

    // 로그인 페이지로 이동하려는데 이미 로그인된 경우
    if (isAuthPage && isAuth) {
      return NextResponse.redirect(new URL('/', req.url))
    }

    // 예약 페이지인데 로그인되지 않은 경우
    if (isReservationPage && !isAuth) {
      return NextResponse.redirect(
        new URL(`/auth/signin?callbackUrl=${encodeURIComponent('/reservation')}`, req.url)
      )
    }

    // 어드민 페이지인데 로그인되지 않은 경우
    if (isAdminPage && !isAuth) {
      let from = req.nextUrl.pathname
      if (req.nextUrl.search) {
        from += req.nextUrl.search
      }

      return NextResponse.redirect(
        new URL(`/auth/signin?callbackUrl=${encodeURIComponent(from)}`, req.url)
      )
    }

    // 어드민 페이지인데 권한이 없는 경우
    if (isAdminPage && token?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', req.url))
    }
  },
  {
    callbacks: {
      authorized: () => true,
    },
  }
)

export const config = {
  matcher: ['/admin/:path*', '/auth/:path*', '/reservation'],
}
