import { useEffect } from "react";

/** Clears a temporary notice (for example a red error) by itself after a few seconds. */
export function useAutoClear(message: string, clear: () => void, ms = 5000) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(clear, ms);
    return () => clearTimeout(t);
  }, [message, clear, ms]);
}
