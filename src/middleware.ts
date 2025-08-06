import { NextRequest, NextResponse } from "next/server";
import { getCookie } from "cookies-next/server";

import {
  ACCESS_TOKEN,
  PROTECTED_ROUTES,
  PUBLIC_ROUTES,
} from "@/constants/auth";
import { PAGE_LINKS } from "@/constants/common";
import { decrypt, checkTokenExpired } from "@/utils/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Normalize path (remove leading /)
  const cleanPath = pathname.replace(/^\//, "");

  // Get access token from cookie using cookies-next
  const token = await getCookie(ACCESS_TOKEN, { req: request });
  const user = await decrypt(token as string);
  const isAuthenticated = Boolean(user) && !checkTokenExpired(user);

  // If on a public route and already logged in => redirect to dashboard
  if (PUBLIC_ROUTES.includes(cleanPath) && isAuthenticated) {
    return NextResponse.redirect(
      new URL(`/${PAGE_LINKS.dashboard}`, request.url),
    );
  }

  // If on a protected route and not logged in => redirect to login
  if (PROTECTED_ROUTES.includes(cleanPath) && !isAuthenticated) {
    return NextResponse.redirect(new URL(`/${PAGE_LINKS.login}`, request.url));
  }

  // Allow normal access
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Apply middleware to all routes except static files and API
    "/((?!_next|api|static|favicon.ico).*)",
  ],
};
