// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const auth = req.cookies.get("auth")?.value;

  // Allow /login to be accessed without auth
  if (url.pathname === "/login") {
    return NextResponse.next();
  }

  // Redirect to /login if not authenticated
  if (!auth) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// Apply middleware to all pages except Next.js internals and /login
export const config = {
  matcher: [
    "/((?!_next/|favicon.ico|login|api/).*)", // catch-all except internal assets, /login, and /api
  ],
};
