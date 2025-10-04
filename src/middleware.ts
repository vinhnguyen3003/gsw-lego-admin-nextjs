import { getCookie } from "cookies-next/server";
import { NextRequest, NextResponse } from "next/server";

import { ACCESS_TOKEN, PUBLIC_ROUTES } from "@/constants/auth";
import { PAGE_LINKS } from "@/constants/common";
import { checkTokenExpired, decrypt } from "@/utils/auth";
import { cleanPath as normalizePath } from "@/utils/pathname";

import { PROTECTED_ROUTES } from "./constants/route";

// Authentication check function
async function isAuthenticated(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const user = await decrypt(token as string);
  return Boolean(user) && !checkTokenExpired(user);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Normalize path (remove leading /)
  const cleanPath = normalizePath(pathname, { stripLeadingSlash: true });

  // Get access token
  const token = await getCookie(ACCESS_TOKEN, { req: request });
  const authenticated = await isAuthenticated(token as string);
  // If not authenticated, handle redirect for special cases
  if (!authenticated) {
    if (PROTECTED_ROUTES.includes(cleanPath) || pathname === "/") {
      return NextResponse.redirect(
        new URL(`/${PAGE_LINKS.login}`, request.url),
      );
    }
    return NextResponse.next();
  }

  // If authenticated
  // Accessing root => redirect to dashboard
  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${PAGE_LINKS.users}`, request.url));
  }
  // Accessing public route while logged in => redirect to dashboard
  if (PUBLIC_ROUTES.includes(cleanPath)) {
    return NextResponse.redirect(new URL(`/${PAGE_LINKS.users}`, request.url));
  }
  // Accessing protected route while logged in => allow access
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Apply middleware to all routes except static files and API
    "/((?!_next|api|static|favicon.ico).*)",
  ],
};
