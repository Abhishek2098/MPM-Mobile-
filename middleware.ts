// /middleware.ts (root)
import { NextResponse, type NextRequest } from "next/server";

const ADMIN_LOGIN = "/admin/login";
const CUSTOMER_LOGIN = "/customer/login";

// Paths the middleware should handle
export const config = {
  matcher: [
    // Admin pages & admin APIs
    "/admin/:path*",
    "/api/admin/:path*",

    // Customer album pages
    "/c/:path*",
  ],
};

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // --- Allow-list: never block these ---
  if (
    pathname === ADMIN_LOGIN ||
    pathname.startsWith("/api/admin/session") ||    // admin login API
    pathname.startsWith("/api/customer/otp") ||     // customer OTP APIs (request/verify)
    pathname.startsWith("/api/customer/session") || // set/clear customer cookie
    pathname.startsWith("/admin/_next") ||          // assets
    pathname.startsWith("/_next") ||                // assets
    pathname.startsWith("/favicon.ico")
  ) {
    return NextResponse.next();
  }

  // --- Admin guard ---
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const cookie = req.cookies.get("admin_session")?.value;
    if (!cookie) {
      const url = req.nextUrl.clone();
      url.pathname = ADMIN_LOGIN;
      url.search = `?next=${encodeURIComponent(pathname + search)}`;
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // --- Customer album guard (/c/<token>) ---
  if (pathname.startsWith("/c/")) {
    const cookie = req.cookies.get("customer_session")?.value;
    if (!cookie) {
      const url = req.nextUrl.clone();
      url.pathname = CUSTOMER_LOGIN;
      url.search = `?next=${encodeURIComponent(pathname + search)}`;
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}