import createMiddleware from 'next-intl/middleware';
import { NextResponse } from "next/server";
import {routing} from './i18n/routing';

export default createMiddleware(routing);

const protectedRoutes = ["/dashboard", "/profile", "/settings"];

export function middleware(request) {
  const isProtectedRoute = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route),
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
  // matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*"],
  matcher: ['/', '/(ko|en)/:path*']
};
