import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Security and behavior headers for production.
 * Runs on every request; keep logic minimal for performance.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Security headers (OWASP-recommended)
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-DNS-Prefetch-Control", "on");

  // Permissions policy (limit browser features)
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all paths except static files and Next.js internals.
     * Omit _next/static, _next/image, favicon, public files.
     */
    "/((?!_next/static|_next/image|favicon|icon|opengraph-image|sitemap.xml|robots.txt).*)",
  ],
};
