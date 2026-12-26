import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Our logo and icons: other websites may not display them straight from our server.
const PROTECTED_IMAGES = new Set(["/logo-mark.png", "/logo-sm.png", "/icon.png", "/icon-192.png", "/icon-512.png", "/apple-icon.png", "/og.png"]);

export async function middleware(request: NextRequest) {
  if (PROTECTED_IMAGES.has(request.nextUrl.pathname)) {
    // Browsers tell us which page asked for the picture. An empty value (search
    // engines, link previews, the address bar) is allowed; another website is not.
    const ref = request.headers.get("referer");
    if (ref) {
      let host = "";
      try {
        host = new URL(ref).host;
      } catch {
        /* unreadable referer: treat as empty */
      }
      const own = [request.nextUrl.host, request.headers.get("host"), request.headers.get("x-forwarded-host")];
      if (host && !own.includes(host)) {
        return new NextResponse("Forbidden", { status: 403, headers: { "Cache-Control": "no-store" } });
      }
    }
    return NextResponse.next();
  }
  const { pathname, searchParams } = request.nextUrl;
  if (pathname === "/") {
    // The home page itself is static (served from the CDN). Signed-in people go on to the chat,
    // unless they pressed the Home button on purpose (?home=1).
    const hasLogin = request.cookies.getAll().some((c) => c.name.startsWith("sb-"));
    if (hasLogin && !searchParams.has("home")) return NextResponse.redirect(new URL("/chat", request.url));
    return NextResponse.next();
  }
  return updateSession(request);
}

export const config = {
  // Only pages that need a login session run the middleware. Public pages (guides, about, privacy...) skip it
  // completely, so they come straight from the CDN. API routes check the session themselves.
  matcher: [
    "/(logo-mark|logo-sm|icon|icon-192|icon-512|apple-icon|og)\\.png",
    "/",
    "/chat",
    "/auth/:path*",
    "/profile",
  ],
};
