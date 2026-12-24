import { useEffect, useState } from "react";

/**
 * True once the page has finished loading and the browser is idle (or `maxWait` ms have passed).
 * Used to start decorative or heavy things (3D, weather, effects) after the page is already usable.
 */
export function useIdle(maxWait = 1200): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const go = () => {
      const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(() => !cancelled && setIdle(true), { timeout: maxWait });
      else timer = setTimeout(() => !cancelled && setIdle(true), 200);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", go);
      if (timer) clearTimeout(timer);
    };
  }, [maxWait]);
  return idle;
}

/** Phones in data-saver mode and single-core devices skip the decorative 3D scene (the page still looks complete). */
export function canRunHeavyVisuals(): boolean {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 4) < 2) return false;
  if ((nav.deviceMemory ?? 4) < 2) return false;
  return true;
}
