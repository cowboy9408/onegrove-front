import createIntlMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createIntlMiddleware(routing);

const protectedRoutes = ["/dashboard", "/profile", "/settings"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const intlResponse = intlMiddleware(request);
  if (intlResponse) return intlResponse;

  const nextLocale = request.cookies.get('NEXT_LOCALE')?.value;
  const response = intlResponse ?? NextResponse.next();

  if (!nextLocale) {
    response.cookies.set('NEXT_LOCALE', 'ko', {
      path: '/',
      domain: '.onegrove.kr',
      sameSite: 'none',
      secure: true
    });
  }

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
  // matcher: ['/', '/(ko|en)/:path*', '/dashboard/:path*', '/profile/:path*', '/settings/:path*'],
  matcher: [
    '/((?!_next|api|favicon.ico|.*\\..*).*)',
  ],
};