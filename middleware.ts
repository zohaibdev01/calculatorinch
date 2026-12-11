// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const accept = request.headers.get("accept") || "";
  if (
    request.nextUrl.pathname === "/" &&
    accept.includes("text/markdown") &&
    !accept.includes("text/html")
  ) {
    return NextResponse.rewrite(new URL("/api/markdown", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};