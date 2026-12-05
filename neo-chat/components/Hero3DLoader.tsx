"use client";

import dynamic from "next/dynamic";

// three.js is large, so it loads only in the browser, after the page has appeared.
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

export function Hero3DLoader() {
  return <Hero3D />;
}
