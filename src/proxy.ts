import { NextRequest, NextResponse } from "next/server";
import { pageRoutes } from "./utils/constants/routes";

export function proxy(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;

  const isAuthRoute = request.nextUrl.pathname.startsWith("/auth");
  const isUserRoute = request.nextUrl.pathname.startsWith("/user");

  if (isAuthRoute && accessToken) {
    return NextResponse.redirect(new URL(pageRoutes.user.home, request.url));
  }

  if (isUserRoute && !accessToken) {
    return NextResponse.redirect(new URL(pageRoutes.auth.login, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
