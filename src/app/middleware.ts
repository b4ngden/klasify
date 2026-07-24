// middleware.ts

import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    const token = request.cookies.get("access_token");
    const { pathname } = request.nextUrl;

    const isAuthPage =
        pathname === "/sign-in" || pathname === "/sign-up";

    if (pathname.startsWith("/dashboard") && !token) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    if (isAuthPage && token) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/sign-in", "/sign-up",],
};