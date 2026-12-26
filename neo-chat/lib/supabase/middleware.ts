import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL, authConfigured } from "./config";

export async function updateSession(request: NextRequest) {
  // Login is not configured yet: behave like the app did before auth existed.
  if (!authConfigured) return NextResponse.next({ request });

  // Visitors without a login cookie (most people, and all search engines) need no session work at all.
  if (!request.cookies.getAll().some((c) => c.name.startsWith("sb-"))) return NextResponse.next({ request });

  let response = NextResponse.next({ request });

  const supabase = createServerClient(SUPABASE_URL!, SUPABASE_KEY!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  // Do not run code between createServerClient and getUser().
  // This talks to Supabase over the network. If Supabase is slow, paused or
  // unreachable it must never take the whole site down (504), so give it a
  // short deadline and let the page load anyway.
  try {
    await Promise.race([
      supabase.auth.getClaims(), // checks the login locally when possible, and refreshes it if it expired
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ]);
  } catch {
    // Ignore: the page itself checks the session again when it needs it.
  }

  return response;
}
