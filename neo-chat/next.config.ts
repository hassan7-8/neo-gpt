import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Do not publish readable copies of the source code to the browser.
  productionBrowserSourceMaps: false,
  // Do not announce which framework runs the site.
  poweredByHeader: false,
  async headers() {
    return [
      {
        // Logos and icons rarely change: let the browser keep them for a day instead of re-asking on every page.
        source: "/:file(logo-mark|logo-sm|icon-192|icon-512|og).png",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*",
        headers: [
          // Other websites may not put this site inside a frame (stops clone/overlay tricks).
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Voice typing needs the microphone on this site only; nothing else is allowed.
          { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
