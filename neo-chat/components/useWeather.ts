"use client";

import { useEffect, useState } from "react";
import type { Weather } from "@/lib/weather";

// One request shared by everything on the page (the widget and the example chat).
let shared: Promise<Weather | null> | null = null;

function load(): Promise<Weather | null> {
  if (!shared) {
    shared = fetch("/api/weather")
      .then((r) => (r.ok ? (r.json() as Promise<Weather>) : null))
      .catch(() => null);
  }
  return shared;
}

/** Local weather, or null while loading / if it is not available. Never throws. */
export function useWeather(): Weather | null {
  const [w, setW] = useState<Weather | null>(null);
  useEffect(() => {
    let alive = true;
    load().then((x) => alive && setW(x));
    return () => {
      alive = false;
    };
  }, []);
  return w;
}
