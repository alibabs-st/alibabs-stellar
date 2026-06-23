import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from "next/server";
import { routing } from './routing'

const PROTECTED = ["/dashboard"];

const intlMiddleware = createMiddleware(routing)

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  
  const intlResponse = intlMiddleware(req)

  const isProtected = PROTECTED.some((p) => pathname.includes(p));
  if (!isProtected) return intlResponse;

  const token =
    req.cookies.get("bc_token")?.value ??
    req.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    const loginUrl = req.nextUrl.clone();
    const locale = pathname.split('/')[1] || routing.defaultLocale
    loginUrl.pathname = `/${locale}/auth/login`;
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return intlResponse;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
