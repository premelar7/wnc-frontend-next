// middleware.ts  (ROOT of repo)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // allow assets & Next internals
    const isPublic =
        pathname.startsWith("/_next") ||
        pathname.startsWith("/favicon") ||
        pathname.startsWith("/public") ||
        /\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|css|js|map)$/.test(pathname);

    if (isPublic) return NextResponse.next();

    const hasSession = !!req.cookies.get("session")?.value;

    if (!hasSession && pathname !== "/login") {
        const url = req.nextUrl.clone();
        url.pathname = "/login";
        return NextResponse.redirect(url);
    }

    if (hasSession && pathname === "/login") {
        const url = req.nextUrl.clone();
        url.pathname = "/";
        return NextResponse.redirect(url);
    }

    const res = NextResponse.next();
    res.headers.set("x-mw", "hit"); // debug header
    return res;
}

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
