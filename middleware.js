import createIntlMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createIntlMiddleware(routing);

// auth 폴더의 페이지들은 클라이언트 사이드에서 인증 처리
const protectedRoutes = ["/dashboard", "/profile", "/settings"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Root URL에 접근하면 무조건 /ko로 리디렉션
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/ko', request.url));
  }

  const intlResponse = intlMiddleware(request);
  if (intlResponse) return intlResponse;

  // auth 폴더의 페이지들은 클라이언트 사이드에서 LoginModal로 처리하므로
  // 서버 사이드에서 리다이렉트하지 않음
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    const token = request.cookies.get("accessToken")?.value;

    if (!token) {
      // /login 페이지가 없으므로 홈페이지로 리다이렉트
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // matcher: ['/', '/(ko|en)/:path*', '/dashboard/:path*', '/profile/:path*', '/settings/:path*'],
  matcher: [
    '/((?!_next|api|favicon.ico|.*\\.[\\w]+$).*)',
  ],
};