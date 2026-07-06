import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySessionToken } from "./utils/session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Setup headers to share pathname with server components (like layout.tsx)
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-next-pathname", pathname);

  // Bypass checks for static files, api/blogs/events (public ones), and next assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images/") ||
    pathname.includes(".")
  ) {
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  // Check admin session token from cookies
  const token = request.cookies.get("admin_session")?.value;
  const isAuthorized = token ? !!(await verifySessionToken(token)) : false;

  // Handle /admin page route protection
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") {
      if (isAuthorized) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
    } else {
      if (!isAuthorized) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
      }
    }
  }

  // Handle /api/admin API route protection
  if (
    pathname.startsWith("/api/admin") &&
    pathname !== "/api/admin/auth/login" &&
    pathname !== "/api/admin/auth/logout"
  ) {
    if (!isAuthorized) {
      return new NextResponse(
        JSON.stringify({ success: false, error: "Unauthorized admin access." }),
        {
          status: 401,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (public routes if separate)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
