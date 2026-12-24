"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { canRunHeavyVisuals, useIdle } from "@/lib/use-idle";

// three.js is large, so it loads only in the browser, and only after the page is already usable.
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

export function Hero3DLoader({ interactive = false }: { interactive?: boolean }) {
  const idle = useIdle(1500);
  const [capable, setCapable] = useState(false);
  useEffect(() => setCapable(canRunHeavyVisuals()), []);
  if (!idle || !capable) return null; // the soft glow behind it is already on screen
  return <Hero3D interactive={interactive} />;
}
