"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { canRunHeavyVisuals, useIdle } from "@/lib/use-idle";

// three.js is large, so it loads only in the browser, and only after the page is already usable.
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

export function Hero3DLoader({ interactive = false }: { interactive?: boolean }) {
  const idle = useIdle(1500);
  const [capable, setCapable] = useState(false);
  const [go, setGo] = useState(false);
  useEffect(() => setCapable(canRunHeavyVisuals()), []);
  // Wait a moment after the page is idle, so reading and typing are never held up by the 3D scene.
  useEffect(() => {
    if (!idle) return;
    const t = setTimeout(() => setGo(true), 1500);
    return () => clearTimeout(t);
  }, [idle]);
  if (!go || !capable) return null; // the soft glow behind it is already on screen
  return <Hero3D interactive={interactive} />;
}
