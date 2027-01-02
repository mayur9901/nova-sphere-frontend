import { NextRequest, NextResponse } from "next/server";
import { pageRoutes } from "./utils/constants/routes";

export function proxy(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  const hasSessionCookie = Boolean(accessToken || refreshToken);

  const isAuthRoute = request.nextUrl.pathname.startsWith("/auth");
  const isUserRoute = request.nextUrl.pathname.startsWith("/user");
  const isRootPath = request.nextUrl.pathname === "/";

  if ((isAuthRoute || isRootPath) && hasSessionCookie) {
    return NextResponse.redirect(new URL(pageRoutes.user.home, request.url));
  }

  if (isUserRoute && !hasSessionCookie) {
    return NextResponse.redirect(new URL(pageRoutes.auth.login, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
