"use client";

import { useEffect, useRef } from "react";
import type { Look } from "@/lib/weather";

export type FxKind = Look["kind"];

/** Full-screen rain, snow, storm, fog, sun-sparkle or cloud effect. Pure canvas, clicks pass straight through. */
export function WeatherFX({ kind, night }: { kind: FxKind; night: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0, h = 0, raf = 0, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    type P = { x: number; y: number; v: number; s: number; o: number; ph: number };
    const count =
      kind === "rain" ? Math.min(260, Math.round(w / 5)) :
      kind === "storm" ? Math.min(340, Math.round(w / 4)) :
      kind === "snow" ? Math.min(160, Math.round(w / 9)) :
      kind === "clear" ? (night ? 80 : 40) :
      kind === "fog" ? 7 : 6;
    const ps: P[] = Array.from({ length: count }, () => ({
      x: rnd(0, w), y: rnd(0, h), v: rnd(0.6, 1), s: rnd(0.5, 1), o: rnd(0.3, 1), ph: rnd(0, 6.28),
    }));
    let flash = 0;
    let nextBolt = performance.now() + rnd(2500, 6000);

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(48, t - last) / 16.67; // 1 = one frame at 60 fps
      last = t;
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);

      if (kind === "rain" || kind === "storm") {
        ctx.strokeStyle = night ? "rgba(170,190,240,0.55)" : "rgba(120,150,210,0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (const p of ps) {
          const len = 10 + p.s * 14;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2.2, p.y + len);
          p.y += (11 + p.v * 12) * dt;
          p.x -= 1.4 * dt;
          if (p.y > h) { p.y = -20; p.x = rnd(0, w + 40); }
          if (p.x < -10) p.x = w + 10;
        }
        ctx.stroke();
        if (kind === "storm") {
          if (t > nextBolt) { flash = 1; nextBolt = t + rnd(3000, 8000); }
          if (flash > 0.01) {
            ctx.fillStyle = `rgba(255,255,255,${flash * 0.35})`;
            ctx.fillRect(0, 0, w, h);
            flash *= Math.pow(0.9, dt);
          }
        }
      } else if (kind === "snow") {
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        for (const p of ps) {
          p.ph += 0.02 * dt;
          p.x += Math.sin(p.ph) * 0.6 * dt;
          p.y += (0.6 + p.v * 1.2) * dt;
          if (p.y > h + 6) { p.y = -6; p.x = rnd(0, w); }
          ctx.globalAlpha = 0.45 + p.o * 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.2 + p.s * 2.4, 0, 6.283);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (kind === "clear") {
        for (const p of ps) {
          p.ph += 0.03 * dt;
          const tw = 0.5 + 0.5 * Math.sin(p.ph * (1 + p.v));
          if (night) {
            ctx.fillStyle = `rgba(255,245,220,${0.25 + tw * 0.7})`;
            ctx.beginPath();
            ctx.arc(p.x, (p.y * 0.8) % h, 0.6 + p.s * 1.2, 0, 6.283);
            ctx.fill();
          } else {
            p.y -= (0.15 + p.v * 0.35) * dt;
            if (p.y < -5) { p.y = h + 5; p.x = rnd(0, w); }
            ctx.fillStyle = `rgba(255,205,90,${0.15 + tw * 0.5})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1 + p.s * 2.2, 0, 6.283);
            ctx.fill();
          }
        }
        if (!night) {
          const g = ctx.createRadialGradient(w * 0.88, -40, 10, w * 0.88, -40, Math.max(w, h) * 0.6);
          g.addColorStop(0, "rgba(255,210,100,0.35)");
          g.addColorStop(1, "rgba(255,210,100,0)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }
      } else {
        // fog and cloud: big soft blobs drifting sideways
        const fog = kind === "fog";
        for (const p of ps) {
          p.x += (0.12 + p.v * 0.25) * dt;
          if (p.x - 260 > w) p.x = -260;
          const r = 180 + p.s * 160;
          const y = fog ? h * (0.35 + p.o * 0.6) : h * 0.05 + p.o * h * 0.3;
          const g = ctx.createRadialGradient(p.x, y, 10, p.x, y, r);
          const a = fog ? 0.22 : 0.16;
          const c = night ? "190,200,230" : "255,255,255";
          g.addColorStop(0, `rgba(${c},${a})`);
          g.addColorStop(1, `rgba(${c},0)`);
          ctx.fillStyle = g;
          ctx.fillRect(p.x - r, y - r, r * 2, r * 2);
        }
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [kind, night]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
