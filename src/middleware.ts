/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
import { getCookie } from "cookies-next/server";
import { NextRequest, NextResponse } from "next/server";

import {
  ACCESS_TOKEN,
  PROTECTED_ROUTES,
  PUBLIC_ROUTES,
} from "@/constants/auth";
import { PAGE_LINKS } from "@/constants/common";
import { checkTokenExpired, decrypt } from "@/utils/auth";
import { cleanPath as normalizePath } from "@/utils/pathname";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Normalize path (remove leading /)
  const cleanPath = normalizePath(pathname, { stripLeadingSlash: true });

  // Get access token and check authentication status
  const token = await getCookie(ACCESS_TOKEN, { req: request });
  const user = await decrypt(token as string);
  const isAuthenticated = Boolean(user) && !checkTokenExpired(user);

  // If accessing root '/', redirect based on authentication status
  // if (pathname === "/") {
  //   if (isAuthenticated) {
  //     return NextResponse.redirect(
  //       new URL(`/${PAGE_LINKS.dashboard}`, request.url),
  //     );
  //   } else {
  //     return NextResponse.redirect(
  //       new URL(`/${PAGE_LINKS.login}`, request.url),
  //     );
  //   }
  // }

  // If on a public route and already logged in => redirect to dashboard
  // if (PUBLIC_ROUTES.includes(cleanPath) && isAuthenticated) {
  //   return NextResponse.redirect(
  //     new URL(`/${PAGE_LINKS.dashboard}`, request.url),
  //   );
  // }

  // If on a protected route and not logged in => redirect to login
  // if (PROTECTED_ROUTES.includes(cleanPath) && !isAuthenticated) {
  //   return NextResponse.redirect(new URL(`/${PAGE_LINKS.login}`, request.url));
  // }

  // Allow normal access
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Apply middleware to all routes except static files and API
    "/((?!_next|api|static|favicon.ico).*)",
  ],
};
