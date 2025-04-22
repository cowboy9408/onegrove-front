import createIntlMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createIntlMiddleware(routing);

const protectedRoutes = ["/dashboard", "/profile", "/settings"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. Redirect "/" to "/ko"
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/ko';
    return NextResponse.redirect(url);
  }

  // 2. Set locale with next-intl
  const intlResponse = intlMiddleware(request);
  if (intlResponse) return intlResponse;

  // 3. Protected route check
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    const token = request.cookies.get("accessToken")?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/(ko|en)/:path*', '/dashboard/:path*', '/profile/:path*', '/settings/:path*'],
};