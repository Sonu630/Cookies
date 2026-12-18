import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function hasValidSession(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const payload = token.split(".")[0];
    if (!payload) return false;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    );
    const parsed = JSON.parse(atob(padded));
    return typeof parsed.exp === "number" && Date.now() < parsed.exp;
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /admin pages
  if (pathname.startsWith("/admin")) {
    const adminSession = request.cookies.get("admin_session");
    if (!adminSession || adminSession.value !== process.env.ADMIN_PASSWORD) {
      return NextResponse.redirect(new URL("/admin-login", request.url));
    }
    return NextResponse.next();
  }

  // Redirect first-time visitors on "/" to "/login" unless signed in or browsing as guest
  if (pathname === "/") {
    const userToken = request.cookies.get("user_session")?.value;
    const isGuest = request.cookies.get("guest_mode")?.value === "1";

    if (!hasValidSession(userToken) && !isGuest) {
      const res = NextResponse.redirect(new URL("/login", request.url));
      res.headers.set("Cache-Control", "no-store");
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/admin", "/admin/:path*"],
};